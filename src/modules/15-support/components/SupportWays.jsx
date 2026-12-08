import { Link } from 'react-router';
import Container from '@/components/ui/Container';
import Pattern from '@/components/patterns/Pattern';
import SectionHeading from '@/components/blocks/SectionHeading';
import DuoIcon from '@/modules/11-enterprise/components/DuoIcon';

/* Header tint, pattern and icon tone per card, from the Index tile palette (ResourceIndex). */
const TONES = {
  blue: { bg: '#eef4ff', pattern: { type: 'dots', size: 'mini' }, tone: '#0060ff' },
  green: { bg: '#f1faf5', pattern: { type: 'rings', size: 'mini' }, tone: '#0e8a5f' },
  purple: { bg: '#f4f1fa', pattern: { type: 'hairlines', size: 'mini' }, tone: '#6b3fd4' },
};

/**
 * Support 15.01 "More ways to get help": a heading over three link cards in the Index tile style.
 * Each card has a tinted 140px header with a mini pattern and a duotone icon tile, then a title, body,
 * a short "when to use it" note and a link.
 * items: [{ icon (DuoIcon name), tone: blue | green | purple, title, body, when?, link, to }]
 */
export default function SupportWays({ eyebrow, title, accent, lead, items = [] }) {
  return (
    <section className="bg-surface-muted py-16 lg:py-28">
      <Container width="wide" className="flex flex-col gap-10 lg:gap-12">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          accent={accent}
          lead={lead}
          titleSize={44}
          flush
        />
        <ul className="grid grid-cols-[minmax(0,1fr)] gap-5 md:grid-cols-3">
          {items.map(({ icon, tone = 'blue', title: t, body, when, link = 'Open', to }) => {
            const c = TONES[tone] ?? TONES.blue;
            return (
              <li key={t} className="min-w-0">
                <Link
                  to={to}
                  className="group flex h-full flex-col gap-3.5 rounded-[24px] border border-border-muted bg-surface-white p-[22px] pb-7 transition-shadow hover:shadow-mock"
                >
                  <span
                    className="relative flex h-[140px] items-end overflow-hidden rounded-[16px] p-5"
                    style={{ backgroundColor: c.bg }}
                  >
                    <Pattern {...c.pattern} />
                    <span
                      aria-hidden="true"
                      className="relative flex size-[52px] items-center justify-center rounded-[14px] border bg-surface-white shadow-[0_4.8px_6.4px_rgb(11_11_18/0.03),0_1px_1px_rgb(11_11_18/0.02)]"
                      style={{ borderColor: `${c.tone}47` }}
                    >
                      <DuoIcon name={icon} tone={c.tone} size={26} />
                    </span>
                  </span>
                  <h3 className="mt-1 text-[20px] font-medium leading-[1.3] text-ink-900 sm:text-[22px]">
                    {t}
                  </h3>
                  <p className="text-[15px] leading-[1.5] text-ink-700">{body}</p>
                  {when && <p className="text-[13.5px] leading-[1.5] text-ink-600">{when}</p>}
                  <span className="mt-auto flex items-center gap-1.5 pt-2 text-[13px] font-medium text-ink-800">
                    {link}
                    <span
                      aria-hidden="true"
                      className="text-brand-magenta transition-transform group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
