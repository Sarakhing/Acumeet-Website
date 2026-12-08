import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { ROUTES } from '@/constants/routes';
import { Field, IconTile, INPUT, SUBMIT } from './SupportForm';

const STATUSES = [
  ['Received', 'We have your request.'],
  ['In review', 'Our team is working on it.'],
  ['Waiting on you', 'We need more information from you.'],
  ['Resolved', 'The issue is fixed or answered.'],
];

/**
 * "Check ticket status" modal (replaces the old 15.14 page): ticket reference + work email, then a
 * result note, with what each status means underneath. A native <dialog> opened with showModal(),
 * so focus is trapped, Escape closes it and the page behind is inert. Clicking the backdrop closes too.
 * There is no ticket lookup service yet, so a lookup shows how to get an update by email.
 */
export default function TicketStatusModal({ onClose }) {
  const dialog = useRef(null);
  const [lookup, setLookup] = useState(null);

  useEffect(() => {
    const d = dialog.current;
    if (d && !d.open) d.showModal();
    d?.querySelector('input')?.focus(); // start on the reference field, not the close button
    // No close() on cleanup: unmounting removes the dialog, and a close event would re-fire onClose.
  }, []);

  const onSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setLookup(String(data.get('ref') ?? '').trim());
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
            Enter the reference from your confirmation email and the work email you used.
          </p>
        </div>

        {lookup === null ? (
          <form onSubmit={onSubmit} className="flex flex-col gap-4">
            <Field label="Ticket reference">
              {(id) => (
                <input id={id} name="ref" required placeholder="e.g. ACU-12345" className={INPUT} />
              )}
            </Field>
            <Field label="Work email">
              {(id) => (
                <input
                  id={id}
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@company.com"
                  className={INPUT}
                />
              )}
            </Field>
            <button type="submit" className={`${SUBMIT} mt-1`}>
              Check status
            </button>
          </form>
        ) : (
          <div role="status" className="flex flex-col gap-4">
            <div className="rounded-[14px] border border-border-muted bg-[#f7f7f8] p-4">
              <p className="text-[14px] font-medium text-ink-900">
                We could not find {lookup ? `“${lookup}”` : 'that ticket'} yet
              </p>
              <p className="mt-1 text-[13.5px] leading-[1.55] text-ink-700">
                Check the reference in your confirmation email. For an update, reply to that email
                and our team will respond in the same thread.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <button
                type="button"
                onClick={() => setLookup(null)}
                className="rounded-pill border border-border-default bg-surface-white px-5 py-2.5 text-[14px] font-medium transition-colors hover:bg-surface-subtle"
              >
                Try another reference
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

        <div className="flex flex-col gap-3 border-t border-border-muted pt-5">
          <p className="text-[13px] font-medium text-ink-900">What each status means</p>
          <dl className="grid gap-x-5 gap-y-2.5 sm:grid-cols-2">
            {STATUSES.map(([k, v]) => (
              <div key={k} className="flex flex-col">
                <dt className="text-[13px] font-medium text-ink-900">{k}</dt>
                <dd className="text-[12.5px] leading-[1.45] text-ink-600">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </dialog>
  );
}
