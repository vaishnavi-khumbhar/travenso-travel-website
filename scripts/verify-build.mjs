/**
 * Post-build checks over every prerendered page in dist/:
 *  - exactly one <title>, one <h1>, meta description (50–170 chars), canonical = page URL
 *  - Open Graph + Twitter tags, robots meta, valid JSON-LD, BreadcrumbList on inner pages
 *  - unique titles/descriptions, every <img> has alt, no raw ADD_CLIENT placeholders in output
 *  - every internal link resolves to a prerendered page; every sitemap URL exists
 * Usage: npm run build && npm run test:routes
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const files = [];
(function walk(d) {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, f.name);
    if (f.isDirectory() && f.name !== 'assets' && f.name !== 'images') walk(p);
    else if (f.name === 'index.html') files.push(p);
  }
})(dist);

const routeOf = (file) => '/' + path.relative(dist, path.dirname(file)).split(path.sep).filter(Boolean).join('/') + (path.dirname(file) === dist ? '' : '/');
const exists = (route) => fs.existsSync(path.join(dist, route, 'index.html'));
const errors = [];
const warn = [];
const titles = new Map();
const descs = new Map();
let links = 0;
let jsonld = 0;

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

for (const file of files) {
  const route = routeOf(file);
  const html = fs.readFileSync(file, 'utf8');
  const head = html.split('</head>')[0];
  const body = html.split('<body')[1] || '';
  const e = (m) => errors.push(`${route}: ${m}`);

  const t = [...head.matchAll(/<title[^>]*>(.*?)<\/title>/g)];
  if (t.length !== 1) e(`expected 1 <title>, found ${t.length}`);
  else {
    const title = decode(t[0][1]);
    if (title.length > 70) warn.push(`${route}: title ${title.length} chars`);
    titles.set(title, [...(titles.get(title) || []), route]);
  }
  const h1 = body.match(/<h1[\s>]/g) || [];
  if (h1.length !== 1) e(`expected 1 <h1>, found ${h1.length}`);

  const d = head.match(/<meta[^>]*name="description" content="([^"]*)"/);
  if (!d) e('missing meta description');
  else {
    const desc = decode(d[1]);
    if (desc.length < 50 || desc.length > 170) e(`description length ${desc.length}`);
    descs.set(desc, [...(descs.get(desc) || []), route]);
  }
  const c = head.match(/<link[^>]*rel="canonical" href="([^"]*)"/);
  if (!c) e('missing canonical');
  else if (!c[1].endsWith(route)) e(`canonical ${c[1]} does not match route`);
  for (const p of ['og:title', 'og:description', 'og:url', 'og:image', 'og:type']) if (!head.includes(`property="${p}"`)) e(`missing ${p}`);
  if (!head.includes('name="twitter:card"')) e('missing twitter:card');
  if (!head.includes('name="robots"')) e('missing robots meta');

  const blocks = [...head.matchAll(/<script[^>]*application\/ld\+json[^>]*>(.*?)<\/script>/gs)].map((m) => m[1]);
  const types = [];
  for (const b of blocks) {
    try {
      types.push(JSON.parse(b)['@type']);
      jsonld++;
    } catch {
      e('invalid JSON-LD');
    }
  }
  if (route !== '/' && !types.includes('BreadcrumbList')) e('missing BreadcrumbList JSON-LD');
  if (!types.includes('TravelAgency')) e('missing TravelAgency JSON-LD');

  for (const img of body.matchAll(/<img\b[^>]*>/g)) if (!/\salt="/.test(img[0])) e(`img without alt: ${img[0].slice(0, 80)}`);
  if (/ADD_CLIENT/.test(html)) e('raw ADD_CLIENT placeholder rendered in HTML');

  for (const a of body.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
    const href = decode(a[1]);
    if (/^(https?:|mailto:|tel:)/.test(href)) continue;
    if (href.startsWith('#')) continue;
    links++;
    const p = href.split(/[?#]/)[0];
    if (!p.endsWith('/')) e(`link without trailing slash: ${href}`);
    if (!exists(p)) e(`broken internal link: ${href}`);
  }
}

for (const [t, r] of titles) if (r.length > 1) errors.push(`duplicate title "${t}" on ${r.join(', ')}`);
for (const [d, r] of descs) if (r.length > 1) errors.push(`duplicate description on ${r.join(', ')}`);

const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
for (const l of locs) if (!exists(l)) errors.push(`sitemap URL has no page: ${l}`);
const robots = fs.readFileSync(path.join(dist, 'robots.txt'), 'utf8');
if (!/Sitemap: https?:\/\/.+\/sitemap\.xml/.test(robots)) errors.push('robots.txt missing Sitemap line');
if (!fs.existsSync(path.join(dist, '404.html'))) errors.push('missing 404.html');

console.log(`Pages checked: ${files.length} | sitemap URLs: ${locs.length} | internal links: ${links} | JSON-LD blocks: ${jsonld}`);
if (warn.length) console.log(`Warnings (${warn.length}):\n  ` + warn.join('\n  '));
if (errors.length) {
  console.error(`✗ ${errors.length} problem(s):\n  ` + errors.slice(0, 80).join('\n  '));
  process.exit(1);
}
console.log('✓ All SEO, structure and link checks passed.');
