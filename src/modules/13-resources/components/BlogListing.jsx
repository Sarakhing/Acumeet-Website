import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router';
import { Search, X } from 'lucide-react';
import Container from '@/components/ui/Container';
import { BLOG_PAGE_SIZE, getCategories, getPosts, slugify } from '@/services/wordpress';
import { BlogCard, FeaturedPost } from './BlogCard';
import ResourceListing, { FilterChips } from './ResourceListing';

const sameName = (a, b) => slugify(a) === slugify(b);

/**
 * Blog listing (13.02 "02 · Listing") fed by WordPress.
 * - Chips filter by the WordPress category with the same name, ignoring case and punctuation.
 *   The first chip ("All") shows every post. A chip with no matching category shows the empty state.
 * - Search uses WordPress `?search=`. Both live in the URL (?category=security&q=audit), so a
 *   filtered view can be shared and the post page's category links land on it.
 * - On "All" with no search, the newest post is the large featured card and the rest fill the grid.
 * - "Load more articles" fetches the next BLOG_PAGE_SIZE posts until X-WP-TotalPages is reached.
 * - If WordPress can't be reached or has no posts at all, the Figma rows (`fallback`) are shown.
 */
export default function BlogListing({ id, chips = [], more, fallback = [] }) {
  const [params, setParams] = useSearchParams();
  const activeSlug = params.get('category') || '';
  const q = (params.get('q') || '').trim();
  const active = chips.find((c) => slugify(c) === activeSlug) ?? chips[0];
  const all = active === chips[0];

  const [categories, setCategories] = useState(null);
  const [state, setState] = useState({ key: null, posts: [], page: 0, totalPages: 0, total: 0 });
  const [done, setDone] = useState({ req: null, error: null });
  const [page, setPage] = useState({ key: null, n: 1 });
  const [attempt, setAttempt] = useState(0);
  const [draft, setDraft] = useState(q);

  useEffect(() => {
    const ctrl = new AbortController();
    getCategories(ctrl.signal)
      .then(setCategories)
      .catch((e) => e.name !== 'AbortError' && setCategories([]));
    return () => ctrl.abort();
  }, []);

  // undefined = every post; null = chip has no WordPress category (empty state, no request).
  const categoryId = useMemo(() => {
    if (all || !categories) return undefined;
    return categories.find((c) => sameName(c.name, active) || sameName(c.slug, active))?.id ?? null;
  }, [all, active, categories]);

  const key = `${all ? 'all' : `${active}:${categoryId}`}|${q}`;
  const pageN = page.key === key ? page.n : 1; // a new filter starts again at page 1
  const waitingForCategories = !all && !categories;
  const noCategory = categoryId === null;
  const skip = waitingForCategories || noCategory;
  const req = `${key}|${pageN}|${attempt}`;

  useEffect(() => {
    if (skip) return undefined;
    const ctrl = new AbortController();
    getPosts({ page: pageN, perPage: BLOG_PAGE_SIZE, category: categoryId, search: q }, ctrl.signal)
      .then(({ posts, totalPages, total }) => {
        setState((s) => ({
          key,
          posts: pageN === 1 || s.key !== key ? posts : [...s.posts, ...posts],
          page: pageN,
          totalPages,
          total,
        }));
        setDone({ req, error: null });
      })
      .catch((error) => error.name !== 'AbortError' && setDone({ req, error }));
    return () => ctrl.abort();
  }, [skip, key, pageN, categoryId, q, req]);

  // Typing updates the URL after a short pause.
  useEffect(() => {
    const t = setTimeout(() => {
      if (draft.trim() === q) return;
      setParams(
        (p) => {
          const next = new URLSearchParams(p);
          if (draft.trim()) next.set('q', draft.trim());
          else next.delete('q');
          return next;
        },
        { replace: true, preventScrollReset: true },
      );
    }, 350);
    return () => clearTimeout(t);
  }, [draft, q, setParams]);

  const choose = (c) =>
    setParams(
      (p) => {
        const next = new URLSearchParams(p);
        if (c === chips[0]) next.delete('category');
        else next.set('category', slugify(c));
        return next;
      },
      { replace: true, preventScrollReset: true },
    );

  const loading = !skip && done.req !== req;
  const error = !skip && done.req === req ? done.error : null;
  const current = state.key === key && !noCategory ? state.posts : [];
  const firstLoad = loading && current.length === 0;
  const unfiltered = all && !q;

  const useFallback =
    fallback.length > 0 &&
    unfiltered &&
    ((error && current.length === 0) ||
      (!loading && !error && state.key === key && state.total === 0));
  if (useFallback) return <ResourceListing id={id} chips={chips} items={fallback} more={more} />;

  const [featured, ...rest] = current;
  const grid = unfiltered && featured ? rest : current;
  const hasMore = state.key === key && state.page < state.totalPages;
  const total = state.key === key ? state.total : 0;

  return (
    <section id={id} className="scroll-mt-20 bg-surface-white py-16 lg:py-[72px]">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <FilterChips chips={chips} active={active} onChange={choose} />
          <form
            role="search"
            onSubmit={(e) => e.preventDefault()}
            className="relative w-full lg:w-[280px] lg:shrink-0"
          >
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-600"
            />
            <input
              type="search"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Search articles"
              aria-label="Search articles"
              className="h-10 w-full rounded-[10px] border border-[#e4e4e7] bg-surface-white pl-10 pr-9 text-[14px] text-ink-900 outline-none transition-colors placeholder:text-[#8b90a3] focus:border-brand-blue [&::-webkit-search-cancel-button]:hidden"
            />
            {draft && (
              <button
                type="button"
                onClick={() => setDraft('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-md text-ink-600 hover:bg-[#f4f4f6]"
              >
                <X className="size-3.5" aria-hidden="true" />
              </button>
            )}
          </form>
        </div>

        {q && !firstLoad && !error && (
          <p className="-mt-4 text-[14px] text-ink-600">
            {total === 1 ? '1 result' : `${total} results`} for “{q}”{!all && ` in ${active}`}
          </p>
        )}

        {firstLoad || waitingForCategories ? (
          <Skeleton featured={unfiltered} />
        ) : current.length > 0 ? (
          <>
            {unfiltered && featured && <FeaturedPost post={featured} />}
            {grid.length > 0 && (
              <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                {grid.map((p) => (
                  <li key={p.id}>
                    <BlogCard post={p} />
                  </li>
                ))}
              </ul>
            )}
          </>
        ) : error ? (
          <div className="flex flex-col items-center gap-3 py-10 text-center">
            <p className="text-[15px] text-ink-600">We couldn’t load articles right now.</p>
            <button
              type="button"
              onClick={() => setAttempt((n) => n + 1)}
              className="text-[14px] font-medium text-brand-blue hover:underline"
            >
              Try again
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 py-12 text-center">
            <p className="text-[17px] font-medium text-ink-900">
              {q ? 'No articles match your search' : 'Nothing in this category yet'}
            </p>
            <p className="text-[15px] text-ink-600">
              {q ? 'Try different words, or ' : 'New articles are on the way. In the meantime, '}
              <button
                type="button"
                onClick={() => {
                  setDraft('');
                  setParams({}, { replace: true, preventScrollReset: true });
                }}
                className="font-medium text-brand-blue hover:underline"
              >
                browse all articles
              </button>
              .
            </p>
          </div>
        )}

        {!firstLoad && current.length > 0 && (
          <div className="flex flex-col items-center gap-4">
            <p aria-live="polite" className="font-mono text-[12px] text-ink-600">
              Showing {current.length} of {total} {total === 1 ? 'article' : 'articles'}
            </p>
            {more && hasMore && !error && (
              <button
                type="button"
                onClick={() => setPage({ key, n: state.page + 1 })}
                disabled={loading}
                className="rounded-pill border border-border-muted bg-surface-white px-5 py-2.5 text-[13px] font-medium text-ink-800 transition-colors hover:bg-[#f4f4f6] disabled:cursor-wait disabled:opacity-60"
              >
                {loading ? 'Loading…' : more}
              </button>
            )}
            {error && (
              <p className="text-[14px] text-ink-600">
                Couldn’t load more articles.{' '}
                <button
                  type="button"
                  onClick={() => setAttempt((n) => n + 1)}
                  className="font-medium text-brand-blue hover:underline"
                >
                  Try again
                </button>
              </p>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}

function Skeleton({ featured }) {
  const bar = 'animate-pulse rounded bg-[#f4f4f6]';
  return (
    <div aria-busy="true" aria-label="Loading articles" className="flex flex-col gap-10">
      {featured && (
        <div className="grid gap-8 rounded-[24px] border border-[#ececf0] p-4 sm:p-6 lg:grid-cols-[1.15fr_1fr]">
          <div className={`aspect-[8/5] rounded-[16px] ${bar}`} />
          <div className="flex flex-col justify-center gap-4">
            <div className={`h-4 w-24 ${bar}`} />
            <div className={`h-8 w-11/12 ${bar}`} />
            <div className={`h-8 w-2/3 ${bar}`} />
            <div className={`h-4 w-40 ${bar}`} />
          </div>
        </div>
      )}
      <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <li key={i} className="flex flex-col gap-3">
            <div className={`mb-2 aspect-[8/5] rounded-[16px] ${bar}`} />
            <div className={`h-3 w-20 ${bar}`} />
            <div className={`h-5 w-4/5 ${bar}`} />
            <div className={`h-4 w-full ${bar}`} />
          </li>
        ))}
      </ul>
    </div>
  );
}
