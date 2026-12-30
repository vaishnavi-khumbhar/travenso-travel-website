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

// Basic details, in the order of the client's Dubai / Vietnam questionnaires (generic, not destination-specific).
export const STEPS = ['name', 'city', 'destination', 'places', 'departure', 'departureOther', 'dates', 'duration', 'adults', 'children', 'childrenAges', 'hotel', 'budget', 'visa', 'visaCount', 'preferences', 'summary'];

const PREFS = ['Sightseeing', 'Adventure', 'Shopping', 'Beaches', 'Cruise', 'Nightlife', 'Family Activities', 'Honeymoon', 'Other'];

/** Places to explore, for destinations whose questionnaire lists them (e.g. Vietnam). */
const placesFor = (dest) => {
  const d = norm(dest || '');
  if (!d) return [];
  const t = tours.find((x) => x.places?.length && (d.includes(norm(x.destination)) || norm(x.destination).includes(d)));
  return t ? t.places : [];
};

/** Number of children from the children answer ("2", "4+"). */
const childCount = (text) => {
  const m = norm(String(text || '')).match(/\d+/);
  return m ? Number(m[0]) : 0;
};

/** Conditional steps are skipped when they don't apply. */
const applies = (step, p) => {
  if (step === 'places') return placesFor(p.destination).length > 0;
  if (step === 'childrenAges') return childCount(p.children) > 0;
  if (step === 'visaCount') return /^yes/i.test(p.visa || '');
  if (step === 'departureOther') return /^other$/i.test(p.departure || '');
  return true;
};
const nextStep = (step, p) => {
  let i = STEPS.indexOf(step) + 1;
  while (i < STEPS.length && !applies(STEPS[i], p)) i += 1;
  return STEPS[i] || 'summary';
};

const PROMPTS = {
  name: { text: 'First, may I have your name?', chips: [] },
  city: { text: 'Which city do you live in?', chips: ['Pune', 'Mumbai', 'Delhi', 'Bengaluru', 'Hyderabad'] },
  places: { text: 'Which places would you like to explore? Choose one or more, then tap “Done”.', chips: [], multi: true },
  childrenAges: { text: 'How old are the children? (e.g. “4 and 9”)', chips: [] },
  visaCount: { text: 'How many visas will you need?', chips: ['1', '2', '3', '4', '5+'] },
  destination: {
    text: 'Where would you like to go? Pick a destination or type your own.',
    chips: [...new Set([...DESTINATIONS.map((d) => d.name), 'Thailand', 'Vietnam', 'Bali']), 'Not sure yet'],
  },
  departure: { text: 'Which city will you be travelling from?', chips: ['Pune', 'Mumbai', 'Delhi', 'Bengaluru', 'Hyderabad', 'Other'] },
  departureOther: { text: 'Please type your departure city.', chips: [] },
  dates: { text: 'What is your preferred travel date?', chips: ['This month', 'Next 1–3 months', 'In 3–6 months', 'Dates are flexible'] },
  duration: { text: 'Trip duration — how many days?', chips: ['3–4 days', '5–6 days', '7–9 days', '10+ days', 'Not sure yet'] },
  adults: { text: 'How many adults are travelling?', chips: ['1', '2', '3', '4', '5', '6+'] },
  children: { text: 'How many children (below 12 years)?', chips: ['0', '1', '2', '3', '4+'] },
  hotel: { text: 'What is your preferred hotel category?', chips: ['3 Star', '4 Star', '5 Star', 'Luxury', 'Not sure yet'] },
  budget: {
    text: 'What is your approximate budget per person? Type an amount or pick one. (It only helps us plan — we’ll send you a customised quote.)',
    chips: ['₹25,000', '₹40,000', '₹50,000', '₹75,000', '₹1,00,000', '₹1,50,000', '₹2,00,000+', 'Not sure yet'],
  },
  visa: { text: 'Do you need help with the visa?', chips: ['Yes, please', 'No, I have it', 'Not sure'] },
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
    `• Name: ${p.name || '—'}`,
    `• City: ${p.city || '—'}`,
    `• Destination: ${p.destination || '—'}`,
    ...((p.places || []).length ? [`• Places to explore: ${p.places.join(', ')}`] : []),
    `• Travelling from: ${p.departure || '—'}`,
    `• Preferred travel date: ${p.dates || '—'}`,
    `• Trip duration (days): ${p.duration || '—'}`,
    `• Adults: ${p.adults || '—'}`,
    `• Children (below 12): ${p.children || '0'}`,
    ...(p.childrenAges ? [`• Children's ages: ${p.childrenAges}`] : []),
    `• Preferred hotel category: ${p.hotel || '—'}`,
    `• Approx. budget per person: ${p.budget || '—'}`,
    `• Visa assistance: ${p.visa || '—'}`,
    ...(p.visaCount ? [`• Number of visas: ${p.visaCount}`] : []),
    `• Holiday preferences: ${(p.preferences || []).join(', ') || '—'}`,
    '',
    'A Travenso travel expert will send you a customised itinerary and quote. Send it on WhatsApp below.',
  ].join('\n');
}

/** Small set of predefined answers for common free-text questions. */
function faq(text) {
  const t = norm(text);
  if (/\b(price|cost|how much|fee|fees)\b/.test(t))
    return 'We don’t publish fixed prices — they depend on dates, hotels, group size and exchange rates. Share your plan and our team will send you a customised quote.';
  if (/\bvisa\b/.test(t)) return `We assist with visas for ${visas.length}+ countries — checklists, documentation and application support. Approval is always decided by the authorities.`;
  if (/\b(human|agent|call|talk|contact)\b/.test(t)) return 'Of course — use the WhatsApp or email buttons at the end of this chat, or visit our Contact page.';
  return null;
}

export function createLocalEngine() {
  return {
    kind: 'local',
    start() {
      return {
        step: 'name',
        messages: [
          { role: 'bot', text: 'Hi! I’m the Travenso Travel Assistant 👋 A few quick questions and your trip brief goes straight to our team on WhatsApp.' },
          { role: 'bot', text: PROMPTS.name.text },
        ],
        chips: PROMPTS.name.chips,
        profile: { preferences: [], places: [] },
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

      if (step === 'preferences' || step === 'places') {
        const listKey = step;
        const all = step === 'places' ? [...placesFor(profile.destination), 'Open to suggestions', 'Done'] : PROMPTS.preferences.chips;
        if (input !== 'Done') {
          const cur = profile[listKey] || [];
          if (!cur.includes(input)) profile[listKey] = [...cur, input];
          return {
            step,
            profile,
            messages: [{ role: 'bot', text: `Added “${input}”. Pick more or tap Done.` }],
            chips: all.filter((c) => !profile[listKey].includes(c)),
          };
        }
      } else if (step !== 'summary') {
        if (answer && !['destination', 'name'].includes(step)) extra.push({ role: 'bot', text: answer });
        if (step === 'name') extra.push({ role: 'bot', text: `Nice to meet you, ${input.split(' ')[0]}!` });
        if (step === 'departureOther') profile.departure = input;
        else profile[step] = input;
        if (step === 'destination') {
          const d = DESTINATIONS.find((x) => norm(input).includes(norm(x.name)));
          extra.push({ role: 'bot', text: d ? `${d.name} — ${d.tagline.toLowerCase()}. Lovely!` : answer || 'Noted!' });
        }
      }

      const next = nextStep(step, profile);
      if (next === 'summary' || step === 'summary') {
        return {
          step: 'summary',
          profile,
          messages: [...extra, { role: 'bot', text: summaryText(profile) }],
          chips: [],
          suggestions: findSuggestions(profile),
        };
      }
      const chips = next === 'places' ? [...placesFor(profile.destination), 'Open to suggestions', 'Done'] : PROMPTS[next].chips;
      return { step: next, profile, messages: [...extra, { role: 'bot', text: PROMPTS[next].text }], chips };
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