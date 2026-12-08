import { Link } from 'react-router';
import Container from '@/components/ui/Container';
import Pattern from '@/components/patterns/Pattern';
import SectionHeading from '@/components/blocks/SectionHeading';
import { IconTile } from '@/modules/15-support/components/SupportForm';
import { cn } from '@/utils/cn';
import { Check } from './icons';

/* Header tint, pattern and icon tone per tier, from the Index tile palette. */
const TONES = {
  grey: { bg: '#f6f6f8', pattern: { type: 'hairlines', size: 'mini' }, tone: '#4f5566' },
  blue: { bg: '#eef4ff', pattern: { type: 'dots', size: 'mini' }, tone: '#0060ff' },
  purple: { bg: '#f4f1fa', pattern: { type: 'rings', size: 'mini' }, tone: '#6b3fd4' },
  magenta: { bg: '#fbf0f5', pattern: { type: 'dots', size: 'mini' }, tone: '#c2185b' },
};

/**
 * Pricing 16.01 "Support plans" (replaces the old Support 15.16 page; anchor #support-plans):
 * four tier cards, each with a tinted pattern header and duotone icon tile, the tier, the plans it
 * comes with, and what's included. An optional footnote link sits underneath.
 * tiers: [{ name, plans, icon, tone: grey | blue | purple | magenta, summary, items: string[], featured? }]
 */
export default function SupportPlans({ id, title, accent, lead, tiers = [], note }) {
  return (
    <section id={id} className="scroll-mt-nav bg-surface-white py-16 lg:py-28">
      <Container width="wide" className="flex flex-col gap-10 lg:gap-12">
        <SectionHeading title={title} accent={accent} lead={lead} titleSize={44} flush />
        <ul className="grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {tiers.map((t) => {
            const c = TONES[t.tone] ?? TONES.blue;
            return (
              <li
                key={t.name}
                className={cn(
                  'flex min-w-0 flex-col gap-4 rounded-[24px] bg-surface-white p-[22px] pb-7',
                  t.featured ? 'border-2 border-brand-blue' : 'border border-border-muted',
                )}
              >
                <span
                  className="relative flex h-[112px] items-end overflow-hidden rounded-[16px] p-4"
                  style={{ backgroundColor: c.bg }}
                >
                  <Pattern {...c.pattern} />
                  <IconTile name={t.icon} tone={c.tone} className="relative" />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="text-[20px] font-medium leading-[1.3] text-ink-900">{t.name}</h3>
                  <p className="text-[13px] text-ink-500">{t.plans}</p>
                </div>
                <p className="text-[15px] leading-[1.5] text-ink-700">{t.summary}</p>
                <ul className="flex flex-col gap-2.5 border-t border-border-muted pt-4">
                  {t.items.map((it) => (
                    <li
                      key={it}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.45] text-ink-800"
                    >
                      <span className="shrink-0 [&>svg]:size-[19px]">
                        <Check />
                      </span>
                      {it}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
        {note && (
          <p className="text-[15px] text-ink-700">
            {note.text}{' '}
            <Link
              to={note.to}
              className="group inline-flex items-center gap-1.5 font-medium text-ink-900"
            >
              {note.label}
              <span
                aria-hidden="true"
                className="text-brand-magenta transition-transform group-hover:translate-x-0.5"
              >
                →
              </span>
            </Link>
          </p>
        )}
      </Container>
    </section>
  );
}
