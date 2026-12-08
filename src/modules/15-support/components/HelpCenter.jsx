import { Link } from 'react-router';
import Container from '@/components/ui/Container';
import DotGrid from '@/components/patterns/DotGrid';
import Rings from '@/components/patterns/Rings';
import WaveDrift from '@/components/patterns/WaveDrift';
import Waveform from '@/components/patterns/Waveform';
import DuoIcon from '@/modules/11-enterprise/components/DuoIcon';
import { cn } from '@/utils/cn';

/**
 * Help Center sections (Figma "15.01 · Help Center", 392:73803):
 *  HelpDirectory  "Directory · Help center" (392:73955) — collection cards in a 3-up grid.
 *  PopularArticles "Popular articles" (404:65902) — top articles for three collections.
 *
 * Collections are shared data (help-center/collections.js) plus `to`: { slug, title, body, to, icon, tint, visual, count }
 *   tint:   amber | blue | pink | green | peach | dark (header colour; dark = night card)
 *   visual: dots | rings | bars | drift (the pattern in the tinted header)
 *   count:  article count shown on the header chip
 */

/* Header tint and icon tone per collection (Figma fills). */
export const TINTS = {
  amber: { bg: '#fff7e6', tone: '#d97a00' },
  blue: { bg: '#eef4ff', tone: '#0060ff' },
  pink: { bg: '#fdf0f6', tone: '#9e0059' },
  green: { bg: '#eaf7f0', tone: '#0e8a5f' },
  peach: { bg: '#fff4ea', tone: '#d97a00' },
  dark: { bg: '#16161f', tone: '#c9c9d6' },
};

/** The pattern inside a tinted header (Figma "Visual · dots / wave / rings / drift"). */
export function Visual({ visual, dark }) {
  if (dark || visual === 'dots') return <DotGrid tone={dark ? 'dark' : 'light'} />;
  // Figma centres the rings ~77% across the header, so the field is shifted right and clipped.
  if (visual === 'rings')
    return (
      <span aria-hidden="true" className="absolute inset-y-0 left-[27%] w-full">
        <Rings size="explorer" />
      </span>
    );
  if (visual === 'drift') return <WaveDrift size="explorer" />;
  if (visual === 'bars')
    return (
      <Waveform
        bars={60}
        barWidth={2}
        gap={2.5}
        height="180%"
        color="rgb(158 0 89 / 0.12)"
        className="pointer-events-none absolute left-[36%] top-1/2 -translate-y-1/2 overflow-hidden"
      />
    );
  return null;
}

/** Tinted header with the pattern and the "N articles" chip. */
function Header({ tint, visual, count, height }) {
  const dark = tint === 'dark';
  const t = TINTS[tint] ?? TINTS.blue;
  return (
    <span
      className="relative flex w-full shrink-0 items-end overflow-hidden rounded-[14px] p-4"
      style={{ backgroundColor: t.bg, height }}
    >
      <Visual visual={visual} dark={dark} />
      {count != null && (
        <span
          className={cn(
            'relative rounded-pill px-2.5 py-1 font-mono text-[12px] font-medium leading-[1.5]',
            dark ? 'bg-[#1f1f2b] text-[#c9c9d6]' : 'bg-white/85 text-ink-600',
          )}
        >
          {count} articles
        </span>
      )}
    </span>
  );
}

function Title({ icon, tint, children, size, as: Tag = 'h3', hover }) {
  const dark = tint === 'dark';
  const t = TINTS[tint] ?? TINTS.blue;
  return (
    <span className="flex items-center gap-2.5">
      <DuoIcon
        name={icon}
        tone={t.tone}
        line={dark ? '#ffffff' : undefined}
        size={20}
        className="shrink-0"
      />
      <Tag
        className={cn(
          'font-medium leading-[1.25] transition-colors',
          dark ? 'text-white' : 'text-ink-900',
          hover && !dark && 'group-hover:text-brand-magenta',
        )}
        style={{ fontSize: size }}
      >
        {children}
      </Tag>
    </span>
  );
}

const Arrow = ({ className }) => (
  <span
    aria-hidden="true"
    className={cn('transition-transform group-hover:translate-x-0.5', className)}
  >
    →
  </span>
);

/**
 * "Directory · Help center": every collection as a card (no visible heading in the design). The
 * whole card is the link: on hover it lifts, its shadow deepens and the border and title pick up
 * the brand colour.
 */
export function HelpDirectory({
  id = 'collections',
  title = 'Help center collections',
  collections = [],
}) {
  return (
    <section
      id={id}
      aria-label={title}
      className="scroll-mt-24 bg-surface-muted py-12 lg:py-[60px]"
    >
      <Container width="wide">
        <ul className="grid grid-cols-[minmax(0,1fr)] gap-5 md:grid-cols-2 lg:grid-cols-3">
          {collections.map((c) => {
            const dark = c.tint === 'dark';
            return (
              <li key={c.slug} className="min-w-0">
                <Link
                  to={c.to}
                  className={cn(
                    'group flex h-full min-h-[320px] flex-col rounded-[22px] border px-5 pb-6 pt-5 outline-offset-4 transition duration-200 ease-out hover:-translate-y-1 hover:shadow-[0_24px_48px_-16px_rgb(11_11_18/0.22)] motion-reduce:transition-none motion-reduce:hover:translate-y-0',
                    dark
                      ? 'border-transparent bg-ink-800 hover:border-[#3a3a4a]'
                      : 'border-border-muted bg-surface-white hover:border-brand-magenta/35',
                  )}
                >
                  <Header tint={c.tint} visual={c.visual} count={c.count} height={112} />
                  <span className="mt-5">
                    <Title icon={c.icon} tint={c.tint} size={22} hover>
                      {c.title}
                    </Title>
                  </span>
                  <p
                    className={cn(
                      'mt-2 text-[15px] leading-[1.5]',
                      dark ? 'text-[#a9a9b8]' : 'text-ink-600',
                    )}
                  >
                    {c.body}
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

/**
 * "Popular articles": heading row with a "Browse all collections" link, then one card per featured
 * collection listing its top articles ({ title, minutes, to? }) and a "View all N articles" footer.
 */
export function PopularArticles({ title, lead, viewAll, groups = [] }) {
  return (
    <section className="bg-surface-white py-16 lg:py-24">
      <Container width="wide" className="flex flex-col gap-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
          <div className="flex flex-col gap-3">
            <h2 className="text-[32px] font-medium leading-[1.2] text-ink-900 lg:text-[44px]">
              {title}
            </h2>
            {lead && <p className="text-[17px] leading-[1.5] text-ink-600">{lead}</p>}
          </div>
          {viewAll && (
            <Link
              to={viewAll.to}
              className="group flex shrink-0 items-center gap-1.5 text-[15px] font-medium leading-[1.5] text-ink-900"
            >
              {viewAll.label}
              <Arrow className="text-brand-magenta" />
            </Link>
          )}
        </div>

        <ul className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-3">
          {groups.map((g) => (
            <li
              key={g.slug}
              className="flex min-w-0 flex-col rounded-[22px] border border-border-muted bg-surface-white px-4 pb-2 pt-4"
            >
              <Header tint={g.tint} visual={g.visual} count={g.count} height={72} />
              <span className="mb-2 mt-4">
                <Title icon={g.icon} tint={g.tint} size={19}>
                  {g.title}
                </Title>
              </span>
              <ul>
                {g.articles.map((a) => (
                  <li key={a.title} className="border-t border-[#e4e4e7]">
                    <Link
                      to={a.to ?? g.to}
                      className="group flex items-center gap-3 py-3.5 leading-[1.5]"
                    >
                      <span className="flex min-w-0 flex-1 flex-col gap-[3px]">
                        <span className="text-[15px] font-medium text-ink-900 group-hover:underline">
                          {a.title}
                        </span>
                        <span className="font-mono text-[12px] text-ink-600">
                          {a.minutes} min read
                        </span>
                      </span>
                      <Arrow className="text-[15px] font-medium text-ink-600" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                to={g.to}
                className="group mt-auto flex items-center gap-1.5 border-t border-[#e4e4e7] pb-2.5 pt-3.5 text-[14px] font-medium leading-[1.5] text-ink-900"
              >
                View all {g.count} articles
                <Arrow className="text-brand-magenta" />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
