import { useEffect, useMemo, useState } from 'react';
import Container from '@/components/ui/Container';
import { ROUTES } from '@/constants/routes';
import { BLOG_PAGE_SIZE, getCategories, getPosts } from '@/services/wordpress';
import ResourceListing, { Card, COVERS, FilterChips } from './ResourceListing';

const COVER_KEYS = Object.keys(COVERS);
export const blogPostPath = (slug) => ROUTES.resourcesPage.blogPost.replace(':slug', slug);

/** WordPress post → "Resource card" item: 6 min read  |  Author, cover art if there's no image. */
export const postToCard = (p, linkLabel = 'Read more') => ({
  key: p.id,
  meta: `${p.minutes} min read  |  ${p.author}`,
  title: p.title,
  tags: p.categories.map((c) => c.name),
  image: p.image,
  imageAlt: p.imageAlt,
  cover: COVER_KEYS[p.id % COVER_KEYS.length],
  link: linkLabel,
  to: blogPostPath(p.slug),
});

const sameName = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();

/**
 * Blog listing (13.02 "02 · Listing") fed by WordPress posts. Same look as ResourceListing: chips,
 * 3-up "Resource card" grid, "Load more articles". Each chip filters by the WordPress category of
 * the same name (case ignored), and the first chip shows every post. A chip with no matching category
 * shows the empty state. Posts load BLOG_PAGE_SIZE at a time, and "Load more" fetches the next page
 * until X-WP-TotalPages is reached. If WordPress can't be reached or has no posts, the static
 * `fallback` items are shown so the page is never blank.
 */
export default function BlogListing({ id, chips = [], more, link = 'Read more', fallback = [] }) {
  const [active, setActive] = useState(chips[0]);
  const [categories, setCategories] = useState(null);
  // Posts loaded so far for `key` (chip), up to `page`.
  const [state, setState] = useState({ key: null, posts: [], page: 0, totalPages: 0, total: 0 });
  // Outcome of the latest request, tagged with the request it answers.
  const [done, setDone] = useState({ req: null, error: null });
  const [page, setPage] = useState(1);
  const [attempt, setAttempt] = useState(0); // bumps to retry a failed request

  const all = active === chips[0];

  useEffect(() => {
    const ctrl = new AbortController();
    getCategories(ctrl.signal)
      .then(setCategories)
      .catch((e) => e.name !== 'AbortError' && setCategories([]));
    return () => ctrl.abort();
  }, []);

  // undefined = every post; null = chip has no WordPress category (empty state, no request).
  const categoryId = useMemo(() => {
    if (all) return undefined;
    if (!categories) return undefined;
    return categories.find((c) => sameName(c.name, active) || sameName(c.slug, active))?.id ?? null;
  }, [all, active, categories]);

  const key = all ? 'all' : `${active}:${categoryId}`;
  const waitingForCategories = !all && !categories;

  const noCategory = categoryId === null;
  const req = `${key}|${page}|${attempt}`;
  const skip = waitingForCategories || noCategory;

  useEffect(() => {
    if (skip) return undefined;
    const ctrl = new AbortController();
    getPosts({ page, perPage: BLOG_PAGE_SIZE, category: categoryId }, ctrl.signal)
      .then(({ posts, totalPages, total }) => {
        setState((s) => ({
          key,
          posts: page === 1 || s.key !== key ? posts : [...s.posts, ...posts],
          page,
          totalPages,
          total,
        }));
        setDone({ req, error: null });
      })
      .catch((error) => error.name !== 'AbortError' && setDone({ req, error }));
    return () => ctrl.abort();
  }, [skip, key, page, categoryId, req]);

  const choose = (c) => {
    setActive(c);
    setPage(1);
  };

  const loading = !skip && done.req !== req;
  const error = !skip && done.req === req ? done.error : null;
  const current = state.key === key && !noCategory ? state.posts : [];
  const firstLoad = loading && current.length === 0;
  // WordPress unreachable, or no posts at all: keep the designed static listing.
  const useFallback =
    fallback.length > 0 &&
    ((error && current.length === 0 && all) ||
      (all && !loading && !error && state.key === key && state.total === 0));

  if (useFallback) return <ResourceListing id={id} chips={chips} items={fallback} more={more} />;

  const hasMore = state.key === key && state.page < state.totalPages;

  return (
    <section id={id} className="scroll-mt-20 bg-surface-white py-16 lg:py-[72px]">
      <Container className="flex flex-col gap-10">
        <FilterChips chips={chips} active={active} onChange={choose} />

        {firstLoad || waitingForCategories ? (
          <ul aria-busy="true" className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <li key={i} className="flex flex-col gap-3" aria-hidden="true">
                <div className="mb-3 aspect-[8/5] w-full animate-pulse rounded-[16px] bg-[#f4f4f6]" />
                <div className="h-3 w-32 animate-pulse rounded bg-[#f4f4f6]" />
                <div className="h-5 w-4/5 animate-pulse rounded bg-[#f4f4f6]" />
              </li>
            ))}
          </ul>
        ) : current.length > 0 ? (
          <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {current.map((p) => (
              <li key={p.id}>
                <Card it={postToCard(p, link)} />
              </li>
            ))}
          </ul>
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
          <p className="py-10 text-center text-[15px] text-ink-600">
            Nothing in this category yet.
          </p>
        )}

        <p aria-live="polite" className="sr-only">
          {!firstLoad &&
            current.length > 0 &&
            `Showing ${current.length} of ${state.total} articles`}
        </p>

        {more && hasMore && !error && (
          <button
            type="button"
            onClick={() => setPage(state.page + 1)}
            disabled={loading}
            className="mx-auto rounded-pill border border-border-muted bg-surface-white px-5 py-2.5 text-[13px] font-medium text-ink-800 transition-colors hover:bg-[#f4f4f6] disabled:cursor-wait disabled:opacity-60"
          >
            {loading ? 'Loading…' : more}
          </button>
        )}
        {error && current.length > 0 && (
          <p className="text-center text-[14px] text-ink-600">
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
      </Container>
    </section>
  );
}
