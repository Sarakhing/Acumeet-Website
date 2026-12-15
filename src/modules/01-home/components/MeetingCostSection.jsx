import { useId } from 'react';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import { DEMO_CARD, GOVERNANCE, LEAKAGE, TOOL_URL } from './assessment/content';
import { Findings, HalfDial, LeakageGrid, RangeCounter, TONES } from './assessment/instruments';

const NEW_TAB = <span className="sr-only"> (opens in a new tab)</span>;
const CARD = 'flex flex-col rounded-[24px] border border-black/[0.05] bg-surface-white p-6 sm:p-9';
const t = TONES.light;

function CardHead({ title, subtitle }) {
  return (
    <div>
      <h3 className="text-[22px] leading-7 font-medium tracking-[-0.4px] text-ink-900">{title}</h3>
      <p className="mt-1 text-[14px] leading-5 text-ink-600">{subtitle}</p>
    </div>
  );
}

/** Figma card "Book a demo": soft magenta fill, faint rings rising from the right. */
function DemoCard() {
  return (
    <div className="relative overflow-hidden rounded-[24px] border border-[#f1dbe8] bg-[#fdf1f7] p-6 sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-12 lg:py-11">
      <svg
        aria-hidden="true"
        viewBox="0 0 640 300"
        preserveAspectRatio="xMaxYMid slice"
        className="pointer-events-none absolute inset-y-0 right-0 h-full w-full max-w-[640px]"
      >
        {Array.from({ length: 12 }, (_, i) => (
          <circle
            key={i}
            cx="600"
            cy="300"
            r={110 + i * 26}
            fill="none"
            stroke="#9e0059"
            strokeWidth="0.75"
            strokeOpacity={0.2 - i * 0.014}
          />
        ))}
      </svg>
      <div className="relative max-w-[640px]">
        <p className="text-[24px] leading-[1.25] font-medium tracking-[-0.5px] text-balance text-ink-900 sm:text-[28px] sm:tracking-[-0.6px]">
          {DEMO_CARD.title}
        </p>
        <p className="mt-3 text-[16px] leading-6 text-ink-600">{DEMO_CARD.body}</p>
      </div>
      <Button to={DEMO_CARD.cta.to} intent="dark" className="relative mt-7 shrink-0 lg:mt-0">
        {DEMO_CARD.cta.label}
      </Button>
    </div>
  );
}

/**
 * Home "Meeting cost and risk": a warm panel on the page grey, holding two white instrument
 * cards that link to the assessment tool, and a demo card. Productivity leakage: the yearly range
 * counting up over a 100-square grid that fills by cause. Governance and compliance: a half dial
 * whose needle swings to the score, with the top gaps listed as findings.
 * The readings replay each time the section scrolls into view.
 */
export default function MeetingCostSection() {
  const headingId = `${useId()}-cost-heading`;
  return (
    <section aria-labelledby={headingId} className="bg-surface-subtle py-16 sm:py-20 lg:py-28">
      <Container>
        <div className="rounded-[24px] bg-surface-tint px-4 py-12 sm:rounded-[32px] sm:px-8 sm:py-16 lg:px-12 lg:py-20">
          <div className="mx-auto max-w-[760px] text-center">
            <h2
              id={headingId}
              className="text-[32px] leading-[1.1] font-medium tracking-[-0.8px] text-balance text-ink-900 sm:text-[40px] sm:tracking-[-1px] lg:text-[48px] lg:tracking-[-1.2px]"
            >
              Reveal the hidden cost and risk of your meetings
            </h2>
            <p className="mx-auto mt-5 max-w-[620px] text-body text-ink-600 sm:text-body-lead">
              See how much productivity your organisation loses in meetings, where your governance
              gaps are, and what you can recover with better meeting habits.
            </p>
          </div>

          <div className="mt-10 grid gap-4 lg:mt-14 lg:grid-cols-2 lg:gap-5">
            {/* Productivity leakage */}
            <article className={CARD}>
              <CardHead title={LEAKAGE.title} subtitle={LEAKAGE.subtitle} />
              <p className="mt-8 text-[13px] leading-5 text-ink-600">Estimated annual leakage</p>
              <div className="mt-2">
                <RangeCounter range={LEAKAGE.range} tone="light" />
              </div>
              <div className="mt-8">
                <LeakageGrid items={LEAKAGE.breakdown} tone="light" />
              </div>
              <ul className="mt-7 border-t border-black/[0.08]">
                {LEAKAGE.breakdown.map((it) => (
                  <li
                    key={it.label}
                    className="flex items-center justify-between gap-3 border-b border-black/[0.08] py-3 text-[15px] leading-5"
                  >
                    <span className="flex items-center gap-3 text-ink-900">
                      <span
                        aria-hidden="true"
                        className="size-2.5 shrink-0 rounded-[3px]"
                        style={{ background: t.fills[it.color] }}
                      />
                      {it.label}
                    </span>
                    <span className="text-[13px] text-ink-600 tabular-nums">{it.pct}%</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[12px] leading-4 text-ink-400">
                Each square is 1% of the estimated leakage.
              </p>
              <div className="mt-auto pt-8">
                <Button href={TOOL_URL} target="_blank" rel="noopener noreferrer">
                  {LEAKAGE.cta}
                  {NEW_TAB}
                </Button>
              </div>
            </article>

            {/* Governance and compliance */}
            <article className={CARD}>
              <CardHead title={GOVERNANCE.title} subtitle={GOVERNANCE.subtitle} />
              <div className="mt-8">
                <HalfDial score={GOVERNANCE.score} tone="light" />
              </div>
              <p className="mt-8 mb-1 text-[13px] leading-5 text-ink-600">Top gaps found</p>
              <Findings gaps={GOVERNANCE.gaps} tone="light" />
              <div className="mt-auto pt-8">
                <Button href={TOOL_URL} target="_blank" rel="noopener noreferrer" intent="dark">
                  {GOVERNANCE.cta}
                  {NEW_TAB}
                </Button>
              </div>
            </article>
          </div>

          <div className="mt-4 lg:mt-5">
            <DemoCard />
          </div>
        </div>
      </Container>
    </section>
  );
}
