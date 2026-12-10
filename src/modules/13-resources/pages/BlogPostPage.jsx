import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import Breadcrumb from '@/components/navigation/Breadcrumb';
import CtaBand from '@/components/blocks/CtaBand';
import Container from '@/components/ui/Container';
import { ROUTES } from '@/constants/routes';
import { formatDate, getPostBySlug, getPosts } from '@/services/wordpress';
import { postToCard } from '../components/BlogListing';
import { Card, COVERS } from '../components/ResourceListing';
import { DEMO } from '../content/resources';

const R = ROUTES.resourcesPage;
const COVER_KEYS = Object.keys(COVERS);

const crumbs = (title) => [
  { label: 'Home', to: ROUTES.home },
  { label: 'Resources overview', to: R.overview },
  { label: 'Blog', to: R.blog },
  ...(title ? [{ label: title }] : []),
];

/**
 * Blog article (/resources/blog/:slug), fed by WordPress. Figma has no article frame, so it follows
 * the Help Center article (15.A): a 760px reading column with the title, lead, author/date/read-time
 * row, cover (featured image, or the card's cover artwork), and the cleaned post HTML styled by
 * `.wp-content` (index.css). Then "More from the blog" and the Resources CTA band.
 */
export default function BlogPostPage() {
  const { slug } = useParams();
  const [state, setState] = useState({ slug: null, post: null, error: null });
  const [more, setMore] = useState([]);

  useEffect(() => {
    const ctrl = new AbortController();
    getPostBySlug(slug, ctrl.signal)
      .then((post) => setState({ slug, post, error: null }))
      .catch((error) => error.name !== 'AbortError' && setState({ slug, post: null, error }));
    return () => ctrl.abort();
  }, [slug]);

  const post = state.slug === slug ? state.post : null;
  const loading = state.slug !== slug;

  useEffect(() => {
    if (!post) return undefined;
    document.title = `${post.title} · Acumeet`;
    const ctrl = new AbortController();
    getPosts({ perPage: 3, exclude: post.id }, ctrl.signal)
      .then(({ posts }) => setMore(posts))
      .catch(() => setMore([]));
    return () => ctrl.abort();
  }, [post]);

  if (loading) {
    return (
      <>
        <Breadcrumb items={crumbs()} />
        <Container className="py-12 lg:py-16">
          <div aria-busy="true" className="mx-auto flex max-w-[760px] flex-col gap-4">
            <div className="h-10 w-4/5 animate-pulse rounded bg-[#f4f4f6]" />
            <div className="h-4 w-1/3 animate-pulse rounded bg-[#f4f4f6]" />
            <div className="mt-6 aspect-[8/5] w-full animate-pulse rounded-[20px] bg-[#f4f4f6]" />
          </div>
        </Container>
      </>
    );
  }

  if (!post) {
    return (
      <>
        <Breadcrumb items={crumbs()} />
        <Container className="py-20 lg:py-28">
          <div className="mx-auto flex max-w-[560px] flex-col items-center gap-4 text-center">
            <h1 className="text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-ink-900">
              {state.error ? 'We couldn’t load this article' : 'Article not found'}
            </h1>
            <p className="text-[16px] leading-[1.6] text-ink-600">
              {state.error
                ? 'Please check your connection and try again.'
                : 'It may have been moved or unpublished.'}
            </p>
            <Link to={R.blog} className="text-[14px] font-medium text-brand-blue hover:underline">
              ← Back to the blog
            </Link>
          </div>
        </Container>
      </>
    );
  }

  return (
    <>
      <Breadcrumb items={crumbs(post.title)} />

      <Container className="py-12 lg:py-16">
        <article className="mx-auto max-w-[760px]">
          <h1 className="text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-ink-900 text-balance lg:text-[44px]">
            {post.title}
          </h1>
          {post.excerpt && (
            <p className="mt-4 text-[17px] leading-[1.55] text-ink-600 lg:text-[19px]">
              {post.excerpt}
            </p>
          )}
          <div className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 leading-[1.5]">
            <span
              aria-hidden="true"
              className="flex size-7 items-center justify-center rounded-full bg-ink-800 text-[12px] font-semibold text-white"
            >
              {post.author.charAt(0)}
            </span>
            <span className="text-[13px] font-medium text-ink-900">{post.author}</span>
            <Dot />
            <time dateTime={post.date} className="font-mono text-[12px] text-ink-600">
              {formatDate(post.date)}
            </time>
            <Dot />
            <span className="font-mono text-[12px] text-ink-600">{post.minutes} min read</span>
            {post.categories.length > 0 && <Dot />}
            {post.categories.map((c) => (
              <span
                key={c.id}
                className="rounded-[8px] bg-[#f4f4f6] px-2.5 py-0.5 text-[12px] font-medium text-ink-800"
              >
                {c.name}
              </span>
            ))}
          </div>

          <img
            src={post.image || COVERS[COVER_KEYS[post.id % COVER_KEYS.length]]}
            alt={post.imageAlt || ''}
            className="mt-8 aspect-[8/5] w-full rounded-[20px] object-cover"
          />

          {post.hasBody ? (
            <div className="wp-content mt-4" dangerouslySetInnerHTML={{ __html: post.content }} />
          ) : (
            <div className="mt-10 flex gap-3 rounded-xl border border-[#ccdfff] bg-[#eef4ff] px-[18px] py-4">
              <span aria-hidden="true" className="text-[16px] leading-[1.5] text-brand-blue">
                ⓘ
              </span>
              <p className="text-[15px] leading-[1.6] text-[#26262e]">
                The full article is on its way. Check back soon, or{' '}
                <Link to={R.blog} className="font-medium text-brand-blue hover:underline">
                  browse the rest of the blog
                </Link>
                .
              </p>
            </div>
          )}

          <Link
            to={R.blog}
            className="mt-12 inline-flex text-[14px] font-medium text-ink-600 hover:text-ink-900"
          >
            ← Back to the blog
          </Link>
        </article>
      </Container>

      {more.length > 0 && (
        <section className="bg-surface-white pt-8">
          <Container className="flex flex-col gap-8">
            <h2 className="text-[26px] font-medium leading-[1.2] tracking-[-0.01em] text-ink-900 lg:text-[32px]">
              More from the blog
            </h2>
            <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((p) => (
                <li key={p.id}>
                  <Card it={postToCard(p)} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <CtaBand
        title="Ideas for better meetings and better decisions"
        lead={null}
        primary={DEMO}
        secondary={null}
      />
    </>
  );
}

function Dot() {
  return <span aria-hidden="true" className="size-[3px] rounded-full bg-[#a1a1aa]" />;
}
