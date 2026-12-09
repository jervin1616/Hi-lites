// Progressive form handling: loads Cloudflare Turnstile lazily (on first interaction / near viewport),
// posts to /api/contact, shows inline errors and a status message.
declare global {
  interface Window {
    turnstile?: { render: (el: HTMLElement, opts: Record<string, unknown>) => string; reset: (id?: string) => void };
    __tsLoading?: Promise<void>;
  }
}

function loadTurnstile(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  if (window.__tsLoading) return window.__tsLoading;
  window.__tsLoading = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error('turnstile failed to load'));
    document.head.appendChild(s);
  });
  return window.__tsLoading;
}

document.querySelectorAll<HTMLFormElement>('form[data-inquiry]').forEach((form) => {
  const box = form.querySelector<HTMLElement>('[data-turnstile]')!;
  const status = form.querySelector<HTMLElement>('[data-status]')!;
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]')!;
  let widgetId: string | undefined;
  let rendering: Promise<void> | undefined;

  const ensureWidget = () =>
    (rendering ??= loadTurnstile()
      .then(() => {
        widgetId = window.turnstile!.render(box, { sitekey: box.dataset.sitekey, theme: 'light' });
      })
      .catch(() => {
        status.textContent = 'We could not load the security check. Please call us instead.';
      }));

  form.addEventListener('focusin', ensureWidget, { once: true });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { io.disconnect(); setTimeout(ensureWidget, 800); }
    }, { rootMargin: '300px' });
    io.observe(form);
  }

  const clearErrors = () => {
    form.querySelectorAll<HTMLElement>('[data-error-for]').forEach((e) => { e.hidden = true; e.textContent = ''; });
    form.querySelectorAll('[aria-invalid]').forEach((e) => e.removeAttribute('aria-invalid'));
  };
  const showError = (name: string, msg: string) => {
    const p = form.querySelector<HTMLElement>(`[data-error-for="${name}"]`);
    if (p) { p.textContent = msg; p.hidden = false; }
    form.querySelectorAll(`[name="${name}"]`).forEach((el) => el.setAttribute('aria-invalid', 'true'));
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors();
    status.textContent = '';

    if (!form.checkValidity()) {
      // Surface native messages inline and focus the first invalid control.
      const invalid = Array.from(form.querySelectorAll<HTMLInputElement>(':invalid'));
      invalid.forEach((el) => showError(el.name, el.validationMessage || 'Please check this field.'));
      invalid[0]?.focus();
      status.textContent = 'Please fix the highlighted fields.';
      return;
    }

    await ensureWidget();
    const token = (form.querySelector<HTMLInputElement>('[name="cf-turnstile-response"]'))?.value;
    if (!token) {
      status.textContent = 'Please wait a moment for the security check to finish, then press send again.';
      return;
    }

    submit.disabled = true;
    submit.textContent = 'Sending…';
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      const out = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; errors?: Record<string, string> };
      if (res.ok && out.ok) {
        const msg = form.dataset.success || 'Thank you! Your message is on its way. We will call you back to talk it through and find a time.';
        form.replaceChildren(Object.assign(document.createElement('p'), {
          className: 'rounded-2xl bg-gold-soft p-6 font-serif text-2xl text-ink',
          textContent: msg,
          tabIndex: -1,
        }));
        (form.firstElementChild as HTMLElement | null)?.focus();
        return;
      }
      if (out.errors) {
        Object.entries(out.errors).forEach(([k, v]) => showError(k, v));
        status.textContent = 'Please fix the highlighted fields.';
        form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      } else {
        status.textContent = out.error || 'Something went wrong. Please call us instead.';
      }
      window.turnstile?.reset(widgetId);
    } catch {
      status.textContent = 'We could not connect. Please try again, or call us.';
      window.turnstile?.reset(widgetId);
    } finally {
      if (form.isConnected) { submit.disabled = false; submit.textContent = submit.dataset.label || 'Send message'; }
    }
  });
  submit.dataset.label = submit.textContent || 'Send message';
});
export {};
