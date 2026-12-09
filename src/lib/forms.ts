/** Server-side validation + email building for the three inquiry forms. */

export type FormType = 'message' | 'bridal' | 'join';

export const SPECIALTIES = ['Color', 'Cuts', 'Bridal', 'Waxing'] as const;
export const ARRANGEMENTS = ['Commission', 'Booth rental', 'Not sure'] as const;

export interface CleanForm {
  type: FormType;
  fields: Record<string, string>;
}
export type FieldErrors = Record<string, string>;

const clean = (v: FormDataEntryValue | null, max: number) =>
  (typeof v === 'string' ? v : '').replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validate(fd: FormData): { ok: true; data: CleanForm } | { ok: false; errors: FieldErrors } {
  const errors: FieldErrors = {};
  const rawType = clean(fd.get('formType'), 20);
  if (rawType !== 'message' && rawType !== 'bridal' && rawType !== 'join') {
    return { ok: false, errors: { _form: 'Sorry, that did not work. Please call us.' } };
  }
  const type = rawType as FormType;
  const f: Record<string, string> = {};

  f.name = clean(fd.get('name'), 100);
  if (f.name.length < 2) errors.name = 'Please enter your name.';

  f.phone = clean(fd.get('phone'), 30);
  const digits = f.phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) errors.phone = 'Please enter a phone number we can call back.';

  f.email = clean(fd.get('email'), 150);
  if (f.email && !EMAIL.test(f.email)) errors.email = 'That email address does not look right.';
  if (type === 'join' && !f.email) errors.email = 'Please enter your email address.';

  f.message = clean(fd.get('message'), 4000);
  if (type !== 'join' && f.message.length < 5) errors.message = 'Please tell us a little about what you are looking for.';

  if (type === 'bridal') {
    f.eventDate = clean(fd.get('eventDate'), 40);
    f.partySize = clean(fd.get('partySize'), 10);
    if (!f.eventDate) errors.eventDate = 'Please choose your event date.';
    else if (!/^\d{4}-\d{2}-\d{2}$/.test(f.eventDate) || Number.isNaN(Date.parse(f.eventDate))) errors.eventDate = 'That date does not look right.';
    const n = Number(f.partySize);
    if (!f.partySize || !Number.isInteger(n) || n < 1 || n > 50) errors.partySize = 'Enter a party size between 1 and 50.';
  }

  if (type === 'join') {
    f.licenseType = clean(fd.get('licenseType'), 80);
    f.licenseNumber = clean(fd.get('licenseNumber'), 40);
    f.yearsExperience = clean(fd.get('yearsExperience'), 10);
    if (!f.licenseType) errors.licenseType = 'Please tell us your license type.';
    if (!f.licenseNumber) errors.licenseNumber = 'Please enter your NC license number.';
    const y = Number(f.yearsExperience);
    if (f.yearsExperience === '' || !Number.isFinite(y) || y < 0 || y > 70) errors.yearsExperience = 'Enter your years of experience (0–70).';
    f.specialties = fd
      .getAll('specialties')
      .map((v) => clean(v, 20))
      .filter((v) => (SPECIALTIES as readonly string[]).includes(v))
      .join(', ');
    f.arrangement = clean(fd.get('arrangement'), 20);
    if (!(ARRANGEMENTS as readonly string[]).includes(f.arrangement)) errors.arrangement = 'Please choose an option.';
  }

  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, data: { type, fields: f } };
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const oneLine = (s: string) => s.replace(/[\r\n]+/g, ' ').slice(0, 120);

const LABELS: Record<string, string> = {
  name: 'Name', phone: 'Phone', email: 'Email', eventDate: 'Event date', partySize: 'Party size',
  licenseType: 'License type', licenseNumber: 'NC license number', yearsExperience: 'Years of experience',
  specialties: 'Specialties', arrangement: 'Preferred arrangement', message: 'Message',
};
const ORDER: Record<FormType, string[]> = {
  message: ['name', 'phone', 'email', 'message'],
  bridal: ['name', 'phone', 'email', 'eventDate', 'partySize', 'message'],
  join: ['name', 'phone', 'email', 'licenseType', 'licenseNumber', 'yearsExperience', 'specialties', 'arrangement', 'message'],
};

export function buildEmail(data: CleanForm) {
  const { type, fields } = data;
  const heading =
    type === 'join' ? 'New Join Our Team inquiry' : type === 'bridal' ? 'New bridal / event inquiry' : 'New website message';
  const subject = oneLine(`${heading} from ${fields.name}`);
  const keys = ORDER[type].filter((k) => fields[k]);
  const footer =
    type === 'join'
      ? 'Sent from the Join Our Team form. Do not discuss pay or rent in writing unless you choose to.'
      : 'This is NOT a booking. Please call the client back to schedule.';
  const text = `${heading}\n\n${keys.map((k) => `${LABELS[k]}: ${fields[k]}`).join('\n')}\n\n${footer}\n`;
  const html = `<div style="font-family:system-ui,sans-serif;color:#22201d;max-width:560px">
<h2 style="font-family:Georgia,serif">${esc(heading)}</h2>
<table style="border-collapse:collapse;width:100%">${keys
    .map(
      (k) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#5c5046;vertical-align:top;white-space:nowrap">${esc(LABELS[k])}</td><td style="padding:6px 0;white-space:pre-wrap">${esc(fields[k])}</td></tr>`,
    )
    .join('')}</table>
<p style="color:#5c5046;margin-top:24px">${esc(footer)}</p></div>`;
  return { subject, text, html };
}
