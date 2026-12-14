import { trackEvent } from './analytics';

/** POSTs JSON to one of the site's form endpoints and records the event. True when it was sent. */
async function send(url, body, event, formName, timeoutMs = 8000) {
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      keepalive: true, // a redirect right after doesn't cut it off
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (res.ok) trackEvent(event, { form_name: formName });
    else console.warn('Form was not sent', res.status);
    return res.ok;
  } catch (err) {
    console.warn('Form was not sent', err);
    return false;
  }
}

/**
 * Sales and contact forms: emails the visitor a copy and notifies the team (server/support.js).
 * body: { form, name | firstName + lastName, email, organisation?, role?, answers: [{ label, value }] }
 */
export const sendFormRequest = (body) =>
  send('/api/form-request', { ...body, page: window.location.href }, 'generate_lead', body.form);

/** Support questions from other forms: raises a ticket in the support flow. */
export const sendSupportRequest = (body) =>
  send(
    '/api/support/ticket',
    { ...body, page: window.location.pathname },
    'support_request',
    body.form,
    30_000, // the ticket flow replies only once the ticket exists
  );
