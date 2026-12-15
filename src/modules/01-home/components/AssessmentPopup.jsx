import { useEffect, useRef, useState } from 'react';
import Button from '@/components/ui/Button';
import { cn } from '@/utils/cn';
import { GOVERNANCE, LEAKAGE, LEVEL_TONES, TOOL_URL } from './assessment/content';
import { ScoreGauge, useReveal } from './assessment/visuals';

/**
 * Promotional pop-up shown on every homepage visit or refresh, inviting the visitor to the
 * assessment tool. Two versions, productivity leakage and governance and compliance, take turns:
 * each load shows the one not shown last time (the first visit picks one at random).
 * Layout: a dark brand panel with one figure on the left, the message and one action on the right
 * (stacked on phones). A native <dialog> opened with showModal(), so focus is trapped and Escape,
 * the close button, "Not now" or a click on the backdrop closes it. It waits a moment after the
 * page loads so the hero is seen first.
 */
const STORAGE_KEY = 'acumeet-assessment-popup';
const DELAY_MS = 1500;
const EASE = 'cubic-bezier(0.2, 0.7, 0.2, 1)';

const SEGMENT = {
  'bg-brand-magenta': '#c2187a',
  'bg-brand-amber': '#ffba00',
  'bg-brand-blue': '#3d8bff',
  'bg-signal-green': '#2fb57a',
};

/** Leakage range over one segmented bar of where the time goes. */
function LeakagePanel() {
  const [ref, on, reduced] = useReveal(true);
  const [low, high] = LEAKAGE.range;
  return (
    <div ref={ref}>
      <p className="text-[13px] leading-5 text-ink-on-dark-muted">
        Estimated annual meeting leakage
      </p>
      <p className="mt-3 text-[34px] leading-[1.05] font-medium tracking-[-1px] text-white tabular-nums sm:text-[40px]">
        ₦{low}M<span className="block text-ink-on-dark-muted">to ₦{high}M</span>
      </p>
      <div className="mt-7 flex h-2 gap-1 overflow-hidden rounded-pill" aria-hidden="true">
        {LEAKAGE.breakdown.map((it, i) => (
          <span
            key={it.label}
            className="h-full rounded-pill"
            style={{
              width: on ? `${it.pct}%` : '0%',
              background: SEGMENT[it.color],
              transition: reduced ? 'none' : `width 0.9s ${EASE} ${0.2 + i * 0.12}s`,
            }}
          />
        ))}
      </div>
      <ul className="mt-6 border-t border-white/10">
        {LEAKAGE.breakdown.map((it) => (
          <li
            key={it.label}
            className="flex items-center justify-between gap-3 border-b border-white/10 py-2.5"
          >
            <span className="flex items-center gap-2 text-[13px] leading-5 text-ink-on-dark-soft">
              <span
                aria-hidden="true"
                className="size-1.5 shrink-0 rounded-full"
                style={{ background: SEGMENT[it.color] }}
              />
              {it.label}
            </span>
            <span className="text-[12px] leading-4 text-ink-on-dark-muted tabular-nums">
              {it.pct}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Maturity score with the top gaps listed underneath. */
function GovernancePanel() {
  return (
    <div>
      <p className="text-[13px] leading-5 text-ink-on-dark-muted">Governance maturity score</p>
      <div className="mt-5">
        <ScoreGauge score={GOVERNANCE.score} play size={120} dark />
      </div>
      <ul className="mt-7 border-t border-white/10">
        {GOVERNANCE.gaps.map((g) => (
          <li
            key={g.label}
            className="flex items-center justify-between gap-3 border-b border-white/10 py-2.5"
          >
            <span className="text-[13px] leading-5 text-ink-on-dark-soft">{g.label}</span>
            <span className="flex items-center gap-1.5 text-[12px] leading-4 text-ink-on-dark-muted">
              <span
                aria-hidden="true"
                className={cn('size-1.5 rounded-full', LEVEL_TONES[g.level].dot)}
              />
              {g.level}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const VARIANTS = {
  leakage: {
    title: 'What are unproductive meetings costing your organisation?',
    body: 'Estimate the time, money and focus lost to meetings that don’t move work forward, and see where to recover it first.',
    cta: LEAKAGE.cta,
    Panel: LeakagePanel,
  },
  governance: {
    title: 'Can you prove what was decided, and who owns it?',
    body: 'Score your meeting governance and see where decisions, actions and sensitive information slip through the gaps.',
    cta: GOVERNANCE.cta,
    Panel: GovernancePanel,
  },
};

/** Picks the version not shown last time and remembers it. */
function nextVariant() {
  const keys = Object.keys(VARIANTS);
  let last = null;
  try {
    last = localStorage.getItem(STORAGE_KEY);
  } catch {
    // Storage blocked: fall back to a random pick.
  }
  const next = keys.includes(last)
    ? keys[(keys.indexOf(last) + 1) % keys.length]
    : keys[Math.floor(Math.random() * keys.length)];
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Ignore: it still shows.
  }
  return next;
}

export default function AssessmentPopup() {
  const dialog = useRef(null);
  const [variant, setVariant] = useState(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setVariant(nextVariant()), DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const d = dialog.current;
    if (variant && d && !d.open) {
      d.showModal();
      d.querySelector('h2')?.focus(); // start on the heading, not the close button
    }
  }, [variant]);

  if (!variant) return null;
  const { title, body, cta, Panel } = VARIANTS[variant];
  const close = () => dialog.current?.close();

  return (
    <dialog
      ref={dialog}
      aria-labelledby="assessment-popup-title"
      onClose={() => setVariant(null)}
      onClick={(e) => e.target === dialog.current && close()}
      className="m-auto w-[calc(100%-24px)] max-w-[880px] overflow-hidden rounded-[20px] border-0 bg-surface-white p-0 text-ink-900 shadow-[0_40px_80px_-20px_rgb(11_11_18/0.45)] backdrop:bg-[rgb(11_11_18/0.55)] backdrop:backdrop-blur-[3px] open:motion-safe:animate-fade-up"
    >
      <div className="relative grid max-h-[calc(100dvh-24px)] overflow-y-auto md:grid-cols-[minmax(0,380px)_minmax(0,1fr)]">
        {/* Figure panel */}
        <div className="relative overflow-hidden bg-surface-night px-7 py-8 sm:px-10 sm:py-10">
          <svg
            aria-hidden="true"
            viewBox="0 0 400 400"
            className="pointer-events-none absolute -right-40 -bottom-40 w-[420px] opacity-60"
          >
            {[60, 100, 140, 180, 220].map((r) => (
              <circle
                key={r}
                cx="200"
                cy="200"
                r={r}
                fill="none"
                stroke="#9e0059"
                strokeOpacity="0.35"
              />
            ))}
          </svg>
          <div className="relative">
            <Panel />
          </div>
        </div>

        {/* Message */}
        <div className="flex flex-col justify-center px-7 py-8 sm:px-10 sm:py-12">
          <h2
            id="assessment-popup-title"
            tabIndex={-1}
            className="max-w-[400px] text-[26px] leading-[1.15] font-medium tracking-[-0.7px] text-balance text-ink-900 outline-none sm:text-[32px] sm:tracking-[-0.9px]"
          >
            {title}
          </h2>
          <p className="mt-4 max-w-[400px] text-[16px] leading-[1.6] text-ink-600">{body}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button href={TOOL_URL} target="_blank" rel="noopener noreferrer" onClick={close}>
              {cta}
              <span className="sr-only"> (opens in a new tab)</span>
            </Button>
            <button
              type="button"
              onClick={close}
              className="text-[15px] font-medium text-ink-600 underline-offset-4 transition-colors hover:text-ink-900 hover:underline"
            >
              Not now
            </button>
          </div>
          <p className="mt-6 border-t border-border-subtle pt-5 text-[13px] leading-5 text-ink-400">
            Free assessment. Takes under 30 seconds.
          </p>
        </div>

        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full bg-white/90 text-ink-600 transition-colors hover:bg-[#f2f2f5] hover:text-ink-900 md:bg-transparent"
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
    </dialog>
  );
}
