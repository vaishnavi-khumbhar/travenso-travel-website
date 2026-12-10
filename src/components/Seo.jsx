import { Helmet } from 'react-helmet-async';
import { absoluteUrl, DEFAULT_OG_IMAGE } from '../config/site';
import { BUSINESS_NAME } from '../config/business';

/**
 * Per-page SEO: title, description, canonical, Open Graph, Twitter card,
 * robots, and JSON-LD structured data. Rendered into static HTML at build
 * time by scripts/prerender.mjs, so crawlers see it without running JS.
 */
export default function Seo({ title, rawTitle, description, path = '/', image, imageAlt, type = 'website', noindex = false, jsonLd = [] }) {
  // Brand suffix is added only when the result stays within ~65 characters (SERP-friendly).
  const suffixed = title ? `${title} | ${BUSINESS_NAME}` : `${BUSINESS_NAME} | Smart Travel Made Simple`;
  const fullTitle = rawTitle || (suffixed.length <= 65 ? suffixed : title);
  const url = absoluteUrl(path);
  const img = image ? (image.startsWith('http') ? image : absoluteUrl(image)) : absoluteUrl(DEFAULT_OG_IMAGE);
  const blocks = (Array.isArray(jsonLd) ? jsonLd : [jsonLd]).filter(Boolean);

  return (
    <Helmet prioritizeSeoTags>
      <html lang="en-IN" />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta name="robots" content={noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'} />

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={BUSINESS_NAME} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={img} />
      {imageAlt && <meta property="og:image:alt" content={imageAlt} />}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={img} />

      {blocks.map((b, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(b).replace(/</g, "\\u003c")}
        </script>
      ))}
    </Helmet>
  );
}
