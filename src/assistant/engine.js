/**
 * AI Travel Assistant — conversation engine.
 *
 * Today: a LOCAL, rule-based guided flow with predefined responses (no AI API).
 * Later: set VITE_ASSISTANT_API_URL to your own backend (which holds the AI
 * provider key server-side). The widget calls `engine.reply()` either way,
 * so swapping providers needs no UI changes.
 *
 * Backend contract (POST VITE_ASSISTANT_API_URL):
 *   request  { messages: [{role, text}], profile: {...}, step }
 *   response { text: string, chips?: string[], profile?: {...}, step?: string, suggestions?: [{label, to}] }
 */
import { ASSISTANT_API_URL, paths } from '../config/site';
import { DESTINATIONS } from '../data/company';
import { tours } from '../data/tours';
import { visas } from '../data/visas';
import { services } from '../data/services';

export const STEPS = ['destination', 'budget', 'travellers', 'dates', 'preferences', 'summary'];

const PREFS = ['Beaches', 'Mountains', 'Culture & heritage', 'Adventure', 'Honeymoon', 'Family-friendly', 'Need visa help'];

const PROMPTS = {
  destination: {
    text: 'Where would you like to go? Pick a destination or type your own.',
    chips: [...DESTINATIONS.map((d) => d.name), 'Varanasi & spiritual tours', 'Not sure yet'],
  },
  budget: {
    text: 'Great choice! What budget range are you considering per person? (This just helps us plan — it isn’t a quote.)',
    chips: ['Under ₹25,000', '₹25,000 – ₹75,000', '₹75,000 – ₹1,50,000', 'Above ₹1,50,000', 'Flexible'],
  },
  travellers: { text: 'How many people are travelling?', chips: ['Just me', '2 (couple)', 'Family (3–5)', 'Group (6+)', 'Corporate team'] },
  dates: { text: 'When are you planning to travel?', chips: ['This month', 'Next 1–3 months', 'In 3–6 months', 'Dates are flexible'] },
  preferences: { text: 'What kind of experience are you after? Choose one or more, then tap “Done”.', chips: [...PREFS, 'Done'], multi: true },
};

const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

/** Find real pages on the site that match what the visitor said. */
export function findSuggestions(profile) {
  const out = [];
  const dest = norm(profile.destination || '');
  if (dest) {
    tours
      .filter((t) => norm(`${t.destination} ${t.title} ${t.region}`).includes(dest) || (dest.includes('maharashtra') && t.region.includes('Maharashtra')))
      .slice(0, 3)
      .forEach((t) => out.push({ label: t.title, to: paths.tour(t.slug), kind: 'Tour' }));
    const v = visas.find((x) => dest.includes(norm(x.country)) || norm(x.country).includes(dest) || (dest.includes('dubai') && x.iso === 'AE'));
    if (v) out.push({ label: `${v.country} visa assistance`, to: paths.visaCountry(v.slug), kind: 'Visa' });
  }
  const prefs = (profile.preferences || []).join(' ').toLowerCase();
  if (prefs.includes('visa') && !out.some((o) => o.kind === 'Visa')) out.push({ label: 'Visa assistance', to: paths.visa, kind: 'Visa' });
  if (/corporate/i.test(profile.travellers || '')) {
    const s = services.find((x) => x.slug === 'corporate-travel-mice');
    out.push({ label: s.title, to: paths.service(s.slug), kind: 'Service' });
  }
  if (!out.length) out.push({ label: 'Browse all tour packages', to: paths.tours, kind: 'Tours' });
  return out.slice(0, 4);
}

function summaryText(p) {
  return [
    'Here’s your trip brief:',
    `• Destination: ${p.destination || '—'}`,
    `• Budget: ${p.budget || '—'}`,
    `• Travellers: ${p.travellers || '—'}`,
    `• Dates: ${p.dates || '—'}`,
    `• Preferences: ${(p.preferences || []).join(', ') || '—'}`,
    '',
    'A Travenso travel expert can turn this into a personalised plan. Send it on WhatsApp or email below.',
  ].join('\n');
}

/** Small set of predefined answers for common free-text questions. */
function faq(text) {
  const t = norm(text);
  if (/\b(price|cost|how much|fee|fees)\b/.test(t))
    return 'Prices depend on dates, hotels and group size, so our team shares an exact quote after understanding your plan. Listed package prices are shown on each tour page.';
  if (/\bvisa\b/.test(t)) return `We assist with visas for ${visas.length}+ countries — checklists, documentation and application support. Approval is always decided by the authorities.`;
  if (/\b(human|agent|call|talk|contact)\b/.test(t)) return 'Of course — use the WhatsApp or email buttons at the end of this chat, or visit our Contact page.';
  return null;
}

export function createLocalEngine() {
  return {
    kind: 'local',
    start() {
      return {
        step: 'destination',
        messages: [
          { role: 'bot', text: 'Hi! I’m the Travenso Travel Assistant 👋 I’ll ask a few quick questions to shape your trip brief.' },
          { role: 'bot', text: PROMPTS.destination.text },
        ],
        chips: PROMPTS.destination.chips,
        profile: { preferences: [] },
      };
    },
    async reply(state, input) {
      const profile = { ...state.profile };
      const extra = [];
      const answer = faq(input);
      const { step } = state;

      if (step === 'summary') {
        return {
          step,
          profile,
          messages: [{ role: 'bot', text: answer || 'Good question! A Travenso expert can answer that personally — send your brief using the buttons below.' }],
          chips: [],
          suggestions: state.suggestions || findSuggestions(profile),
        };
      }

      if (step === 'preferences') {
        if (input !== 'Done') {
          if (!profile.preferences.includes(input)) profile.preferences = [...profile.preferences, input];
          return {
            step,
            profile,
            messages: [{ role: 'bot', text: `Added “${input}”. Pick more or tap Done.` }],
            chips: PROMPTS.preferences.chips.filter((c) => !profile.preferences.includes(c)),
          };
        }
      } else if (step !== 'summary') {
        if (answer && !['destination'].includes(step)) extra.push({ role: 'bot', text: answer });
        profile[step] = input;
        if (step === 'destination') {
          const d = DESTINATIONS.find((x) => norm(input).includes(norm(x.name)));
          extra.push({ role: 'bot', text: d ? `${d.name} — ${d.tagline.toLowerCase()}. Lovely!` : answer || 'Noted!' });
        }
      }

      const next = STEPS[STEPS.indexOf(step) + 1] || 'summary';
      if (next === 'summary' || step === 'summary') {
        return {
          step: 'summary',
          profile,
          messages: [...extra, { role: 'bot', text: summaryText(profile) }],
          chips: [],
          suggestions: findSuggestions(profile),
        };
      }
      return { step: next, profile, messages: [...extra, { role: 'bot', text: PROMPTS[next].text }], chips: PROMPTS[next].chips };
    },
  };
}

/** Future: remote engine talking to your own backend. Falls back to local on error. */
export function createRemoteEngine(url) {
  const local = createLocalEngine();
  return {
    kind: 'remote',
    start: local.start,
    async reply(state, input) {
      try {
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: [...state.history, { role: 'user', text: input }], profile: state.profile, step: state.step }),
        });
        if (!res.ok) throw new Error(String(res.status));
        const data = await res.json();
        return {
          step: data.step || state.step,
          profile: { ...state.profile, ...(data.profile || {}) },
          messages: [{ role: 'bot', text: data.text }],
          chips: data.chips || [],
          suggestions: data.suggestions,
        };
      } catch {
        return local.reply(state, input);
      }
    },
  };
}

export const getEngine = () => (ASSISTANT_API_URL ? createRemoteEngine(ASSISTANT_API_URL) : createLocalEngine());