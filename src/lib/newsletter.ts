/**
 * Newsletter signup — STUBBED.
 *
 * There is no backend. This validates client-side and resolves after a short
 * delay so the UI states can be exercised.
 *
 * TODO (client's technical colleague): point `subscribe` at a real provider.
 * Whatever you choose, the contract below (validate → POST → typed result)
 * should not need to change; only the fetch call inside does.
 *
 *   Mailchimp   POST https://<dc>.api.mailchimp.com/3.0/lists/<id>/members
 *   Buttondown  POST https://api.buttondown.email/v1/subscribers
 *   Brevo       POST https://api.brevo.com/v3/contacts
 *   Formspree   POST https://formspree.io/f/<id>          ← simplest, no server
 *
 * IMPORTANT: this is a static site with no server. Do not put a provider API
 * key in here — anything in the bundle is public. Use a provider that accepts
 * a public form endpoint (Formspree, Buttondown embed) or add a serverless
 * function and set the endpoint via VITE_NEWSLETTER_ENDPOINT.
 */

export type SubscribeResult =
  | { ok: true }
  | { ok: false; reason: 'invalid-email' | 'network' | 'already-subscribed' | 'unknown' };

/** Pragmatic email check: rejects obvious typos without rejecting valid addresses. */
export function isValidEmail(value: string): boolean {
  const trimmed = value.trim();
  if (trimmed.length < 6 || trimmed.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

const ENDPOINT = import.meta.env.VITE_NEWSLETTER_ENDPOINT as string | undefined;

export async function subscribe(email: string): Promise<SubscribeResult> {
  if (!isValidEmail(email)) return { ok: false, reason: 'invalid-email' };

  /*
   * No endpoint configured. Succeeds in development so the UI is demonstrable;
   * fails in production rather than telling a real visitor they are subscribed
   * when nothing recorded it. Same reasoning as sendMessage in lib/contact.ts.
   */
  if (!ENDPOINT) {
    if (import.meta.env.DEV) {
      console.info(
        `[newsletter] STUB — would subscribe "${email}". Set VITE_NEWSLETTER_ENDPOINT to go live.`,
      );
      await new Promise((resolve) => setTimeout(resolve, 700));
      return { ok: true };
    }
    return { ok: false, reason: 'unknown' };
  }

  try {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ email: email.trim() }),
    });

    if (response.ok) return { ok: true };
    if (response.status === 409) return { ok: false, reason: 'already-subscribed' };
    return { ok: false, reason: 'unknown' };
  } catch {
    return { ok: false, reason: 'network' };
  }
}
