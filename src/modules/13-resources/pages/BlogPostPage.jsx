import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Breadcrumb from '@/components/navigation/Breadcrumb';
import CtaBand from '@/components/blocks/CtaBand';
import Container from '@/components/ui/Container';
import { ROUTES } from '@/constants/routes';
import { formatDate, getPostBySlug, getPosts } from '@/services/wordpress';
import { cn } from '@/utils/cn';
import { Avatar, BlogCard, blogCategoryPath, Dot, PostImage } from '../components/BlogCard';
import BlogShare from '../components/BlogShare';
import { DEMO } from '../content/resources';

const R = ROUTES.resourcesPage;

const crumbs = (title) => [
  { label: 'Home', to: ROUTES.home },
  { label: 'Resources overview', to: R.overview },
  { label: 'Blog', to: R.blog },
  ...(title ? [{ label: title }] : []),
];

/**
 * Blog article (/resources/blog/:slug), fed by WordPress. Figma has no article frame; the layout
 * follows the site's Help Center article and common blog practice:
 * reading-progress bar → breadcrumb → header (categories, title, standfirst, author/date/read time)
 * → wide cover with caption → body with a sticky "On this page" + share column → tags → author box
 * → "Keep reading" (same category first, then newest) → CTA band.
 * Sets the page title, description, Open Graph tags, canonical link and Article JSON-LD.
 */
export default function BlogPostPage() {
  const { slug } = useParams();
  const [state, setState] = useState({ slug: null, post: null, error: null });
  const [related, setRelated] = useState({ id: null, posts: [] });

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
    const ctrl = new AbortController();
    const category = post.categories.find((c) => c.slug !== 'uncategorized')?.id;
    (async () => {
      const same = category
        ? (await getPosts({ perPage: 3, exclude: post.id, category }, ctrl.signal)).posts
        : [];
      let posts = same;
      if (posts.length < 3) {
        const recent = (await getPosts({ perPage: 6, exclude: post.id }, ctrl.signal)).posts;
        posts = [...same, ...recent.filter((p) => !same.some((s) => s.id === p.id))].slice(0, 3);
      }
      setRelated({ id: post.id, posts: posts.slice(0, 3) });
    })().catch(() => {});
    return () => ctrl.abort();
  }, [post]);

  if (loading) return <Loading />;
  if (!post) return <NotFound error={state.error} />;

  const url = typeof window !== 'undefined' ? window.location.href.split('#')[0] : '';
  const description = post.excerpt || `${post.title}. From the Acumeet blog.`;
  const showToc = post.headings.length >= 2;
  const more = related.id === post.id ? related.posts : [];

  return (
    <>
      <Head post={post} url={url} description={description} />
      <ReadingProgress />
      <Breadcrumb items={crumbs(post.title)} />

      <article>
        <Container className="pt-12 lg:pt-16">
          <header className="mx-auto flex max-w-[1080px] flex-col gap-5 [&>*]:max-w-[820px]">
            {post.categories.length > 0 && (
              <ul className="flex flex-wrap gap-x-4 gap-y-1">
                {post.categories.map((c) => (
                  <li key={c.id}>
                    <Link
                      to={blogCategoryPath(c.slug)}
                      className="text-[14px] font-medium text-brand-magenta hover:underline"
                    >
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <h1 className="text-[34px] font-medium leading-[1.12] tracking-[-0.025em] text-ink-900 text-balance sm:text-[42px] lg:text-[52px]">
              {post.title}
            </h1>
            {post.excerpt && (
              <p className="text-[18px] leading-[1.55] text-ink-600 lg:text-[20px]">
                {post.excerpt}
              </p>
            )}
            <div className="mt-2 flex items-center gap-3">
              <Avatar author={post.author} size={44} />
              <div className="flex flex-col gap-0.5">
                <span className="text-[15px] font-medium text-ink-900">{post.author.name}</span>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[12px] text-ink-600">
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  {post.updated && (
                    <>
                      <Dot />
                      <span>
                        Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                      </span>
                    </>
                  )}
                  <Dot />
                  <span>{post.minutes} min read</span>
                </div>
              </div>
            </div>
          </header>

          <figure className="mx-auto mt-10 max-w-[1080px] lg:mt-12">
            <PostImage
              post={post}
              eager
              sizes="(min-width: 1180px) 1080px, 100vw"
              className="aspect-[8/5] rounded-[20px] sm:aspect-[2/1] lg:rounded-[24px]"
            />
            {post.imageCaption && (
              <figcaption className="mt-3 text-center text-[13px] text-ink-600">
                {post.imageCaption}
              </figcaption>
            )}
          </figure>

          <div className="mx-auto mt-10 grid max-w-[1080px] grid-cols-[minmax(0,1fr)] gap-10 lg:mt-14 lg:grid-cols-[minmax(0,720px)_220px] lg:justify-between">
            <div className="min-w-0">
              {post.hasBody ? (
                <div className="wp-content" dangerouslySetInnerHTML={{ __html: post.content }} />
              ) : (
                <div className="flex gap-3 rounded-xl border border-[#ccdfff] bg-[#eef4ff] px-[18px] py-4">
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

              {post.tags.length > 0 && (
                <div className="mt-12 flex flex-wrap items-center gap-2">
                  <span className="mr-1 text-[13px] font-medium text-ink-900">Topics</span>
                  {post.tags.map((t) => (
                    <span
                      key={t.id}
                      className="rounded-[8px] bg-[#f4f4f6] px-3 py-1 text-[13px] text-ink-800"
                    >
                      {t.name}
                    </span>
                  ))}
                </div>
              )}

              <BlogShare
                title={post.title}
                url={url}
                label="Share this article"
                className="mt-10 border-t border-[#e4e4e7] pt-8 lg:hidden"
              />

              <AuthorBox author={post.author} />

              <Link
                to={R.blog}
                className="mt-10 inline-flex items-center gap-2 text-[14px] font-medium text-ink-600 hover:text-ink-900"
              >
                <ArrowLeft className="size-4" aria-hidden="true" /> Back to the blog
              </Link>
            </div>

            <aside className="hidden lg:block">
              <div className="sticky top-[100px] flex flex-col gap-8">
                {showToc && <TableOfContents headings={post.headings} />}
                <BlogShare title={post.title} url={url} />
              </div>
            </aside>
          </div>
        </Container>
      </article>

      {more.length > 0 && (
        <section className="mt-20 border-t border-[#ececf0] bg-surface-white pt-16 lg:mt-24 lg:pt-20">
          <Container className="flex flex-col gap-10">
            <div className="flex items-end justify-between gap-6">
              <h2 className="text-[28px] font-medium leading-[1.2] tracking-[-0.02em] text-ink-900 lg:text-[36px]">
                Keep reading
              </h2>
              <Link
                to={R.blog}
                className="inline-flex shrink-0 items-center gap-2 text-[14px] font-medium text-ink-900 hover:text-brand-blue"
              >
                All articles <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((p) => (
                <li key={p.id}>
                  <BlogCard post={p} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <div className={more.length ? '' : 'mt-10'}>
        <CtaBand
          title="Ideas for better meetings and better decisions"
          lead={null}
          primary={DEMO}
          secondary={null}
        />
      </div>
    </>
  );
}

/** React 19 hoists these into <head>. The description replaces index.html's own tag. */
function Head({ post, url, description }) {
  useEffect(() => {
    const tag = document.querySelector('meta[name="description"]');
    if (!tag) return undefined;
    const before = tag.content;
    tag.content = description;
    return () => {
      tag.content = before;
    };
  }, [description]);
  const image = post.image || undefined;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description,
    datePublished: post.date,
    dateModified: post.modified,
    author: { '@type': 'Person', name: post.author.name },
    publisher: { '@type': 'Organization', name: 'Acumeet' },
    mainEntityOfPage: url,
    ...(image && { image }),
  };
  return (
    <>
      <title>{`${post.title} · Acumeet`}</title>
      <link rel="canonical" href={url} />
      <meta property="og:type" content="article" />
      <meta property="og:title" content={post.title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      {image && <meta property="og:image" content={image} />}
      <meta property="article:published_time" content={post.date} />
      <meta name="twitter:card" content={image ? 'summary_large_image' : 'summary'} />
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </>
  );
}

function AuthorBox({ author }) {
  return (
    <div className="mt-10 flex items-start gap-4 rounded-[20px] border border-[#ececf0] bg-[#fafafa] p-5 sm:gap-5 sm:p-6">
      <Avatar author={author} size={56} />
      <div className="flex flex-col gap-1">
        <span className="font-mono text-[11px] uppercase tracking-[0.66px] text-[#8b90a3]">
          Written by
        </span>
        <span className="text-[17px] font-medium text-ink-900">{author.name}</span>
        <p className="mt-1 text-[14px] leading-[1.6] text-ink-600">
          {author.bio ||
            'Writes about meeting intelligence, governance and enterprise AI for Acumeet.'}
        </p>
      </div>
    </div>
  );
}

function TableOfContents({ headings }) {
  const active = useScrollSpy(headings.map((h) => h.id));
  return (
    <nav aria-label="On this page" className="flex flex-col gap-3">
      <p className="text-[13px] font-medium text-ink-900">On this page</p>
      <ul className="flex flex-col border-l border-[#e4e4e7]">
        {headings.map((h) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              aria-current={active === h.id ? 'location' : undefined}
              className={cn(
                '-ml-px block border-l py-1.5 pl-4 text-[13px] leading-[1.45] transition-colors',
                active === h.id
                  ? 'border-brand-magenta font-medium text-brand-magenta'
                  : 'border-transparent text-ink-600 hover:text-ink-900',
              )}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function useScrollSpy(ids) {
  const [active, setActive] = useState(null);
  const joined = ids.join('|');
  useEffect(() => {
    const els = joined
      .split('|')
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!els.length) return undefined;
    const onScroll = () => {
      let current = els[0].id;
      for (const el of els) if (el.getBoundingClientRect().top < 140) current = el.id;
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [joined]);
  return active;
}

function ReadingProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      setP(max > 0 ? Math.min(1, el.scrollTop / max) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px]">
      <div className="h-full origin-left bg-brand-blue" style={{ transform: `scaleX(${p})` }} />
    </div>
  );
}

function Loading() {
  const bar = 'animate-pulse rounded bg-[#f4f4f6]';
  return (
    <>
      <Breadcrumb items={crumbs()} />
      <Container className="py-12 lg:py-16">
        <div
          aria-busy="true"
          aria-label="Loading article"
          className="mx-auto flex max-w-[1080px] flex-col gap-4 [&>*]:max-w-[820px]"
        >
          <div className={`h-4 w-24 ${bar}`} />
          <div className={`h-12 w-11/12 ${bar}`} />
          <div className={`h-12 w-2/3 ${bar}`} />
          <div className={`mt-2 h-5 w-1/2 ${bar}`} />
        </div>
        <div className={`mx-auto mt-12 aspect-[2/1] max-w-[1080px] rounded-[24px] ${bar}`} />
      </Container>
    </>
  );
}

function NotFound({ error }) {
  return (
    <>
      <title>{error ? 'Article unavailable · Acumeet' : 'Article not found · Acumeet'}</title>
      <Breadcrumb items={crumbs()} />
      <Container className="py-20 lg:py-28">
        <div className="mx-auto flex max-w-[560px] flex-col items-center gap-4 text-center">
          <h1 className="text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-ink-900">
            {error ? 'We couldn’t load this article' : 'Article not found'}
          </h1>
          <p className="text-[16px] leading-[1.6] text-ink-600">
            {error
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
