import { useState } from 'react';
import { Link } from 'react-router';
import { ROUTES } from '@/constants/routes';
import { formatDate } from '@/services/wordpress';
import { cn } from '@/utils/cn';
import mark from '@/assets/logos/acumeet-mark.svg';

export const blogPostPath = (slug) => ROUTES.resourcesPage.blogPost.replace(':slug', slug);
export const blogCategoryPath = (slug) => `${ROUTES.resourcesPage.blog}?category=${slug}#articles`;

/** Soft brand wash used as the cover of every post that has no featured image. */
const GENERIC_WASH = [
  'radial-gradient(45% 60% at 30% 25%, rgb(255 186 0 / 0.20), rgb(255 186 0 / 0))',
  'radial-gradient(55% 70% at 55% 95%, rgb(0 96 255 / 0.16), rgb(0 96 255 / 0))',
  'radial-gradient(45% 65% at 100% 45%, rgb(158 0 89 / 0.14), rgb(158 0 89 / 0))',
  '#f7f7f9',
].join(', ');

/**
 * Generic cover: the site's soft wash, a faint dot grid and the Acumeet mark. Same for every post
 * without a featured image, so nothing looks like a placeholder for a specific article.
 */
function GenericCover({ className }) {
  return (
    <div
      aria-hidden="true"
      style={{ background: GENERIC_WASH }}
      className={cn('relative flex w-full items-center justify-center overflow-hidden', className)}
    >
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: 'radial-gradient(rgb(10 10 11 / 0.10) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
          maskImage: 'radial-gradient(70% 70% at 50% 50%, #000 30%, transparent 100%)',
        }}
      />
      <img src={mark} alt="" className="relative w-[14%] min-w-[36px] max-w-[72px] opacity-90" />
    </div>
  );
}

/** Featured image from WordPress, or the generic cover. */
export function PostImage({ post, className, sizes, eager }) {
  if (!post.image) return <GenericCover className={className} />;
  return (
    <img
      src={post.image}
      srcSet={post.imageSrcSet}
      sizes={sizes}
      alt={post.imageAlt}
      loading={eager ? 'eager' : 'lazy'}
      className={cn('w-full object-cover', className)}
    />
  );
}

/** Author photo from WordPress; initials when there isn't one. */
export function Avatar({ author, size = 28 }) {
  const [failed, setFailed] = useState(false);
  const style = { width: size, height: size };
  if (author.avatar && !failed) {
    return (
      <img
        src={author.avatar}
        alt=""
        style={style}
        onError={() => setFailed(true)}
        className="shrink-0 rounded-full bg-[#f4f4f6] object-cover"
      />
    );
  }
  const initials = author.name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
  return (
    <span
      aria-hidden="true"
      style={{ ...style, fontSize: Math.round(size * 0.38) }}
      className="flex shrink-0 items-center justify-center rounded-full bg-ink-800 font-semibold text-white"
    >
      {initials}
    </span>
  );
}

export function Dot() {
  return <span aria-hidden="true" className="size-[3px] shrink-0 rounded-full bg-[#a1a1aa]" />;
}

/** Author · date · read time. */
export function Byline({ post, size = 28, className }) {
  return (
    <div className={cn('flex flex-wrap items-center gap-x-2 gap-y-1 leading-[1.5]', className)}>
      <Avatar author={post.author} size={size} />
      <span className="text-[13px] font-medium text-ink-900">{post.author.name}</span>
      <Dot />
      <time dateTime={post.date} className="font-mono text-[12px] text-ink-600">
        {formatDate(post.date)}
      </time>
      <Dot />
      <span className="font-mono text-[12px] text-ink-600">{post.minutes} min read</span>
    </div>
  );
}

/** Category label: plain magenta text, no pill, so it doesn't compete with the chips. */
function CategoryLabel({ post }) {
  const c = post.categories.find((x) => x.slug !== 'uncategorized');
  if (!c) return null;
  return <span className="text-[13px] font-medium text-brand-magenta">{c.name}</span>;
}

/**
 * Blog card: cover, category, title, two-line excerpt, byline. The whole card is one link.
 * The title is the link's accessible name.
 */
export function BlogCard({ post }) {
  return (
    <article className="group relative flex h-full flex-col">
      <div className="overflow-hidden rounded-[16px]">
        <PostImage
          post={post}
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="aspect-[8/5] transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-5 flex flex-1 flex-col gap-2.5">
        <CategoryLabel post={post} />
        <h3 className="text-[19px] font-medium leading-[1.35] tracking-[-0.01em] text-ink-900 transition-colors group-hover:text-brand-blue">
          <Link to={blogPostPath(post.slug)} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </h3>
        {post.excerpt && (
          <p className="line-clamp-2 text-[15px] leading-[1.55] text-ink-600">{post.excerpt}</p>
        )}
        <Byline post={post} size={24} className="mt-auto pt-3" />
      </div>
    </article>
  );
}

/** Large card: cover left, copy right (stacked below 1024px). */
export function FeaturedPost({ post, label = 'Featured' }) {
  return (
    <article className="group relative grid items-center gap-8 rounded-[24px] border border-[#ececf0] bg-surface-white p-4 transition-shadow hover:shadow-[0_12px_40px_-16px_rgba(10,10,11,0.18)] sm:p-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12">
      <div className="overflow-hidden rounded-[16px]">
        <PostImage
          post={post}
          eager
          sizes="(min-width: 1024px) 640px, 100vw"
          className="aspect-[8/5] transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-col gap-4 pb-2 lg:pb-0 lg:pr-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-pill bg-[#eef4ff] px-2.5 py-1 text-[12px] font-medium text-brand-blue">
            {label}
          </span>
          <CategoryLabel post={post} />
        </div>
        <h2 className="text-[26px] font-medium leading-[1.2] tracking-[-0.02em] text-ink-900 text-balance transition-colors group-hover:text-brand-blue lg:text-[34px]">
          <Link to={blogPostPath(post.slug)} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </h2>
        {post.excerpt && (
          <p className="line-clamp-3 text-[16px] leading-[1.6] text-ink-600 lg:text-[17px]">
            {post.excerpt}
          </p>
        )}
        <Byline post={post} size={32} className="mt-2" />
      </div>
    </article>
  );
}
