import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router';
import Container from '@/components/ui/Container';
import DuoIcon from '@/modules/11-enterprise/components/DuoIcon';
import { cn } from '@/utils/cn';
import { TICKET_STATUS_HASH } from './ticketStatus';

export const ISSUE_TYPES = [
  'Account and access',
  'Meeting capture',
  'Transcription and summaries',
  'Atlas',
  'Integrations',
  'Security and privacy',
  'Billing',
  'Performance or service issue',
  'Other',
];

export const INPUT =
  'w-full rounded-[10px] border border-border-muted bg-surface-white px-3.5 py-2.5 text-[14px] text-ink-900 outline-none transition-colors placeholder:text-ink-500 focus:border-brand-blue';

const SELECT_ARROW =
  'appearance-none bg-[url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20fill%3D%22none%22%3E%3Cpath%20d%3D%22M3%204.5l3%203%203-3%22%20stroke%3D%22%238b90a3%22%20stroke-width%3D%221.4%22%2F%3E%3C%2Fsvg%3E")] bg-[right_14px_center] bg-no-repeat pr-10';

export const SUBMIT =
  'w-fit rounded-pill bg-brand-blue px-6 py-3 text-[14.5px] font-medium text-white transition-colors hover:bg-[#0050d6] disabled:cursor-wait disabled:opacity-70';

/**
 * Power Automate flow that receives support requests (HTTP "When a request is received" trigger).
 * The URL carries the flow's signature, so it lives in VITE_SUPPORT_TICKET_URL (.env.local locally,
 * the hosting provider's environment variables in production) rather than in git.
 */
const TICKET_URL = import.meta.env.VITE_SUPPORT_TICKET_URL;
const MAX_ATTACHMENT = 5 * 1024 * 1024; // 5 MB, sent base64-encoded inside the JSON body
const ACCEPT = '.png,.jpg,.jpeg,.gif,.webp,.pdf,.txt,.log,.csv,.doc,.docx';

const toBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(',')[1] ?? '');
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });

const formatSize = (bytes) =>
  bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

/**
 * Sends a ticket to the flow as JSON:
 * { source, form, page, submittedAt, name, email, company, subject, issueType, description,
 *   attachment: { name, contentType, size, contentBase64 } | null }
 * Resolves with the fields shown on the confirmation, plus a ticket reference if the flow returns
 * one as JSON ({ reference | ticketId | id }).
 */
async function sendTicket(form, { variant, file }) {
  if (!TICKET_URL) throw new Error('VITE_SUPPORT_TICKET_URL is not set');
  const data = new FormData(form);
  const text = (name) => String(data.get(name) ?? '').trim();
  const body = {
    source: 'acumeet-website',
    form: variant === 'panel' ? 'contact-support' : 'raise-a-ticket',
    page: window.location.pathname,
    submittedAt: new Date().toISOString(),
    name: text('name'),
    email: text('email'),
    company: text('company'),
    subject: text('subject'),
    issueType: text('issue'),
    description: text('description'),
    attachment: file
      ? {
          name: file.name,
          contentType: file.type || 'application/octet-stream',
          size: file.size,
          contentBase64: await toBase64(file),
        }
      : null,
  };
  const res = await fetch(TICKET_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Support request failed (${res.status})`);
  const reply = await res.json().catch(() => null);
  const ref = reply && (reply.reference ?? reply.ticketId ?? reply.id);
  return {
    name: body.name,
    email: body.email,
    subject: body.subject,
    issueType: body.issueType,
    attachment: file?.name ?? null,
    reference: ref ? String(ref) : null,
  };
}

export function Field({ label, hint, children, className }) {
  const id = useId();
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="text-[13px] font-medium text-ink-900">
        {label}
        {hint && <span className="ml-1.5 font-normal text-ink-500">{hint}</span>}
      </label>
      {children(id)}
    </div>
  );
}

/**
 * Site icon tile: white, 28% tone border, soft shadow, duotone icon (as on the Support and Company cards).
 * `line` / `iconTone` override the icon's line and tone layers (default: ink line, `tone` accent).
 */
export function IconTile({
  name,
  tone = '#0060ff',
  line,
  iconTone,
  size = 44,
  icon = 22,
  radius = 12,
  className,
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex shrink-0 items-center justify-center border bg-surface-white shadow-[0_4.8px_6.4px_rgb(11_11_18/0.03),0_1px_1px_rgb(11_11_18/0.02)]',
        className,
      )}
      style={{ width: size, height: size, borderRadius: radius, borderColor: `${tone}47` }}
    >
      <DuoIcon name={name} tone={iconTone ?? tone} line={line} size={icon} />
    </span>
  );
}

/**
 * Attachment drop zone: click to browse or drag a file in. Shows the chosen file (name, size)
 * with a remove button; files over 5 MB are refused with a message.
 */
function Attachment({ file, onFile, onReject }) {
  const id = useId();
  const input = useRef(null);
  const [over, setOver] = useState(false);
  const pick = (f) => {
    if (!f) return;
    if (f.size > MAX_ATTACHMENT)
      onReject(`“${f.name}” is larger than 5 MB. Please attach a smaller file.`);
    else onFile(f);
  };
  return (
    <div className="flex flex-col gap-2">
      <p id={`${id}-label`} className="text-[13px] font-medium text-ink-900">
        Attachment <span className="font-normal text-ink-500">(optional)</span>
      </p>
      {file ? (
        <div className="flex items-center gap-3 rounded-[12px] border border-border-muted bg-surface-white px-3.5 py-3">
          <IconTile name="file-text" size={40} icon={20} radius={10} />
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-[13.5px] font-medium text-ink-900">{file.name}</span>
            <span className="text-[12px] text-ink-500">{formatSize(file.size)}</span>
          </span>
          <button
            type="button"
            onClick={() => {
              onFile(null);
              if (input.current) input.current.value = '';
            }}
            className="rounded-[8px] px-2.5 py-1.5 text-[13px] font-medium text-ink-700 hover:bg-[#f2f2f5] hover:text-ink-900"
          >
            Remove<span className="sr-only"> {file.name}</span>
          </button>
        </div>
      ) : (
        <label
          htmlFor={id}
          onDragOver={(e) => {
            e.preventDefault();
            setOver(true);
          }}
          onDragLeave={() => setOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setOver(false);
            pick(e.dataTransfer.files?.[0]);
          }}
          className={cn(
            'flex cursor-pointer flex-col items-center gap-2.5 rounded-[12px] border-[1.5px] border-dashed px-4 py-6 text-center transition-colors focus-within:border-brand-blue',
            over
              ? 'border-brand-blue bg-[#eef4ff]'
              : 'border-[#cfd2dc] bg-surface-white hover:border-brand-blue hover:bg-[#f7f9ff]',
          )}
        >
          <IconTile name="upload-simple" />
          <span className="text-[14px] text-ink-900">
            <span className="font-medium text-brand-blue">Choose a file</span> or drag it here
          </span>
          <span className="text-[12px] text-ink-500">
            Screenshots, PDFs, documents or logs, up to 5 MB
          </span>
          <input
            ref={input}
            id={id}
            type="file"
            name="attachment"
            accept={ACCEPT}
            aria-labelledby={`${id}-label`}
            className="sr-only"
            onChange={(e) => pick(e.target.files?.[0])}
          />
        </label>
      )}
    </div>
  );
}

/* Ticket fields shared by the "panel" (15.01) and "full" (15.13) forms. */
function TicketFields({ two, file, onFile, onReject }) {
  return (
    <>
      <div className={cn('grid gap-4', two && 'sm:grid-cols-2')}>
        <Field label="Full name">
          {(id) => (
            <input
              id={id}
              name="name"
              required
              autoComplete="name"
              placeholder="Your full name"
              className={INPUT}
            />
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
        <Field label="Company" hint="(optional)">
          {(id) => (
            <input
              id={id}
              name="company"
              autoComplete="organization"
              placeholder="Company name"
              className={INPUT}
            />
          )}
        </Field>
        <Field label="Issue type">
          {(id) => (
            <select
              id={id}
              name="issue"
              required
              defaultValue=""
              className={cn(INPUT, SELECT_ARROW)}
            >
              <option value="" disabled>
                Select an issue type
              </option>
              {ISSUE_TYPES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          )}
        </Field>
      </div>
      <Field label="Subject">
        {(id) => (
          <input
            id={id}
            name="subject"
            required
            placeholder="A short summary of the issue"
            className={INPUT}
          />
        )}
      </Field>
      <Field label="Description">
        {(id) => (
          <textarea
            id={id}
            name="description"
            required
            rows={5}
            placeholder="What were you trying to do, what happened instead, and did you see an error message?"
            className={cn(INPUT, 'resize-y')}
          />
        )}
      </Field>
      <Attachment file={file} onFile={onFile} onReject={onReject} />
    </>
  );
}

const NEXT_STEPS = [
  'We confirm your request by email.',
  'A support specialist reviews the details and replies, asking for anything else they need.',
  'Reply to that email at any time to add information or files.',
];

/**
 * Confirmation shown in place of the form once the flow accepts a request: icon tile, heading,
 * who we will reply to, a summary of what was sent, what happens next, and two follow-up actions.
 * Focus moves here so screen readers announce it.
 */
function Sent({ summary, onReset }) {
  const ref = useRef(null);
  useEffect(() => ref.current?.focus(), []);
  const first = summary.name.split(/\s+/)[0];
  const rows = [
    summary.reference && ['Reference', summary.reference],
    ['Subject', summary.subject],
    ['Issue type', summary.issueType],
    ['Attachment', summary.attachment ?? 'None'],
  ].filter(Boolean);
  return (
    <div ref={ref} tabIndex={-1} role="status" className="flex flex-col gap-7 outline-none">
      <div className="flex flex-col items-start gap-5">
        {/* seal-check draws the seal as its line layer: a green seal with a white tick. */}
        <IconTile
          name="seal-check"
          tone="#0e8a5f"
          line="#0e8a5f"
          iconTone="#ffffff"
          size={52}
          icon={28}
          radius={14}
        />
        <div className="flex flex-col gap-2">
          <h3 className="text-[26px] font-medium tracking-[-0.6px] text-ink-900">
            Request received
          </h3>
          <p className="max-w-[520px] text-[15px] leading-[1.6] text-ink-700">
            Thank you{first ? `, ${first}` : ''}. Our support team will review your request and
            reply to <span className="font-medium text-ink-900">{summary.email}</span>.
          </p>
        </div>
      </div>

      <dl className="divide-y divide-border-muted rounded-[14px] border border-border-muted bg-surface-white">
        {rows.map(([k, v]) => (
          <div key={k} className="flex flex-col gap-0.5 px-4 py-3 sm:flex-row sm:gap-6">
            <dt className="w-28 shrink-0 text-[13px] text-ink-500">{k}</dt>
            <dd className="min-w-0 break-words text-[13.5px] font-medium text-ink-900">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-col gap-3">
        <p className="text-[14px] font-medium text-ink-900">What happens next</p>
        <ol className="flex flex-col gap-2.5">
          {NEXT_STEPS.map((s, i) => (
            <li key={s} className="flex gap-3 text-[14px] leading-[1.5] text-ink-700">
              <span className="w-5 shrink-0 pt-px font-mono text-[12px] font-medium text-brand-blue">
                {String(i + 1).padStart(2, '0')}
              </span>
              {s}
            </li>
          ))}
        </ol>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button
          type="button"
          onClick={onReset}
          className="rounded-pill border border-border-default bg-surface-white px-5 py-2.5 text-[14px] font-medium text-ink-900 transition-colors hover:bg-surface-subtle"
        >
          Submit another request
        </button>
        <Link
          to={TICKET_STATUS_HASH}
          className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-ink-800"
        >
          Check ticket status
          <span
            aria-hidden="true"
            className="text-brand-magenta transition-transform group-hover:translate-x-0.5"
          >
            →
          </span>
        </Link>
      </div>
    </div>
  );
}

/**
 * Support request forms (Figma "03 · Contact support and ticket form" 15.01, "04 · form" 15.13).
 *  variant 'panel' — guidance copy (aside: { title, lead }) beside a grey card form.
 *  variant 'full'  — 40px head + a white card with the same fields.
 * Both post to the support Power Automate flow (sendTicket). Once it accepts the request the card
 * shows the confirmation (Sent) instead of the form; failures show an error above the button.
 * Issue type is a select so the list can grow; attachments use a drop zone (click or drag, 5 MB).
 * Ticket lookups live in the "Check ticket status" modal (TicketStatusModal).
 */
export default function SupportForm({ variant = 'full', id, title, lead, aside }) {
  const [state, setState] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');
  const [file, setFile] = useState(null);
  const [summary, setSummary] = useState(null);
  const sending = state === 'sending';
  const panel = variant === 'panel';

  const onFile = (f) => {
    setFile(f);
    if (state === 'error') setState('idle');
  };
  const onReject = (message) => {
    setError(message);
    setState('error');
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setState('sending');
    try {
      setSummary(await sendTicket(form, { variant, file }));
      setFile(null);
      setState('sent');
    } catch (err) {
      if (import.meta.env.DEV) console.error(err);
      setError('We could not send your request. Please check your connection and try again.');
      setState('error');
    }
  };

  const card = cn(
    'flex flex-col gap-5 rounded-[24px] border border-border-muted',
    panel ? 'bg-[#f7f7f8] p-6 sm:p-9' : 'w-full max-w-[760px] bg-surface-white p-6 sm:p-10',
  );

  const body =
    state === 'sent' && summary ? (
      <div className={card}>
        <Sent
          summary={summary}
          onReset={() => {
            setSummary(null);
            setState('idle');
          }}
        />
      </div>
    ) : (
      <form onSubmit={onSubmit} className={card}>
        {panel && (
          <div className="flex flex-col gap-2">
            <h3 className="text-[26px] font-medium tracking-[-0.6px] text-ink-900">{title}</h3>
            <p className="text-[14px] text-ink-700">{lead}</p>
          </div>
        )}
        <TicketFields two={panel} file={file} onFile={onFile} onReject={onReject} />
        <button type="submit" disabled={sending} className={SUBMIT}>
          {sending ? 'Submitting…' : 'Submit request'}
        </button>
        {state === 'error' && (
          <p
            role="alert"
            className="rounded-[10px] bg-[#fdecec] px-4 py-3 text-[13px] text-[#a1181d]"
          >
            {error}
          </p>
        )}
      </form>
    );

  if (panel) {
    return (
      <section id={id} className="scroll-mt-20 bg-surface-white py-16 lg:py-[112px]">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_700px] lg:gap-16">
          <div className="flex flex-col items-start gap-4">
            <h2 className="text-[34px] leading-[1.1] font-medium tracking-[-1px] text-ink-900 sm:text-[44px]">
              {aside.title}
            </h2>
            <p className="max-w-[420px] text-[16px] leading-[1.6] text-ink-700">{aside.lead}</p>
          </div>
          {body}
        </Container>
      </section>
    );
  }

  return (
    <section id={id} className="scroll-mt-20 bg-surface-white py-16 lg:py-[88px]">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-col gap-3">
          <h2 className="text-[34px] font-medium tracking-[-1px] text-ink-900 sm:text-[40px]">
            {title}
          </h2>
          <p className="text-[16px] text-ink-700">{lead}</p>
        </div>
        {body}
      </Container>
    </section>
  );
}
