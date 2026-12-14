import { useId, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router';
import Breadcrumb from '@/components/navigation/Breadcrumb';
import Container from '@/components/ui/Container';
import DotGrid from '@/components/patterns/DotGrid';
import DuoIcon from '@/modules/11-enterprise/components/DuoIcon';
import { ROUTES } from '@/constants/routes';
import { usePageDescription } from '@/hooks/usePageMeta';
import { cn } from '@/utils/cn';
import { TINTS } from '../components/HelpCenter';
import { StillStuck } from '../components/HelpAside';
import {
  COLLECTIONS,
  ROW_DATES,
  articleByTitle,
  articlePath,
  collectionPath,
  findCollection,
} from '../help-center/data';

/**
 * Help Center collection page (Figma "15.C01 · Collection", 406:65575; one per collection):
 * tinted header with search → "Articles in {collection}" list beside "Other collections" and
 * "Still stuck?". Rows with an article page link to it; the rest are listed without a link.
 */
export default function HelpCollectionPage() {
  const { collection } = useParams();
  const c = findCollection(collection);
  const [query, setQuery] = useState('');
  const searchId = useId();
  usePageDescription(c?.lead);
  if (!c) return <Navigate to={ROUTES.helpCenter} replace />;

  const dark = c.tint === 'dark';
  const t = TINTS[c.tint] ?? TINTS.blue;
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const rows = c.rows
    .map(([title, summary, minutes], i) => ({
      n: i + 1,
      title,
      summary,
      minutes,
      date: ROW_DATES[i % ROW_DATES.length],
      article: articleByTitle(title, c.slug),
    }))
    .filter((r) => words.every((w) => `${r.title} ${r.summary}`.toLowerCase().includes(w)));

  return (
    <>
      <Breadcrumb
        items={[
          { label: 'Home', to: ROUTES.home },
          { label: 'Help Center', to: ROUTES.helpCenter },
          { label: c.title },
        ]}
      />

      {/* 01 · Header */}
      <section
        className={cn('relative overflow-hidden', dark && 'bg-ink-800')}
        style={dark ? undefined : { backgroundColor: t.bg }}
      >
        <DotGrid tone={dark ? 'dark' : 'light'} fade="left" />
        <Container className="relative flex flex-col gap-5 py-14 lg:min-h-[440px] lg:justify-center lg:py-20">
          <div className="flex items-center gap-3.5">
            <DuoIcon
              name={c.icon}
              tone={t.tone}
              line={dark ? '#ffffff' : undefined}
              size={32}
              className="shrink-0"
            />
            <h1
              className={cn(
                'text-[36px] font-medium leading-[1.1] tracking-[-0.02em] lg:text-[48px]',
                dark ? 'text-white' : 'text-ink-900',
              )}
            >
              {c.title}
            </h1>
          </div>
          <p
            className={cn(
              'max-w-[640px] text-[17px] leading-[1.55] lg:text-[18px]',
              dark ? 'text-[#a9a9b8]' : 'text-ink-600',
            )}
          >
            {c.lead}
          </p>
          <p className="flex flex-wrap items-center gap-2 font-mono text-[13px] leading-[1.5]">
            <span className={dark ? 'text-white' : 'text-ink-900'}>{c.count} articles</span>
            <span aria-hidden="true" className="text-ink-500">
              ·
            </span>
            <span className={dark ? 'text-[#a9a9b8]' : 'text-ink-600'}>Updated {ROW_DATES[0]}</span>
          </p>
          <form
            role="search"
            onSubmit={(e) => e.preventDefault()}
            className="mt-2 flex w-full max-w-[600px] items-center gap-3 rounded-pill border border-[#e4e4e7] bg-white py-1.5 pl-[18px] pr-1.5 shadow-[0_1px_2px_rgb(11_11_18/0.04)] focus-within:border-brand-blue"
          >
            <label htmlFor={searchId} className="sr-only">
              Search {c.title.toLowerCase()}
            </label>
            <span aria-hidden="true" className="text-[18px] text-ink-500">
              ⌕
            </span>
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${c.title.toLowerCase()}`}
              className="min-w-0 flex-1 bg-transparent py-2 text-[15px] text-ink-900 outline-none placeholder:text-ink-500"
            />
            <button
              type="submit"
              className="shrink-0 rounded-pill bg-brand-blue px-[22px] py-[11px] text-[14px] font-medium leading-none text-white transition-colors hover:bg-brand-blue-deep"
            >
              Search
            </button>
          </form>
        </Container>
      </section>

      {/* 02 · Articles */}
      <section className="bg-surface-white py-14 lg:py-20">
        <Container className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,816px)_336px] lg:justify-between lg:gap-10">
          <div className="min-w-0">
            <h2 className="mb-6 text-[26px] font-medium leading-[1.25] tracking-[-0.01em] text-ink-900 lg:text-[30px]">
              Articles in {c.title}
            </h2>
            {rows.length ? (
              <ol className="border-b border-[#e4e4e7]">
                {rows.map((r) => (
                  <li key={r.title} className="border-t border-[#e4e4e7]">
                    <Row {...r} />
                  </li>
                ))}
              </ol>
            ) : (
              <p className="border-t border-[#e4e4e7] py-8 text-[15px] leading-[1.6] text-ink-600">
                No articles match “{query}”.{' '}
                <Link
                  to={`${ROUTES.supportPage.overview}#ticket`}
                  className="font-medium text-ink-900 underline underline-offset-2"
                >
                  Ask our support team
                </Link>
              </p>
            )}
          </div>

          <aside className="flex flex-col gap-6">
            <nav
              aria-label="Other collections"
              className="rounded-[20px] border border-[#e4e4e7] bg-[#fafafa] px-5 pb-3 pt-5"
            >
              <h2 className="mb-2 text-[15px] font-medium leading-[1.4] text-ink-900">
                Other collections
              </h2>
              <ul>
                {COLLECTIONS.filter((o) => o.slug !== c.slug).map((o) => (
                  <li key={o.slug}>
                    <Link
                      to={collectionPath(o.slug)}
                      className="group flex items-center gap-2.5 py-[9px] text-[15px] font-medium leading-[1.4] text-ink-900"
                    >
                      <DuoIcon
                        name={o.icon}
                        tone={(TINTS[o.tint] ?? TINTS.blue).tone}
                        size={17}
                        className="shrink-0"
                      />
                      <span className="group-hover:text-brand-magenta">{o.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <StillStuck />
          </aside>
        </Container>
      </section>
    </>
  );
}

/** One article row: number, title, summary and meta, linked when the article has a page. */
function Row({ n, title, summary, minutes, date, article }) {
  const body = (
    <>
      <span
        className={cn(
          'w-7 shrink-0 pt-[3px] font-mono text-[14px] font-medium leading-[1.5]',
          article ? 'text-brand-magenta' : 'text-ink-600',
        )}
      >
        {String(n).padStart(2, '0')}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span
          className={cn(
            'text-[17px] font-medium leading-[1.4] text-ink-900 lg:text-[19px]',
            article && 'transition-colors group-hover:text-brand-magenta',
          )}
        >
          {title}
        </span>
        <span className="text-[15px] leading-[1.5] text-ink-600">{summary}</span>
        <span className="mt-1 font-mono text-[12px] leading-[1.5] text-ink-500">
          {minutes} min read · Updated {date}
        </span>
      </span>
      {article && (
        <span
          aria-hidden="true"
          className="shrink-0 pt-0.5 text-[18px] text-brand-magenta transition-transform group-hover:translate-x-1"
        >
          →
        </span>
      )}
    </>
  );
  return article ? (
    <Link to={articlePath(article)} className="group flex gap-4 py-[22px] lg:gap-5">
      {body}
    </Link>
  ) : (
    <div className="flex gap-4 py-[22px] lg:gap-5">{body}</div>
  );
}
