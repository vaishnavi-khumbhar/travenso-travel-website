import { useEffect, useId, useRef, useState } from 'react';
import { CircleCheck, CircleAlert, FileUp, Send, X } from 'lucide-react';
import { CAREERS_EMAIL } from '../config/business';
import useClientSearchParams from '../hooks/useClientSearchParams';

export const POSITIONS = ['Travel Consultant', 'Visa Executive', 'Ticketing Executive', 'Sales & Business Development', 'Operations', 'Marketing', 'Internship', 'Other'];
const EXPERIENCE = ['Fresher', '0–1 year', '1–3 years', '3–5 years', '5–10 years', '10+ years'];
const MAX_MB = 5;
const ACCEPT = '.pdf,.doc,.docx';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * HR / careers form with CV upload.
 * Submits as a normal multipart form to FormSubmit.co, which emails the details
 * and the CV (as an attachment) to CAREERS_EMAIL — no backend or API key needed.
 * The very first submission sends an activation email to CAREERS_EMAIL; click the
 * link in it once, and every application after that is delivered.
 */
export default function CareerForm({ bare = false, defaultPosition = '' }) {
  const uid = useId();
  const fileRef = useRef(null);
  const [params] = useClientSearchParams();
  const sent = params.get('application') === 'sent';
  const [values, setValues] = useState({ name: '', phone: '', email: '', position: POSITIONS.includes(defaultPosition) ? defaultPosition : '', experience: '', city: '', message: '' });
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [nextUrl, setNextUrl] = useState('');

  useEffect(() => {
    setNextUrl(`${window.location.origin}${window.location.pathname}?application=sent#careers`);
  }, []);

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const pickFile = (e) => {
    const f = e.target.files?.[0] || null;
    setFile(f);
    if (errors.cv) setErrors((er) => ({ ...er, cv: undefined }));
  };
  const clearFile = () => {
    setFile(null);
    if (fileRef.current) fileRef.current.value = '';
  };

  const validate = () => {
    const e = {};
    if (values.name.trim().length < 2) e.name = 'Please enter your full name.';
    const digits = values.phone.replace(/[^\d]/g, '');
    if (digits.length < 10 || digits.length > 15) e.phone = 'Enter a valid mobile number.';
    if (!EMAIL_RE.test(values.email.trim())) e.email = 'Please enter a valid email address.';
    if (!values.position) e.position = 'Please choose a position.';
    if (!file) e.cv = 'Please attach your CV.';
    else if (!/\.(pdf|docx?)$/i.test(file.name)) e.cv = 'Upload a PDF or Word (.doc / .docx) file.';
    else if (file.size > MAX_MB * 1024 * 1024) e.cv = `File is too large — maximum ${MAX_MB} MB.`;
    return e;
  };

  const onSubmit = (e) => {
    if (e.currentTarget.elements.namedItem('_honey')?.value) {
      e.preventDefault();
      return;
    }
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) {
      e.preventDefault();
      document.getElementById(`${uid}-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setSubmitting(true); // let the browser post the multipart form (with the CV) to FormSubmit
  };

  if (sent) {
    return (
      <div className={bare ? 'py-8 text-center' : 'card p-8 text-center sm:p-10'} role="status">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold-light text-navy">
          <CircleCheck className="h-8 w-8" aria-hidden="true" />
        </span>
        <h3 className="mt-5 text-xl font-semibold">Thank you — your application has been sent</h3>
        <p className="mx-auto mt-2 max-w-md text-charcoal/70">Our HR team will review your CV and contact you if your profile matches a current opening.</p>
      </div>
    );
  }

  const field = (name, label, allProps = {}, el = 'input', children = null) => {
    const { wrapperClass = '', ...props } = allProps;
    const id = `${uid}-${name}`;
    const err = errors[name];
    const common = {
      id,
      name,
      value: values[name],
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
        {el === 'select' ? <select {...common}>{children}</select> : el === 'textarea' ? <textarea rows={4} {...common} /> : <input {...common} />}
        {err && <p id={`${id}-err`} className="mt-1.5 text-xs font-medium text-red-600">{err}</p>}
      </div>
    );
  };

  return (
    <form
      action={`https://formsubmit.co/${CAREERS_EMAIL}`}
      method="POST"
      encType="multipart/form-data"
      onSubmit={onSubmit}
      noValidate
      className={bare ? 'relative' : 'card relative overflow-hidden p-6 sm:p-8'}
    >
      {!bare && <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold via-gold-dark to-navy" aria-hidden="true" />}
      <input type="hidden" name="_subject" value={`Job application: ${values.position || 'General'} — ${values.name || 'Website'}`} />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_captcha" value="false" />
      {nextUrl && <input type="hidden" name="_next" value={nextUrl} />}
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {Object.keys(errors).some((k) => errors[k]) && (
        <div className="mb-5 flex items-start gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-700" role="alert">
          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /> Please correct the highlighted fields and try again.
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {field('name', 'Full name', { required: true, autoComplete: 'name', placeholder: 'Your name', wrapperClass: 'sm:col-span-2' })}
        {field('phone', 'Mobile number', { required: true, type: 'tel', inputMode: 'tel', autoComplete: 'tel', placeholder: '+91 98XXX XXXXX' })}
        {field('email', 'Email', { required: true, type: 'email', autoComplete: 'email', placeholder: 'you@example.com' })}
        {field('position', 'Position applying for', { required: true }, 'select', [
          <option key="none" value="">Select a position</option>,
          ...POSITIONS.map((p) => <option key={p} value={p}>{p}</option>),
        ])}
        {field('experience', 'Experience', {}, 'select', [
          <option key="none" value="">Select experience</option>,
          ...EXPERIENCE.map((p) => <option key={p} value={p}>{p}</option>),
        ])}
        {field('city', 'Current city', { autoComplete: 'address-level2', placeholder: 'e.g. Pune', wrapperClass: 'sm:col-span-2' })}

        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-cv`} className="field-label">
            Upload CV<span className="text-red-500"> *</span>
          </label>
          <label
            htmlFor={`${uid}-cv`}
            className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-4 py-7 text-center transition hover:border-gold hover:bg-gold-light/50 ${errors.cv ? 'border-red-300 bg-red-50/60' : 'border-navy/15 bg-soft'}`}
          >
            <FileUp className="h-7 w-7 text-gold" aria-hidden="true" />
            {file ? (
              <span className="text-sm font-medium text-navy">{file.name} <span className="text-charcoal/50">({(file.size / 1024 / 1024).toFixed(2)} MB)</span></span>
            ) : (
              <span className="text-sm text-charcoal/70"><span className="font-medium text-gold">Click to choose a file</span> — PDF, DOC or DOCX, up to {MAX_MB} MB</span>
            )}
          </label>
          <input
            ref={fileRef}
            id={`${uid}-cv`}
            type="file"
            name="attachment"
            accept={ACCEPT}
            onChange={pickFile}
            className="sr-only"
            aria-invalid={errors.cv ? 'true' : undefined}
            aria-describedby={errors.cv ? `${uid}-cv-err` : undefined}
          />
          {file && (
            <button type="button" onClick={clearFile} className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-charcoal/60 hover:text-red-600">
              <X className="h-3.5 w-3.5" aria-hidden="true" /> Remove file
            </button>
          )}
          {errors.cv && <p id={`${uid}-cv-err`} className="mt-1.5 text-xs font-medium text-red-600">{errors.cv}</p>}
        </div>

        {field('message', 'Cover note', { placeholder: 'A few lines about yourself (optional)', wrapperClass: 'sm:col-span-2' }, 'textarea')}
      </div>

      <button type="submit" disabled={submitting} className="btn-navy mt-6 w-full">
        <Send className="h-4 w-4" aria-hidden="true" /> {submitting ? 'Sending application…' : 'Submit application'}
      </button>
      <p className="mt-3 text-center text-[11px] leading-relaxed text-charcoal/50">
        Your details and CV are sent securely to our HR team and used only for recruitment.
      </p>
    </form>
  );
}