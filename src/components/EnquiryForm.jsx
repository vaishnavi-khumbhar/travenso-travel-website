import { useEffect, useId, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, m } from 'framer-motion';
import { CircleCheck, CircleAlert, Mail, Loader2, Info, RotateCcw } from 'lucide-react';
import { SocialIcon } from './ui';
import { validate, openChannel, channelAvailable, postToEndpoint, buildMessage } from '../utils/enquiry';
import { absoluteUrl } from '../config/site';
import { TRAVEL_TYPES } from '../data/company';
import { whatsappHref, emailHref, displayEmail } from '../config/business';

/** Generic topics for the Contact page form. */
const CONTACT_TOPICS = ['Holiday / tour package', 'Visa assistance', 'Flights & hotels', 'Corporate travel', 'Travel insurance / forex', 'Something else'];

const PURPOSES = ['Tourism', 'Business', 'Study', 'Visiting family / friends', 'Transit', 'Other'];
/** Generic trip questions taken from the client's Dubai and Vietnam questionnaires (shared by every destination). */
const HOTEL_CATEGORIES = ['3 Star', '4 Star', '5 Star', 'Luxury', 'Not sure yet'];
const BUDGETS = ['Below ₹30,000', '₹30,000 – ₹50,000', '₹50,000 – ₹80,000', '₹80,000 – ₹1,00,000', 'Above ₹1,00,000', 'Not sure yet'];
const YES_NO = ['Yes', 'No', 'Not sure'];
const TRIP_VARIANTS = ['general', 'tour'];

/**
 * Reusable enquiry form used for every tour, visa product, service and general enquiry.
 *
 * props.context = { productName, category }  → always included in the enquiry (hidden fields + message)
 * props.variant = 'tour' | 'visa' | 'service' | 'general' | 'contact' (simple, generic contact form)
 * props.extraFields = [{ name, label, placeholder }]  (service-specific inputs)
 */
export default function EnquiryForm({ context, variant = 'general', extraFields = [], defaults = {}, title, subtitle, compact = false, autoFocus = false }) {
  const uid = useId();
  const location = useLocation();
  const [values, setValues] = useState(() => ({
    name: '', phone: '', email: '', date: variant === 'contact' ? undefined : '', travellers: variant === 'visa' || variant === 'contact' ? undefined : '', message: '',
    ...(variant === 'contact' ? { subject: '' } : {}),
    ...(variant === 'general' ? { travelType: '', destination: '' } : {}),
    ...(TRIP_VARIANTS.includes(variant) ? { departureCity: '', duration: '', children: '', hotel: '', budget: '', visaHelp: '' } : {}),
    ...(variant === 'visa' ? { nationality: 'Indian', purpose: 'Tourism' } : {}),
    ...Object.fromEntries(extraFields.map((f) => [f.name, ''])),
    ...defaults,
  }));
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle' }); // idle | sending | success | error
  const [minDate, setMinDate] = useState(undefined);
  const [pageUrl, setPageUrl] = useState(absoluteUrl(location.pathname));

  useEffect(() => {
    if (autoFocus) setTimeout(() => document.getElementById(`${uid}-name`)?.focus({ preventScroll: true }), 350);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setMinDate(new Date().toISOString().slice(0, 10));
    setPageUrl(window.location.href);
  }, [location]);

  // Keep prefilled values in sync when navigating between products that reuse this component.
  useEffect(() => {
    if (defaults && Object.keys(defaults).length) setValues((v) => ({ ...v, ...defaults }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(defaults)]);

  const ctx = { productName: context.productName, category: context.category, pageUrl };
  const waReady = channelAvailable('whatsapp');
  const mailReady = channelAvailable('email');

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const submit = (channel) => (e) => {
    e.preventDefault();
    const form = e.currentTarget.form || e.currentTarget;
    if (form?.elements?.namedItem('company_website')?.value) return; // honeypot: silently ignore bots

    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      setStatus({ state: 'error', kind: 'validation' });
      const first = Object.keys(errs)[0];
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    if (!channelAvailable(channel)) {
      setStatus({ state: 'error', kind: 'not-configured', channel });
      return;
    }
    const opened = openChannel(channel, values, ctx); // synchronous → not blocked
    setStatus({ state: 'sending', channel });
    postToEndpoint(values, ctx, channel).then((r) => {
      setStatus({ state: 'success', channel, blocked: opened.blocked, endpoint: r });
    });
  };

  const reset = () => {
    setStatus({ state: 'idle' });
    setValues((v) => ({ ...v, message: '' }));
  };

  const field = (name, label, allProps = {}, el = 'input') => {
    const { wrapperClass = '', children, ...props } = allProps;
    const id = `${uid}-${name}`;
    const err = errors[name];
    const common = {
      id,
      name,
      value: values[name] ?? '',
      onChange: set(name),
      'aria-invalid': err ? 'true' : undefined,
      'aria-describedby': err ? `${id}-err` : undefined,
      className: `field ${err ? 'field-error' : ''}`,
      ...props,
    };
    return (
      <div className={wrapperClass}>
        <label htmlFor={id} className="field-label">
          {label}
          {props.required && <span className="text-red-500"> *</span>}
        </label>
        {el === 'textarea' ? <textarea rows={compact ? 3 : 4} {...common} /> : el === 'select' ? <select {...common}>{children}</select> : <input {...common} />}
        {err && (
          <p id={`${id}-err`} className="mt-1.5 text-xs font-medium text-red-600">
            {err}
          </p>
        )}
      </div>
    );
  };

  const message = buildMessage(values, ctx);

  return (
    <div className={`card relative overflow-hidden ${compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'}`}>
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold via-gold-dark to-navy" aria-hidden="true" />
      {title && <h3 className="font-semibold tracking-tight text-[1.75rem] leading-tight">{title}</h3>}
      <p className="mt-1 text-sm text-charcoal/65">
        {subtitle || 'Enquiring about'} <strong className="text-navy">{context.productName}</strong>
      </p>

      <AnimatePresence mode="wait">
        {status.state === 'success' || status.state === 'sending' ? (
          <m.div key="ok" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-6" role="status" aria-live="polite">
            <div className="flex items-start gap-3 rounded-2xl bg-gold-light p-4 text-navy ring-1 ring-navy/10">
              {status.state === 'sending' ? <Loader2 className="mt-0.5 h-5 w-5 animate-spin" /> : <CircleCheck className="mt-0.5 h-5 w-5 shrink-0" />}
              <div className="text-sm">
                <p className="font-semibold">
                  {status.channel === 'whatsapp' ? 'Your enquiry is ready in WhatsApp.' : 'Your enquiry is ready in your email app.'}
                </p>
                <p className="mt-1 text-navy/80">
                  Just press send there and our team will get back to you. Your message includes “{context.productName}”.
                </p>
                {status.endpoint?.ok && <p className="mt-1 text-navy/80">A copy has also been sent to our team.</p>}
              </div>
            </div>
            {status.endpoint && status.endpoint.ok === false && (
              <p className="mt-3 flex items-start gap-2 rounded-xl bg-gold-light p-3 text-xs text-navy ring-1 ring-navy/10">
                <Info className="mt-0.5 h-4 w-4 shrink-0" /> We could not save a backup copy online, but your {status.channel === 'whatsapp' ? 'WhatsApp' : 'email'} message is unaffected.
              </p>
            )}
            <p className="mt-4 text-xs text-charcoal/60">Didn’t open? Use a direct link:</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {waReady && (
                <a className="btn-whatsapp !min-h-[42px] !px-4 !text-xs" href={whatsappHref(message)} target="_blank" rel="noopener noreferrer">
                  <SocialIcon name="whatsapp" /> Open WhatsApp
                </a>
              )}
              {mailReady && (
                <a className="btn-outline !min-h-[42px] !px-4 !text-xs" href={emailHref(`Enquiry: ${context.productName} (${context.category})`, message.replace(/\*/g, ''))}>
                  <Mail className="h-4 w-4" /> Open email
                </a>
              )}
              <button type="button" onClick={reset} className="btn-outline !min-h-[42px] !px-4 !text-xs">
                <RotateCcw className="h-4 w-4" /> New enquiry
              </button>
            </div>
          </m.div>
        ) : (
          <m.form key="form" initial={{ opacity: 1 }} exit={{ opacity: 0 }} noValidate onSubmit={submit(variant === 'visa' ? 'email' : 'whatsapp')} className="mt-6" aria-label={`Enquiry form for ${context.productName}`}>
            {/* Hidden enquiry context (also embedded in the message text) */}
            <input type="hidden" name="product_name" value={context.productName} />
            <input type="hidden" name="product_category" value={context.category} />
            <input type="hidden" name="page_url" value={pageUrl} />
            <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
              <label htmlFor={`${uid}-hp`}>Leave this field empty</label>
              <input id={`${uid}-hp`} name="company_website" tabIndex={-1} autoComplete="off" />
            </div>

            {status.state === 'error' && (
              <div role="alert" className="mb-5 flex items-start gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-800 ring-1 ring-red-200">
                <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
                {status.kind === 'validation'
                  ? 'Please correct the highlighted fields and try again.'
                  : `${status.channel === 'whatsapp' ? 'WhatsApp' : 'Email'} enquiries are being set up. Please try the other option or check back shortly.`}
              </div>
            )}

            <div className={`grid gap-4 ${compact ? '' : 'sm:grid-cols-2'}`}>
              {field('name', 'Full name', { required: true, autoComplete: 'name', placeholder: 'Your name', wrapperClass: compact ? '' : 'sm:col-span-2' })}
              {field('phone', 'Mobile / WhatsApp', { required: true, type: 'tel', inputMode: 'tel', autoComplete: 'tel', placeholder: '+91 98XXX XXXXX' })}
              {field('email', 'Email', { type: 'email', autoComplete: 'email', placeholder: 'you@example.com' })}

              {variant === 'contact' &&
                field(
                  'subject',
                  'How can we help?',
                  {
                    wrapperClass: compact ? '' : 'sm:col-span-2',
                    children: [
                      <option key="none" value="">
                        Choose a topic (optional)
                      </option>,
                      ...CONTACT_TOPICS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      )),
                    ],
                  },
                  'select',
                )}
              {variant === 'general' &&
                field(
                  'travelType',
                  'Travel type',
                  {
                    children: [
                      <option key="none" value="">
                        Select travel type
                      </option>,
                      ...TRAVEL_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      )),
                    ],
                  },
                  'select',
                )}
              {variant === 'general' && field('destination', 'Destination', { placeholder: 'Where would you like to go?' })}

              {extraFields.map((f) => (
                <div key={f.name}>{field(f.name, f.label, { placeholder: f.placeholder })}</div>
              ))}

              {variant === 'visa' && field('nationality', 'Nationality', { placeholder: 'e.g. Indian' })}
              {variant === 'visa' &&
                field(
                  'purpose',
                  'Purpose of travel',
                  {
                    children: PURPOSES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    )),
                  },
                  'select',
                )}

              {variant !== 'contact' && field('date', variant === 'visa' ? 'Intended travel date' : variant === 'service' ? 'Date required' : 'Travel date', { type: 'date', min: minDate })}
              {variant !== 'visa' && variant !== 'contact' && field('travellers', variant === 'service' ? 'No. of people' : TRIP_VARIANTS.includes(variant) ? 'Adults' : 'Travellers', { type: 'number', inputMode: 'numeric', min: 1, max: 500, placeholder: '2' })}

              {TRIP_VARIANTS.includes(variant) && (
                <>
                  {field('children', 'Children (below 12 yrs)', { type: 'number', inputMode: 'numeric', min: 0, max: 50, placeholder: '0' })}
                  {field('departureCity', 'Departure city', { placeholder: 'e.g. Pune, Mumbai' })}
                  {field('duration', 'Trip duration (days)', { type: 'number', inputMode: 'numeric', min: 1, max: 60, placeholder: 'e.g. 5' })}
                  {field('hotel', 'Hotel category', { children: [<option key="none" value="">Select hotel category</option>, ...HOTEL_CATEGORIES.map((h) => <option key={h} value={h}>{h}</option>)] }, 'select')}
                  {field('budget', 'Budget per person', { children: [<option key="none" value="">Select budget</option>, ...BUDGETS.map((b) => <option key={b} value={b}>{b}</option>)] }, 'select')}
                  {field('visaHelp', 'Need visa assistance?', { children: [<option key="none" value="">Select</option>, ...YES_NO.map((y) => <option key={y} value={y}>{y}</option>)] }, 'select')}
                </>
              )}

              {field('message', variant === 'contact' ? 'Your message' : 'Message', { placeholder: variant === 'contact' ? 'Write your question or requirement here…' : 'Tell us anything that will help us plan — budget, preferences, questions…', wrapperClass: compact ? '' : 'sm:col-span-2' }, 'textarea')}
            </div>

            {/* Visa enquiries are routed to email first (client decision); trips go to WhatsApp first. */}
            {variant === 'visa' ? (
              <div className="mt-6">
                <button type="submit" className="btn-navy w-full gap-3 !min-h-[54px] text-[15px] font-semibold">
                  <Mail className="h-5 w-5" /> Send
                </button>
                <p className="mt-2 flex items-center justify-center gap-1.5 text-[12px] text-charcoal/55">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" /> Goes to our visa desk · {displayEmail()}
                </p>
              </div>
            ) : (
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <button type="submit" className="btn-whatsapp w-full">
                  <SocialIcon name="whatsapp" className="h-5 w-5" /> WhatsApp
                </button>
                <button type="button" onClick={submit('email')} className="btn-navy w-full">
                  <Mail className="h-5 w-5" /> Email
                </button>
              </div>
            )}
            {!waReady && !mailReady && (
              <p className="mt-3 flex items-start gap-1.5 text-xs text-charcoal/55">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" /> Contact channels are being configured.
              </p>
            )}
            <p className="mt-3 text-center text-[11px] leading-relaxed text-charcoal/50">
              This is an enquiry, not a booking. We will confirm availability, pricing and details with you.
            </p>
          </m.form>
        )}
      </AnimatePresence>
    </div>
  );
}