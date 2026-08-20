/**
 * Contact form submission — STUBBED.
 *
 * There is no backend. This validates and resolves after a short delay so the
 * loading, success and failure states can be exercised.
 *
 * TODO (client's technical colleague): point `sendMessage` at a real endpoint.
 * The contract below (validate → POST JSON → typed result) should not need to
 * change; only the fetch target does.
 *
 *   Formspree   POST https://formspree.io/f/<id>     ← no server needed
 *   Web3Forms   POST https://api.web3forms.com/submit
 *   Basin       POST https://usebasin.com/f/<id>
 *   Netlify     add data-netlify="true" to the <form>, no JS needed
 *
 * Set the endpoint with VITE_CONTACT_ENDPOINT. Do NOT put a secret API key in
 * here — this bundle is public. Use a provider that accepts a public form
 * endpoint, or add a serverless function in front of one that does not.
 *
 * Whatever you pick, add spam protection. The honeypot field below catches
 * naive bots; a provider-side captcha handles the rest.
 */

export type ContactSubject = 'general' | 'product' | 'bulk' | 'grading';

export const CONTACT_SUBJECTS: ContactSubject[] = ['general', 'product', 'bulk', 'grading'];

export interface ContactPayload {
  name: string;
  email: string;
  subject: ContactSubject;
  message: string;
  /** Optional product reference when the form was opened from a listing. */
  product?: string;
  /** Honeypot. Must be empty; bots fill it in. */
  company?: string;
}

export type ContactField = 'name' | 'email' | 'subject' | 'message';

export type ContactErrors = Partial<Record<ContactField, string>>;

export type ContactResult =
  | { ok: true }
  | { ok: false; reason: 'validation'; errors: ContactErrors }
  | { ok: false; reason: 'network' | 'server' };

/** Same pragmatic email check as the newsletter. */
export function isValidEmail(value: string): boolean {
  const trimmed = value.trim();
  if (trimmed.length < 6 || trimmed.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

/**
 * Validates a payload and returns per-field messages.
 *
 * Returns i18n *keys*, not English strings, so the form renders errors in the
 * active locale rather than hardcoding copy in the data layer.
 */
export function validateContact(payload: ContactPayload): ContactErrors {
  const errors: ContactErrors = {};

  if (payload.name.trim().length < 2) errors.name = 'contact.errors.name';
  if (!isValidEmail(payload.email)) errors.email = 'contact.errors.email';
  if (!CONTACT_SUBJECTS.includes(payload.subject)) errors.subject = 'contact.errors.subject';
  if (payload.message.trim().length < 10) errors.message = 'contact.errors.message';
  if (payload.message.trim().length > 5000) errors.message = 'contact.errors.messageLong';

  return errors;
}

const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

export async function sendMessage(payload: ContactPayload): Promise<ContactResult> {
  const errors = validateContact(payload);
  if (Object.keys(errors).length > 0) return { ok: false, reason: 'validation', errors };

  // Silently succeed for bots so they get no signal to retry.
  if (payload.company) return { ok: true };

  if (!ENDPOINT) {
    if (import.meta.env.DEV) {
      console.info('[contact] STUB — would send:', payload);
      console.info('[contact] Set VITE_CONTACT_ENDPOINT to go live.');
    }
    await new Promise((resolve) => setTimeout(resolve, 900));
    return { ok: true };
  }

  try {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: payload.name.trim(),
        email: payload.email.trim(),
        subject: payload.subject,
        message: payload.message.trim(),
        product: payload.product,
      }),
    });

    return response.ok ? { ok: true } : { ok: false, reason: 'server' };
  } catch {
    return { ok: false, reason: 'network' };
  }
}
