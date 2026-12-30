import { whatsappHref, emailHref, contactStatus, BUSINESS_NAME } from '../config/business';
import { ENQUIRY_ENDPOINT } from '../config/site';

/**
 * Enquiry pipeline shared by every form on the site.
 * - validate()        → field errors
 * - buildMessage()    → human-readable text incl. product/service name, category and page URL
 * - openChannel()     → opens WhatsApp or the email client using the CENTRAL contact config
 * - postToEndpoint()  → optional JSON POST to VITE_ENQUIRY_ENDPOINT (server-side handler; no secrets in the browser)
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validate(values, { requireEmail = false } = {}) {
  const e = {};
  const name = (values.name || '').trim();
  if (name.length < 2) e.name = 'Please enter your full name.';
  else if (name.length > 80) e.name = 'Name is too long.';

  const phoneDigits = (values.phone || '').replace(/[^\d]/g, '');
  if (!phoneDigits) e.phone = 'Please enter your mobile number.';
  else if (phoneDigits.length < 10 || phoneDigits.length > 15) e.phone = 'Enter a valid number (10–15 digits, with country code if outside India).';

  const email = (values.email || '').trim();
  if (requireEmail && !email) e.email = 'Please enter your email address.';
  else if (email && !EMAIL_RE.test(email)) e.email = 'Please enter a valid email address.';

  if (values.date) {
    const d = new Date(`${values.date}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (Number.isNaN(d.getTime())) e.date = 'Please choose a valid date.';
    else if (d < today) e.date = 'Travel date cannot be in the past.';
  }

  if (values.travellers !== undefined && values.travellers !== '') {
    const n = Number(values.travellers);
    if (!Number.isInteger(n) || n < 1 || n > 500) e.travellers = 'Enter a number between 1 and 500.';
  }

  if ((values.message || '').length > 1500) e.message = 'Please keep your message under 1500 characters.';
  return e;
}

const LABELS = {
  name: 'Name', phone: 'Phone', email: 'Email', city: 'City of residence', subject: 'I need help with', date: 'Preferred travel date', travellers: 'Number of adults',
  travelType: 'Travel type', destination: 'Destination', departureCity: 'Departure city', duration: 'Trip duration (no. of days)', children: 'Children (below 12 years)', childrenAges: "Children's ages", hotel: 'Preferred hotel category', visaHelp: 'Visa assistance', visasRequired: 'Number of visas', route: 'Route', company: 'Company / institution',
  teamSize: 'Team size', currency: 'Currency', nationality: 'Nationality', purpose: 'Purpose of travel',
  places: 'Places to explore', budget: 'Approximate budget per person', preferences: 'Holiday preferences', message: 'Additional requirements',
};

export function buildMessage(values, context) {
  const lines = [
    `Hello ${BUSINESS_NAME}, I would like to enquire about:`,
    `*${context.productName}* (${context.category})`,
    '',
  ];
  Object.keys(LABELS).forEach((k) => {
    const raw = values[k];
    const v = Array.isArray(raw) ? raw.join(', ') : raw;
    if (v !== undefined && v !== null && String(v).trim() !== '') lines.push(`${LABELS[k]}: ${String(v).trim()}`);
  });
  lines.push('', `Page: ${context.pageUrl}`);
  return lines.join('\n');
}

export const subjectFor = (context) => `Enquiry: ${context.productName} (${context.category})`;

/** Must be called synchronously inside the click/submit handler so pop-up blockers allow it. */
export function openChannel(channel, values, context) {
  const message = buildMessage(values, context);
  if (channel === 'whatsapp') {
    const href = whatsappHref(message);
    if (!href) return { ok: false, reason: 'not-configured' };
    const win = window.open(href, '_blank');
    if (win) win.opener = null;
    return { ok: true, href, blocked: !win };
  }
  const href = emailHref(subjectFor(context), message.replace(/\*/g, ''));
  if (!href) return { ok: false, reason: 'not-configured' };
  window.location.href = href;
  return { ok: true, href };
}

export function channelAvailable(channel) {
  return channel === 'whatsapp' ? contactStatus.whatsapp : contactStatus.email;
}

/** Optional server hand-off. Resolves { skipped: true } when no endpoint is configured. */
export async function postToEndpoint(values, context, channel) {
  if (!ENQUIRY_ENDPOINT) return { skipped: true };
  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch(ENQUIRY_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...values, ...context, channel, submittedAt: new Date().toISOString() }),
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    clearTimeout(t);
  }
}