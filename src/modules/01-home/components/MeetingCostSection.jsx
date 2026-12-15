import { useId } from 'react';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import { DEMO_CARD, GOVERNANCE, LEAKAGE, TOOL_URL } from './assessment/content';
import {
  GapList,
  GovernanceIcon,
  LeakageIcon,
  LeakageRange,
  MaturityRadar,
  ScoreGauge,
  TimeBars,
} from './assessment/visuals';

const CARD = 'rounded-[24px] border border-border-default bg-surface-white';
const PANEL = 'rounded-[16px] border border-border-subtle bg-[#fafafa]';
const RINGS = Array.from({ length: 9 }, (_, i) => 60 + i * 30); // demo card pattern
const NEW_TAB = <span className="sr-only"> (opens in a new tab)</span>;

function CardHead({ icon, title, subtitle, tag }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="flex items-center gap-3.5">
        {icon}
        <div>
          <h3 className="text-[20px] leading-7 font-medium tracking-[-0.3px] text-ink-900">{title}</h3>
          <p className="text-[14px] leading-5 text-ink-600">{subtitle}</p>
        </div>
      </div>
      {tag}
    </div>
  );
}

/**
 * Home "Meeting cost and risk" (Direction A), replacing the meeting risk assessment section:
 * a productivity leakage sample report and a governance maturity score, each linking to the
 * assessment tool, plus a demo card. The figures animate in as the section scrolls into view.
 */
export default function MeetingCostSection() {
  const headingId = `${useId()}-cost-heading`;
  return (
    <section aria-labelledby={headingId} className="bg-[#fafafa] py-20 sm:py-24 lg:py-[112px]">
      <Container>
        <div className="mx-auto max-w-[760px] text-center">
          <h2
            id={headingId}
            className="text-[32px] leading-[1.1] font-medium tracking-[-0.8px] text-balance text-ink-900 sm:text-[40px] lg:text-wrap sm:tracking-[-1px] lg:text-[48px] lg:tracking-[-1.2px]"
          >
            Reveal the hidden cost and risk of your meetings
          </h2>
          <p className="mx-auto mt-4 max-w-[620px] text-body text-ink-600 sm:text-body-lead">
            See how much productivity your organisation loses in meetings, where your governance
            gaps are, and what you can recover with better meeting habits.
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:mt-14 lg:grid-cols-[minmax(0,680fr)_minmax(0,504fr)]">
          {/* Productivity leakage */}
          <article className={`${CARD} flex flex-col p-5 sm:p-7`}>
            <CardHead
              icon={<LeakageIcon />}
              title={LEAKAGE.title}
              subtitle={LEAKAGE.subtitle}
            />
            <div className={`${PANEL} mt-7 p-4 sm:p-6`}>
              <p className="text-[14px] leading-5 text-ink-600">Estimated annual leakage</p>
              <LeakageRange range={LEAKAGE.range} className="mt-2" />
              <p className="mt-2 text-[14px] leading-5 text-ink-600">{LEAKAGE.caption}</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-[minmax(0,300fr)_minmax(0,256fr)]">
                <div className="rounded-[14px] border border-border-default bg-surface-white p-4">
                  <h4 className="text-[13px] leading-5 font-medium text-ink-900">Meeting maturity</h4>
                  <div className="mt-2 px-6 py-3">
                    <MaturityRadar axes={LEAKAGE.maturity} />
                  </div>
                </div>
                <div className="rounded-[14px] border border-border-default bg-surface-white p-4 sm:p-5">
                  <h4 className="mb-5 text-[13px] leading-5 font-medium text-ink-900">Where the time goes</h4>
                  <TimeBars items={LEAKAGE.breakdown} />
                </div>
              </div>
            </div>
            <div className="mt-auto flex flex-col gap-4 pt-7 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[320px] text-[15px] leading-6 text-ink-600">{LEAKAGE.footnote}</p>
              <Button href={TOOL_URL} target="_blank" rel="noopener noreferrer" className="self-start sm:self-auto">
                {LEAKAGE.cta}
                {NEW_TAB}
              </Button>
            </div>
          </article>

          <div className="flex flex-col gap-4">
            {/* Governance and compliance */}
            <article className={`${CARD} p-5 sm:p-7`}>
              <CardHead icon={<GovernanceIcon />} title={GOVERNANCE.title} subtitle={GOVERNANCE.subtitle} />
              <div className={`${PANEL} mt-6 flex flex-col items-center gap-5 p-4 sm:flex-row sm:items-center sm:p-5`}>
                <ScoreGauge score={GOVERNANCE.score} />
                <div className="w-full min-w-0 flex-1">
                  <p className="mb-2.5 text-[13px] leading-5 font-medium text-ink-600">Top gaps found</p>
                  <GapList gaps={GOVERNANCE.gaps} />
                </div>
              </div>
              <Button href={TOOL_URL} target="_blank" rel="noopener noreferrer" intent="secondary" className="mt-5">
                {GOVERNANCE.cta}
                {NEW_TAB}
              </Button>
            </article>

            {/* Demo card */}
            <article className="relative flex-1 overflow-hidden rounded-[24px] border border-[#f6d9e8] bg-tint-magenta p-6 sm:p-7">
              <svg
                aria-hidden="true"
                viewBox="0 0 600 600"
                className="motion-breathe pointer-events-none absolute top-1/2 -right-[300px] w-[600px] -translate-y-1/2"
                style={{ '--motion-origin': '50% 50%' }}
              >
                {RINGS.map((r) => (
                  <circle key={r} cx="300" cy="300" r={r} fill="none" stroke="#9e0059" strokeOpacity={0.05 + (300 - r) / 3000} />
                ))}
              </svg>
              <div className="relative">
                <h3 className="max-w-[380px] text-[26px] leading-[1.2] font-medium tracking-[-0.5px] text-ink-900 sm:text-[28px]">
                  {DEMO_CARD.title}
                </h3>
                <p className="mt-3 max-w-[380px] text-[15px] leading-6 text-ink-600">{DEMO_CARD.body}</p>
                <Button to={DEMO_CARD.cta.to} intent="dark" size="md" className="mt-6 px-[22px] py-[11px]">
                  {DEMO_CARD.cta.label}
                </Button>
              </div>
            </article>
          </div>
        </div>
      </Container>
    </section>
  );
}
