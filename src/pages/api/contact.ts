import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { validate, buildEmail } from '@/lib/forms';

export const prerender = false;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });

async function verifyTurnstile(token: string, ip: string | null) {
  const body = new FormData();
  body.append('secret', env.TURNSTILE_SECRET_KEY);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);
  const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
  if (!r.ok) return false;
  const out = (await r.json()) as { success?: boolean };
  return out.success === true;
}

export const POST: APIRoute = async ({ request }) => {
  // Same-origin only.
  const origin = request.headers.get('origin');
  if (origin && new URL(origin).host !== new URL(request.url).host) return json({ ok: false, error: 'Sorry, that did not work. Please call us.' }, 403);

  const len = Number(request.headers.get('content-length') || 0);
  if (len > 30_000) return json({ ok: false, error: 'Your message is too long. Please shorten it.' }, 413);

  let fd: FormData;
  try {
    fd = await request.formData();
  } catch {
    return json({ ok: false, error: 'Sorry, that did not work. Please call us.' }, 400);
  }

  // Honeypot: real users never see or fill this. Pretend success so bots learn nothing.
  if ((fd.get('company_website') as string | null)?.trim()) return json({ ok: true });

  const result = validate(fd);
  if (!result.ok) return json({ ok: false, errors: result.errors }, 422);

  const token = (fd.get('cf-turnstile-response') as string | null) || '';
  if (!token) return json({ ok: false, error: 'Please complete the security check and try again.' }, 400);
  const human = await verifyTurnstile(token, request.headers.get('CF-Connecting-IP')).catch(() => false);
  if (!human) return json({ ok: false, error: 'The security check did not pass. Please try again, or call us.' }, 400);

  const { subject, text, html } = buildEmail(result.data);
  const to = result.data.type === 'join' ? env.HIRING_EMAIL : env.CONTACT_EMAIL;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.FROM_EMAIL,
      to: [to],
      ...(result.data.fields.email ? { reply_to: result.data.fields.email } : {}),
      subject,
      text,
      html,
    }),
  });
  if (!res.ok) {
    console.error('Resend error', res.status, await res.text().catch(() => ''));
    return json({ ok: false, error: 'We could not send your message. Please call us instead.' }, 502);
  }
  return json({ ok: true });
};

// Anything but POST: not allowed.
export const ALL: APIRoute = () => new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });
