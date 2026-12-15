import { useEffect, useRef, useState } from 'react';
import Button from '@/components/ui/Button';
import { GOVERNANCE, LEAKAGE, TOOL_URL } from './assessment/content';
import {
  GapList,
  GovernanceIcon,
  LeakageIcon,
  LeakageRange,
  ScoreGauge,
  TimeBars,
} from './assessment/visuals';

/**
 * Pop-up shown on every homepage visit or refresh, inviting the visitor to the assessment tool.
 * Two versions, productivity leakage and governance and compliance, take turns: each load shows
 * the one not shown last time (the first visit picks one at random). A native <dialog> opened
 * with showModal(), so focus is trapped and Escape, the close button, "Maybe later" or a click on
 * the backdrop closes it. It waits a moment after the page loads so the hero is seen first.
 */
const STORAGE_KEY = 'acumeet-assessment-popup';
const DELAY_MS = 1500;

const VARIANTS = {
  leakage: {
    icon: <LeakageIcon />,
    tag: LEAKAGE.title,
    title: 'How much are your meetings really costing you?',
    body: 'See how much time, money and focus your organisation loses to meetings that don’t move work forward, and what you could recover.',
    cta: LEAKAGE.cta,
    visual: (
      <>
        <p className="text-[13px] leading-5 text-ink-600">Estimated annual leakage</p>
        <LeakageRange range={LEAKAGE.range} play className="mt-1.5 !text-[28px] sm:!text-[34px]" />
        <div className="mt-5">
          <TimeBars items={LEAKAGE.breakdown.slice(0, 3)} play />
        </div>
      </>
    ),
  },
  governance: {
    icon: <GovernanceIcon />,
    tag: GOVERNANCE.title,
    title: 'How exposed are your meetings?',
    body: 'Find out where decisions, actions and sensitive information slip through the gaps, and get your governance maturity score.',
    cta: GOVERNANCE.cta,
    visual: (
      <div className="flex flex-col items-center gap-5 sm:flex-row">
        <ScoreGauge score={GOVERNANCE.score} play size={116} />
        <div className="w-full min-w-0 flex-1">
          <p className="mb-2.5 text-[13px] leading-5 font-medium text-ink-600">Top gaps found</p>
          <GapList gaps={GOVERNANCE.gaps} play />
        </div>
      </div>
    ),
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
  const v = VARIANTS[variant];
  const close = () => dialog.current?.close();

  return (
    <dialog
      ref={dialog}
      aria-labelledby="assessment-popup-title"
      onClose={() => setVariant(null)}
      onClick={(e) => e.target === dialog.current && close()}
      className="m-auto w-[calc(100%-24px)] max-w-[520px] rounded-[24px] border border-border-muted bg-surface-white p-0 text-ink-900 shadow-[0_24px_60px_-12px_rgb(11_11_18/0.25)] backdrop:bg-[rgb(11_11_18/0.45)] backdrop:backdrop-blur-[2px] open:motion-safe:animate-fade-up"
    >
      <div className="flex max-h-[calc(100dvh-24px)] flex-col overflow-y-auto p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            {v.icon}
            <span className="text-[14px] leading-5 font-medium text-ink-600">{v.tag}</span>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="-mt-2 -mr-2 flex size-9 items-center justify-center rounded-full text-ink-600 transition-colors hover:bg-[#f2f2f5] hover:text-ink-900"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <h2
          id="assessment-popup-title"
          tabIndex={-1}
          className="mt-5 outline-none text-[26px] leading-[1.2] font-medium tracking-[-0.6px] text-balance sm:text-[30px]"
        >
          {v.title}
        </h2>
        <p className="mt-3 text-[15px] leading-6 text-ink-600">{v.body}</p>

        <div className="mt-6 rounded-[16px] border border-border-subtle bg-[#fafafa] p-4 sm:p-5">{v.visual}</div>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={close}
            className="rounded-pill px-4 py-2.5 text-[15px] font-medium text-ink-600 transition-colors hover:bg-[#f2f2f5] hover:text-ink-900"
          >
            Maybe later
          </button>
          <Button href={TOOL_URL} target="_blank" rel="noopener noreferrer" onClick={close}>
            {v.cta}
            <span className="sr-only"> (opens in a new tab)</span>
          </Button>
        </div>
        <p className="mt-4 text-center text-[13px] leading-5 text-ink-400 sm:text-right">
          Free, and it takes under 30 seconds.
        </p>
      </div>
    </dialog>
  );
}
