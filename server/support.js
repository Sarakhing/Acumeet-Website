/**
 * Server-side support endpoints. The browser never sees the Power Automate URLs: it posts to
 * /api/support/*, and these handlers forward to the flows using URLs read from server-only env vars
 * (no VITE_ prefix, so Vite never bundles them):
 *
 *   SUPPORT_TICKET_URL  "Raise a ticket" flow (support forms, and "Support" on the contact form)
 *   TICKET_STATUS_URL   "Ticket status" flow (Check ticket status modal)
 *   FORM_BOOK_DEMO_URL, FORM_ENTERPRISE_DEMO_URL, FORM_POC_URL,
 *   FORM_CONTACT_SALES_URL, FORM_CONTACT_ENTERPRISE_URL
 *                       one flow each for those forms: emails the requester and notifies the team
 *   FORM_REQUEST_URL    the same for every other form (the general contact form)
 *
 * Handlers use only the web-standard Request/Response, so they run on Vercel functions (api/),
 * the Vite dev/preview server (vite.config.js), or any other host that speaks fetch.
 */

import { FORMS, formEmails } from './formEmails.js';
import { spamReason } from './spam.js';

/** Largest request body accepted (Vercel caps function bodies at 4.5 MB). */
export const MAX_BODY = 4.4 * 1024 * 1024;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

async function readJson(request) {
  if (request.method !== 'POST') return { error: json(405, { message: 'Method not allowed' }) };
  const length = Number(request.headers.get('content-length') ?? 0);
  if (length > MAX_BODY) return { error: json(413, { message: 'Request is too large' }) };
  try {
    const text = await request.text();
    if (text.length > MAX_BODY) return { error: json(413, { message: 'Request is too large' }) };
    const body = JSON.parse(text);
    if (!body || typeof body !== 'object') throw new Error('not an object');
    return { body };
  } catch {
    return { error: json(400, { message: 'Invalid request' }) };
  }
}

const str = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

/** POSTs JSON to a flow and relays its status and JSON reply (or an empty object). */
async function forward(url, payload) {
  let res;
  try {
    res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(30_000),
    });
  } catch {
    return json(502, { message: 'Support service unavailable' });
  }
  const reply = await res.json().catch(() => ({}));
  return json(res.status, reply && typeof reply === 'object' ? reply : {});
}

/** POST /api/support/ticket: validates the form fields and forwards them to the ticket flow. */
export async function handleTicket(request, env) {
  if (!env.SUPPORT_TICKET_URL) return json(500, { message: 'Support form is not configured' });
  const { body, error } = await readJson(request);
  if (error) return error;
  const spam = spamReason(request, body);
  if (spam) {
    console.warn('Form refused:', spam);
    return json(400, { message: 'We could not accept this request' });
  }

  const payload = {
    source: 'acumeet-website',
    form: str(body.form, 40),
    page: str(body.page, 300),
    submittedAt: new Date().toISOString(),
    name: str(body.name, 200),
    email: str(body.email, 320),
    company: str(body.company, 200),
    subject: str(body.subject, 300),
    issueType: str(body.issueType, 100),
    description: str(body.description, 20_000),
    attachment: null,
  };
  if (!payload.name || !EMAIL.test(payload.email) || !payload.subject || !payload.description) {
    return json(400, { message: 'Please fill in the required fields' });
  }

  const a = body.attachment;
  if (a && typeof a === 'object' && typeof a.contentBase64 === 'string') {
    payload.attachment = {
      name: str(a.name, 255) || 'attachment',
      contentType: str(a.contentType, 120) || 'application/octet-stream',
      size: Number(a.size) || 0,
      contentBase64: a.contentBase64,
    };
  }
  return forward(env.SUPPORT_TICKET_URL, payload);
}

/** POST /api/support/ticket-status: { ticketId, email } → the flow's 200 / 404 reply. */
export async function handleTicketStatus(request, env) {
  if (!env.TICKET_STATUS_URL) return json(500, { message: 'Ticket lookup is not configured' });
  const { body, error } = await readJson(request);
  if (error) return error;

  const ticketId = str(body.ticketId, 64);
  const email = str(body.email, 320);
  if (!ticketId || !EMAIL.test(email)) {
    return json(400, { message: 'Enter your ticket reference and email' });
  }
  return forward(env.TICKET_STATUS_URL, { ticketId, email });
}

/**
 * POST /api/form-request: a sales or contact form was submitted (see FORMS in formEmails.js).
 * Forwards the answers plus two ready-to-send emails: `emails.requester` (a copy for the visitor)
 * and `emails.team` (the notification). `answers` is [{ label, value }] in form order.
 */
export async function handleFormRequest(request, env) {
  const { body, error } = await readJson(request);
  if (error) return error;
  const spam = spamReason(request, body);
  if (spam) {
    console.warn('Form refused:', spam);
    return json(400, { message: 'We could not accept this request' });
  }

  const form = str(body.form, 60);
  if (!Object.hasOwn(FORMS, form)) return json(400, { message: 'Unknown form' });
  const flowUrl = env[FORMS[form].flow] || env.FORM_REQUEST_URL;
  if (!flowUrl) return json(500, { message: 'This form is not configured' });
  const firstName = str(body.firstName, 100);
  const lastName = str(body.lastName, 100);
  const payload = {
    source: 'acumeet-website',
    form,
    formTitle: FORMS[form].title,
    page: str(body.page, 300),
    submittedAt: new Date().toISOString(),
    name: str(body.name, 200) || `${firstName} ${lastName}`.trim(),
    firstName,
    lastName,
    email: str(body.email, 320),
    organisation: str(body.organisation, 200),
    role: str(body.role, 200),
    answers: (Array.isArray(body.answers) ? body.answers : []).slice(0, 30).map((a) => ({
      label: str(a?.label, 200),
      value: str(a?.value, 5000),
    })),
  };
  if (!payload.name || !EMAIL.test(payload.email)) {
    return json(400, { message: 'Please fill in your name and work email' });
  }
  return forward(flowUrl, { ...payload, emails: formEmails(payload) });
}

/** Path → handler, shared by the Vercel functions and the Vite middleware. */
export const ROUTES = {
  '/api/support/ticket': handleTicket,
  '/api/support/ticket-status': handleTicketStatus,
  '/api/form-request': handleFormRequest,
};
