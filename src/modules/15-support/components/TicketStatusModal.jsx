import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { ROUTES } from '@/constants/routes';
import { Field, IconTile, INPUT, SUBMIT } from './SupportForm';

/**
 * "Check ticket status" modal (replaces the old 15.14 page): ticket reference + work email, then a
 * result note. A native <dialog> opened with showModal(),
 * so focus is trapped, Escape closes it and the page behind is inert. Clicking the backdrop closes too.
 *
 * Lookup posts { ticketId, email } to a Power Automate flow. 200 → { found, ticketId, title, status,
 * createdOn, lastUpdated }; 404 → { found: false, message }, and the message is shown as is.
 * The URL carries the flow's signature, so it lives in VITE_TICKET_STATUS_URL (.env.local locally,
 * the hosting provider's environment variables in production) rather than in git.
 */
const STATUS_URL = import.meta.env.VITE_TICKET_STATUS_URL;
const NOT_FOUND =
  'We could not find a ticket with that reference and email. Check both against your confirmation email.';

async function lookupTicket(ticketId, email) {
  if (!STATUS_URL) throw new Error('VITE_TICKET_STATUS_URL is not set');
  const res = await fetch(STATUS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ticketId, email }),
  });
  const json = await res.json().catch(() => ({}));
  if (res.ok && json.found !== false) return { kind: 'found', ticket: { ticketId, ...json } };
  if (res.status === 404 || json.found === false) {
    return { kind: 'missing', ticketId, message: json.message || NOT_FOUND };
  }
  throw new Error(`Status lookup failed (${res.status})`);
}

const formatDate = (value) => {
  const d = value ? new Date(value) : null;
  if (!d || Number.isNaN(d.getTime())) return value || '—';
  return new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short' }).format(d);
};

/** Status pill colour by keyword; anything unknown stays neutral. */
function statusTone(status = '') {
  const s = status.toLowerCase();
  if (/resolv|closed|complete|cancel/.test(s)) return 'bg-[#e7f5ee] text-[#0e8a5f]';
  if (/wait|pending|hold|customer/.test(s)) return 'bg-[#fff4e0] text-[#a35a00]';
  if (/progress|review|active|open/.test(s)) return 'bg-[#e8f0ff] text-[#0060ff]';
  return 'bg-[#f2f2f5] text-ink-800';
}

const GHOST =
  'rounded-pill border border-border-default bg-surface-white px-5 py-2.5 text-[14px] font-medium transition-colors hover:bg-surface-subtle';
export default function TicketStatusModal({ onClose }) {
  const dialog = useRef(null);
  const [lookup, setLookup] = useState(null); // null | { kind: 'found' | 'missing', ... }
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [values, setValues] = useState({ ref: '', email: '' });

  useEffect(() => {
    const d = dialog.current;
    if (d && !d.open) d.showModal();
    d?.querySelector('input')?.focus(); // start on the reference field, not the close button
    // No close() on cleanup: unmounting removes the dialog, and a close event would re-fire onClose.
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (busy) return;
    const ref = values.ref.trim();
    const email = values.email.trim();
    setBusy(true);
    setError('');
    try {
      setLookup(await lookupTicket(ref, email));
    } catch {
      setError('We could not check your ticket right now. Please try again in a moment.');
    } finally {
      setBusy(false);
    }
  };

  const reset = () => {
    setLookup(null);
    requestAnimationFrame(() => dialog.current?.querySelector('input')?.focus());
  };

  return (
    <dialog
      ref={dialog}
      aria-labelledby="ticket-status-title"
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && dialog.current.close()}
      className="m-auto w-[calc(100%-32px)] max-w-[520px] rounded-[24px] border border-border-muted bg-surface-white p-0 text-ink-900 shadow-[0_24px_60px_-12px_rgb(11_11_18/0.25)] backdrop:bg-[rgb(11_11_18/0.45)] backdrop:backdrop-blur-[2px]"
    >
      <div className="flex max-h-[calc(100dvh-32px)] flex-col gap-6 overflow-y-auto p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <IconTile name="list-checks" />
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label="Close"
            className="-mr-2 -mt-2 flex size-9 items-center justify-center rounded-full text-ink-600 transition-colors hover:bg-[#f2f2f5] hover:text-ink-900"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path
                d="M2 2l10 10M12 2L2 12"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <div className="flex flex-col gap-2">
          <h2 id="ticket-status-title" className="text-[26px] font-medium tracking-[-0.6px]">
            Find your ticket
          </h2>
          <p className="text-[15px] leading-[1.55] text-ink-700">
            Enter the reference from your confirmation email and the email you used when you raised
            the ticket.
          </p>
        </div>

        {lookup === null ? (
          <form onSubmit={onSubmit} className="flex flex-col gap-4">
            <Field label="Ticket reference">
              {(id) => (
                <input
                  id={id}
                  name="ref"
                  required
                  value={values.ref}
                  onChange={(e) => setValues((v) => ({ ...v, ref: e.target.value }))}
                  placeholder="e.g. CAS-02134-H1X6Y4"
                  autoComplete="off"
                  spellCheck={false}
                  className={INPUT}
                />
              )}
            </Field>
            <Field label="Email">
              {(id) => (
                <input
                  id={id}
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={values.email}
                  onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                  placeholder="you@company.com"
                  className={INPUT}
                />
              )}
            </Field>
            {error && (
              <p role="alert" className="text-[13.5px] leading-[1.5] text-[#c4321c]">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={busy}
              aria-busy={busy}
              className={`${SUBMIT} mt-1 disabled:cursor-wait disabled:opacity-70`}
            >
              {busy ? 'Checking…' : 'Check status'}
            </button>
          </form>
        ) : lookup.kind === 'found' ? (
          <div role="status" className="flex flex-col gap-4">
            <div className="overflow-hidden rounded-[16px] border border-border-muted">
              <div className="flex flex-wrap items-start justify-between gap-3 bg-[#f7f7f8] p-4">
                <div className="min-w-0">
                  <p className="font-mono text-[12.5px] text-ink-600">{lookup.ticket.ticketId}</p>
                  <p className="mt-1 text-[15px] font-medium leading-[1.4] text-ink-900">
                    {lookup.ticket.title || 'Support request'}
                  </p>
                </div>
                {lookup.ticket.status && (
                  <span
                    className={`shrink-0 rounded-pill px-3 py-1 text-[12.5px] font-medium ${statusTone(lookup.ticket.status)}`}
                  >
                    {lookup.ticket.status}
                  </span>
                )}
              </div>
              <dl className="grid grid-cols-2 gap-4 p-4 text-[13.5px]">
                <div>
                  <dt className="text-ink-600">Raised</dt>
                  <dd className="mt-0.5 font-medium text-ink-900">
                    {formatDate(lookup.ticket.createdOn)}
                  </dd>
                </div>
                <div>
                  <dt className="text-ink-600">Last updated</dt>
                  <dd className="mt-0.5 font-medium text-ink-900">
                    {formatDate(lookup.ticket.lastUpdated)}
                  </dd>
                </div>
              </dl>
            </div>
            <p className="text-[13.5px] leading-[1.55] text-ink-700">
              To add details or ask for an update, reply to your confirmation email and our team
              will respond in the same thread.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <button type="button" onClick={reset} className={GHOST}>
                Check another ticket
              </button>
            </div>
          </div>
        ) : (
          <div role="status" className="flex flex-col gap-4">
            <div className="rounded-[14px] border border-border-muted bg-[#f7f7f8] p-4">
              <p className="text-[14px] font-medium text-ink-900">
                No ticket found for “{lookup.ticketId}”
              </p>
              <p className="mt-1 text-[13.5px] leading-[1.55] text-ink-700">{lookup.message}</p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <button type="button" onClick={reset} className={GHOST}>
                Try again
              </button>
              <Link
                to={`${ROUTES.supportPage.overview}#ticket`}
                onClick={() => dialog.current?.close()}
                className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-ink-800"
              >
                Submit a new request
                <span
                  aria-hidden="true"
                  className="text-brand-magenta transition-transform group-hover:translate-x-0.5"
                >
                  →
                </span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
