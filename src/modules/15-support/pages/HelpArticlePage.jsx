import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router';
import Breadcrumb from '@/components/navigation/Breadcrumb';
import Container from '@/components/ui/Container';
import DotGrid from '@/components/patterns/DotGrid';
import DuoIcon from '@/modules/11-enterprise/components/DuoIcon';
import { ROUTES } from '@/constants/routes';
import { usePageDescription } from '@/hooks/usePageMeta';
import { cn } from '@/utils/cn';
import { TINTS } from '../components/HelpCenter';
import { NeedMoreHelp } from '../components/HelpAside';
import {
  articleByTitle,
  articlePath,
  collectionPath,
  findArticle,
  findCollection,
  headingId,
  slugify,
} from '../help-center/data';

/** Walkthrough GIFs, named {collection}--{article}.gif. */
const GIFS = import.meta.glob('/src/assets/images/help-center/*.gif', {
  eager: true,
  query: '?url',
  import: 'default',
});
const gifFor = (a) =>
  GIFS[`/src/assets/images/help-center/${a.collection}--${slugify(a.title)}.gif`];

/** Product screenshots used by guides.js, by file name. */
const SCREENS = import.meta.glob('/src/assets/images/help-center/guides/*.jpg', {
  eager: true,
  query: '?url',
  import: 'default',
});
const screenFor = (name) => SCREENS[`/src/assets/images/help-center/guides/${name}.jpg`];

const isHeading = (b) => typeof b === 'string' && b.startsWith('## ');

/**
 * Help Center article page (Figma "15.A · Article", 448:70982; one per article): collection nav
 * on the left, the article in the middle, "On this page" and "Need more help?" on the right.
 * Below 1280px the contents list is dropped; below 1024px the collection nav moves under the
 * article.
 */
export default function HelpArticlePage() {
  const { collection, article } = useParams();
  const c = findCollection(collection);
  const a = c && findArticle(collection, article);
  const headings = a ? a.body.filter(isHeading).map((b) => b.slice(3)) : [];
  const active = useScrollSpy(headings.map(headingId));
  usePageDescription(a?.lead);
  if (!a) return <Navigate to={c ? collectionPath(c.slug) : ROUTES.helpCenter} replace />;

  const t = TINTS[c.tint] ?? TINTS.blue;

  return (
    <>
      <Breadcrumb
        items={[
          { label: 'Home', to: ROUTES.home },
          { label: 'Help Center', to: ROUTES.helpCenter },
          { label: c.title, to: collectionPath(c.slug) },
          { label: a.title },
        ]}
      />

      <Container className="grid grid-cols-[minmax(0,1fr)] gap-12 py-12 lg:grid-cols-[minmax(200px,232px)_minmax(0,680px)] lg:justify-between lg:gap-10 lg:py-16 xl:grid-cols-[minmax(180px,232px)_minmax(0,680px)_minmax(180px,232px)]">
        {/* Collection nav: left column on desktop, after the article on smaller screens. */}
        <nav aria-label={c.title} className="order-2 lg:order-none">
          <div className="lg:sticky lg:top-[92px]">
            <Link
              to={collectionPath(c.slug)}
              className="mb-3 flex items-center gap-2.5 text-[15px] font-medium leading-[1.4] text-ink-900 hover:text-brand-magenta"
            >
              <DuoIcon
                name={c.icon}
                tone={t.tone}
                line={c.tint === 'dark' ? '#ffffff' : undefined}
                size={17}
                className="shrink-0"
              />
              {c.title}
            </Link>
            <ul className="flex flex-col gap-0.5">
              {c.rows.map(([title]) => {
                const target = articleByTitle(title, c.slug);
                const current = target === a;
                const cls = 'block rounded-lg px-3 py-2 text-[13px] leading-[1.45]';
                return (
                  <li key={title}>
                    {current ? (
                      <span
                        aria-current="page"
                        className={cn(cls, 'bg-[#f9f0f5] font-medium text-brand-magenta')}
                      >
                        {title}
                      </span>
                    ) : target ? (
                      <Link
                        to={articlePath(target)}
                        className={cn(cls, 'text-ink-600 hover:bg-[#fafafa] hover:text-ink-900')}
                      >
                        {title}
                      </Link>
                    ) : (
                      <span className={cn(cls, 'text-ink-500')}>{title}</span>
                    )}
                  </li>
                );
              })}
            </ul>
            <Link
              to={collectionPath(c.slug)}
              className="mt-4 inline-flex px-3 text-[13px] font-medium leading-[1.5] text-ink-600 hover:text-ink-900"
            >
              ← All {c.title.toLowerCase()}
            </Link>
          </div>
        </nav>

        <article className="min-w-0">
          <h1 className="text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-ink-900 lg:text-[40px]">
            {a.title}
          </h1>
          <p className="mt-4 text-[17px] leading-[1.55] text-ink-600 lg:text-[19px]">{a.lead}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-b border-[#e4e4e7] pb-6 leading-[1.5]">
            <span
              aria-hidden="true"
              className="flex size-7 items-center justify-center rounded-full bg-ink-800 text-[12px] font-semibold text-white"
            >
              A
            </span>
            <span className="text-[13px] font-medium text-ink-900">Acumeet Support</span>
            <Dot />
            <span className="font-mono text-[12px] text-ink-600">Updated {a.updated}</span>
            <Dot />
            <span className="font-mono text-[12px] text-ink-600">{a.minutes} min read</span>
          </div>

          <div className="mt-2">
            {a.body.map((b, i) => (
              <Block key={i} block={b} article={a} tint={c.tint} />
            ))}
          </div>

          <Feedback key={articlePath(a)} />

          {a.related?.length > 0 && (
            <section className="mt-12">
              <h2 className="mb-3 text-[20px] font-medium leading-[1.35] text-ink-900">
                Related articles
              </h2>
              <ul className="border-b border-[#e4e4e7]">
                {a.related.map((title) => {
                  const r = articleByTitle(title, c.slug);
                  return (
                    <li key={title} className="border-t border-[#e4e4e7]">
                      {r ? (
                        <Link
                          to={articlePath(r)}
                          className="group flex items-center justify-between gap-4 py-4 text-[16px] font-medium leading-[1.45] text-ink-900"
                        >
                          <span className="group-hover:text-brand-magenta">{title}</span>
                          <span
                            aria-hidden="true"
                            className="text-brand-magenta transition-transform group-hover:translate-x-1"
                          >
                            →
                          </span>
                        </Link>
                      ) : (
                        <span className="block py-4 text-[16px] font-medium leading-[1.45] text-ink-600">
                          {title}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {/* Contents list is hidden below 1280px, so the help box sits under the article. */}
          <div className="mt-12 xl:hidden">
            <NeedMoreHelp />
          </div>
        </article>

        <aside className="hidden xl:block">
          <div className="sticky top-[92px] flex flex-col gap-8">
            {headings.length > 0 && (
              <nav aria-label="On this page">
                <h2 className="mb-3 text-[13px] font-medium leading-[1.5] text-ink-900">
                  On this page
                </h2>
                <ul>
                  {headings.map((h) => {
                    const id = headingId(h);
                    const on = active === id;
                    return (
                      <li key={id}>
                        <a
                          href={`#${id}`}
                          className={cn(
                            'block border-l-2 py-1.5 pl-3 text-[13px] leading-[1.45] transition-colors',
                            on
                              ? 'border-brand-magenta font-medium text-brand-magenta'
                              : 'border-[#e4e4e7] text-ink-600 hover:text-ink-900',
                          )}
                        >
                          {h}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            )}
            <NeedMoreHelp />
          </div>
        </aside>
      </Container>
    </>
  );
}

const Dot = () => (
  <span aria-hidden="true" className="text-[12px] text-ink-500">
    ·
  </span>
);

/** The heading whose section is in view (the last one scrolled past the nav). */
function useScrollSpy(ids) {
  const key = ids.join('|');
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const list = key ? key.split('|') : [];
    if (!list.length) return undefined;
    const onScroll = () => {
      let current = list[0];
      for (const id of list) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      }
      // At the very bottom the last section may be too short to reach the line.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4)
        current = list.at(-1);
      setActive(current);
    };
    const frame = requestAnimationFrame(onScroll); // first read once the new article has laid out
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, [key]);
  return active;
}

/** One body block (see help-center/articles.js for the forms). */
function Block({ block: b, article, tint }) {
  if (isHeading(b)) {
    const text = b.slice(3);
    return (
      <h2
        id={headingId(text)}
        className="mb-3 mt-9 scroll-mt-28 text-[22px] font-medium leading-[1.3] tracking-[-0.01em] text-ink-900 lg:text-[24px]"
      >
        {text}
      </h2>
    );
  }
  if (typeof b === 'string' && b.startsWith('### '))
    return (
      <h3 className="mb-2 mt-7 text-[18px] font-medium leading-[1.4] text-ink-900">{b.slice(4)}</h3>
    );
  if (typeof b === 'string')
    return <p className="my-4 text-[16px] leading-[1.7] text-[#26262e]">{b}</p>;
  if (b.steps)
    return (
      <ol className="my-5 flex flex-col gap-3">
        {b.steps.map((s, i) => (
          <li key={i} className="flex gap-3">
            <span className="mt-px flex size-[26px] shrink-0 items-center justify-center rounded-full bg-[#f7ebf2] font-mono text-[12px] font-medium text-brand-magenta">
              {i + 1}
            </span>
            <span className="text-[16px] leading-[1.65] text-[#26262e]">{s}</span>
          </li>
        ))}
      </ol>
    );
  if (b.note)
    return (
      <div className="my-6 flex gap-3 rounded-xl border border-[#ccdfff] bg-[#eef4ff] px-[18px] py-4">
        <span aria-hidden="true" className="text-[16px] leading-[1.5] text-brand-blue">
          ⓘ
        </span>
        <p className="text-[15px] leading-[1.6] text-[#26262e]">
          <span className="sr-only">Note: </span>
          {b.note}
        </p>
      </div>
    );
  if (b.list)
    return (
      <ul className="my-4 flex flex-col gap-2">
        {b.list.map((s, i) => (
          <li key={i} className="flex gap-3 text-[16px] leading-[1.65] text-[#26262e]">
            <span
              aria-hidden="true"
              className="mt-[11px] size-1.5 shrink-0 rounded-full bg-brand-magenta"
            />
            <span>{s}</span>
          </li>
        ))}
      </ul>
    );
  if (b.table) return <Table head={b.table.head} rows={b.table.rows} />;
  if (b.image) return <Screen src={screenFor(b.image)} alt={b.alt} />;
  if (b.media) return <Media src={gifFor(article)} url={b.media} caption={b.caption} tint={tint} />;
  if (b.code) return <Code lines={b.code} label={b.label} caption={b.caption} />;
  return null;
}

/** Window chrome: three dots and a label. */
function Chrome({ label, dark }) {
  return (
    <div
      className={cn(
        'flex items-center gap-3 border-b px-3.5 py-2.5',
        dark ? 'border-[#2a2a36]' : 'border-[#e4e4e7]',
      )}
    >
      <span aria-hidden="true" className="flex gap-1.5">
        <span className="size-2 rounded-full bg-[#ff5f57]" />
        <span className="size-2 rounded-full bg-[#febc2e]" />
        <span className="size-2 rounded-full bg-[#28c840]" />
      </span>
      {label && (
        <span
          className={cn(
            'truncate font-mono text-[11px] leading-[1.4]',
            dark ? 'text-[#8b8b99]' : 'text-ink-500',
          )}
        >
          {label}
        </span>
      )}
    </div>
  );
}

/** Walkthrough GIF in a browser window on the collection's tint. */
function Media({ src, url, caption, tint }) {
  const dark = tint === 'dark';
  const t = TINTS[tint] ?? TINTS.blue;
  if (!src) return null;
  return (
    <figure className="my-7">
      <div
        className="relative overflow-hidden rounded-2xl border border-[#e4e4e7] p-4 sm:p-7"
        style={{ backgroundColor: t.bg }}
      >
        <DotGrid tone={dark ? 'dark' : 'light'} />
        <div className="relative overflow-hidden rounded-xl border border-[#e4e4e7] bg-white shadow-[0_18px_40px_-10px_rgba(10,10,18,0.12)]">
          <Chrome label={url} />
          <img
            src={src}
            alt={caption?.replace(/^Walkthrough · /, '')}
            className="block h-auto w-full"
          />
        </div>
      </div>
      {caption && (
        <figcaption className="mt-3 font-mono text-[12px] leading-[1.5] text-ink-500">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/** Product screenshot in a light browser window, captioned with its alt text. */
function Screen({ src, alt }) {
  if (!src) return null;
  return (
    <figure className="my-6">
      <div className="overflow-hidden rounded-xl border border-[#e4e4e7] bg-white shadow-[0_12px_32px_-14px_rgba(10,10,18,0.14)]">
        <Chrome label="app.acumeet.ai" />
        <img src={src} alt={alt} loading="lazy" decoding="async" className="block h-auto w-full" />
      </div>
      {alt && (
        <figcaption className="mt-2.5 font-mono text-[12px] leading-[1.5] text-ink-500">
          {alt}
        </figcaption>
      )}
    </figure>
  );
}

/** Two-column reference table; scrolls sideways on narrow screens. */
function Table({ head, rows }) {
  return (
    <div className="my-6 overflow-x-auto rounded-xl border border-[#e4e4e7]">
      <table className="w-full min-w-[480px] border-collapse text-left text-[15px] leading-[1.55]">
        <thead className="bg-[#fafafa]">
          <tr>
            {head.map((h) => (
              <th
                key={h}
                scope="col"
                className="whitespace-nowrap px-4 py-3 text-[13px] font-medium text-ink-900"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} className="border-t border-[#e4e4e7]">
              {r.map((cell, i) => (
                <td
                  key={i}
                  className={cn(
                    'px-4 py-3 align-top',
                    i === 0 ? 'font-medium text-ink-900' : 'text-[#26262e]',
                  )}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Colours one code line like the design: comments, commands/headers, string values. */
function CodeLine({ line }) {
  if (!line) return <span>&nbsp;</span>;
  if (line.trimStart().startsWith('#')) return <span className="text-[#8b8b99]">{line}</span>;
  const json = line.match(/^(\s*)("[^"]+")(:\s*)(.*)$/);
  if (json) {
    const [, indent, key, colon, rest] = json;
    const value = rest.match(/^("[^"]*")(.*)$/);
    const keyColor = key === '"next_cursor"' ? 'text-[#c7a6ff]' : 'text-[#e6e6ef]';
    return (
      <span>
        {indent}
        <span className={keyColor}>{key}</span>
        <span className="text-[#e6e6ef]">{colon}</span>
        {value ? (
          <>
            <span className="text-[#ffd27a]">{value[1]}</span>
            <span className="text-[#e6e6ef]">{value[2]}</span>
          </>
        ) : (
          <span className="text-[#e6e6ef]">{rest}</span>
        )}
      </span>
    );
  }
  // Commands, request lines and headers (anything that isn't JSON punctuation).
  if (/^\s*[{}[\]]/.test(line)) return <span className="text-[#e6e6ef]">{line}</span>;
  return <span className="text-[#7ee2a8]">{line}</span>;
}

/** Code sample in a terminal window on a dark dotted frame. */
function Code({ lines, label, caption }) {
  return (
    <figure className="my-7">
      <div className="relative overflow-hidden rounded-2xl bg-[#16161f] p-4 sm:p-7">
        <DotGrid tone="dark" />
        <div className="relative mx-auto max-w-[540px] overflow-hidden rounded-[14px] border border-[#2a2a36] bg-ink-800">
          <Chrome label={label} dark />
          <pre className="overflow-x-auto px-5 py-4 font-mono text-[12px] leading-[1.6]">
            <code className="flex flex-col">
              {lines.map((l, i) => (
                <CodeLine key={i} line={l} />
              ))}
            </code>
          </pre>
        </div>
      </div>
      {caption && (
        <figcaption className="mt-3 font-mono text-[12px] leading-[1.5] text-ink-500">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

const Thumb = ({ down }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className={cn('size-4', down && 'rotate-180')}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M7 10v11H4a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1h3Zm0 0 4-7a2.5 2.5 0 0 1 2.5 2.5V9h5.6a2 2 0 0 1 2 2.3l-1.3 8A2 2 0 0 1 17.8 21H7" />
  </svg>
);

/** Answer styles once picked: Yes in magenta, No in grey. */
const PICKED = {
  Yes: 'border-brand-magenta bg-brand-magenta text-white',
  No: 'border-ink-600 bg-ink-600 text-white',
};

/**
 * "Was this article helpful?" — the section stays as it is and shows the picked answer; a
 * "Thanks for your feedback" toast appears for a few seconds. Answers aren't stored yet.
 */
function Feedback() {
  const [answer, setAnswer] = useState(null);
  const [toast, setToast] = useState(0); // bumps on each answer so the timer restarts
  const [helpOpen, setHelpOpen] = useState(false); // "No" opens the support prompt in the card
  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(0), 3000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const pick = (label) => {
    setAnswer(label);
    setToast((n) => n + 1);
    setHelpOpen(label === 'No');
  };

  return (
    <>
      <div className="mt-12 rounded-2xl border border-[#e4e4e7] bg-[#fafafa] px-[22px] py-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[16px] font-medium leading-[1.5] text-ink-900">
            Was this article helpful?
          </p>
          <div className="flex gap-2.5">
            {['Yes', 'No'].map((label) => {
              const on = answer === label;
              return (
                <button
                  key={label}
                  type="button"
                  aria-pressed={on}
                  onClick={() => pick(label)}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-pill border px-4 py-2 text-[14px] font-medium leading-none transition-colors',
                    on
                      ? PICKED[label]
                      : 'border-[#e4e4e7] bg-white text-ink-900 hover:border-ink-300',
                  )}
                >
                  <Thumb down={label === 'No'} />
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {helpOpen && (
          <div
            role="dialog"
            aria-labelledby="feedback-help-title"
            className="relative mt-5 animate-fade-up rounded-xl border border-[#e4e4e7] bg-white p-5 pr-12 shadow-[0_12px_32px_-12px_rgba(10,10,18,0.18)] motion-reduce:animate-none"
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setHelpOpen(false)}
              className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full text-[18px] leading-none text-ink-500 transition-colors hover:bg-[#f4f4f5] hover:text-ink-900"
            >
              ×
            </button>
            <h3
              id="feedback-help-title"
              className="text-[16px] font-medium leading-[1.4] text-ink-900"
            >
              Sorry this didn’t help
            </h3>
            <p className="mt-1.5 text-[14px] leading-[1.6] text-ink-600">
              Tell our support team what you were trying to do and they’ll get back to you, usually
              within one business day.
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <Link
                to={`${ROUTES.supportPage.overview}#ticket`}
                className="inline-flex rounded-pill bg-brand-blue px-4 py-2.5 text-[14px] font-medium leading-none text-white transition-colors hover:bg-brand-blue-deep"
              >
                Contact support
              </Link>
              <button
                type="button"
                onClick={() => setHelpOpen(false)}
                className="inline-flex rounded-pill border border-[#e4e4e7] bg-white px-4 py-2.5 text-[14px] font-medium leading-none text-ink-900 transition-colors hover:border-ink-300"
              >
                No thanks
              </button>
            </div>
          </div>
        )}
      </div>

      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-5"
      >
        {toast > 0 && (
          <p
            key={toast}
            className="flex animate-fade-up items-center gap-2.5 rounded-pill border border-[#e4e4e7] bg-white px-5 py-3 text-[14px] font-medium leading-none text-ink-900 shadow-[0_18px_40px_-10px_rgba(10,10,18,0.3)] motion-reduce:animate-none"
          >
            <span
              aria-hidden="true"
              className="flex size-5 items-center justify-center rounded-full bg-brand-magenta text-[11px] text-white"
            >
              ✓
            </span>
            Thanks for your feedback
          </p>
        )}
      </div>
    </>
  );
}
