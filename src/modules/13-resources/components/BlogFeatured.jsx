import { useEffect, useState } from 'react';
import Container from '@/components/ui/Container';
import { getPosts } from '@/services/wordpress';
import { BlogCard, FeaturedPost } from './BlogCard';

/**
 * "Featured" section above the blog directory. Shows the posts marked "Stick to the top of the
 * blog" in WordPress (up to 3), newest first: the first as the large card, the others as cards
 * below. With no sticky posts it features the newest post. Hidden if WordPress can't be reached.
 */
export default function BlogFeatured({ id = 'featured', title = 'Featured' }) {
  const [state, setState] = useState({ loading: true, posts: [] });

  useEffect(() => {
    const ctrl = new AbortController();
    (async () => {
      let { posts } = await getPosts({ perPage: 3, sticky: true }, ctrl.signal);
      if (!posts.length) posts = (await getPosts({ perPage: 1 }, ctrl.signal)).posts;
      setState({ loading: false, posts });
    })().catch((e) => e.name !== 'AbortError' && setState({ loading: false, posts: [] }));
    return () => ctrl.abort();
  }, []);

  if (!state.loading && !state.posts.length) return null;
  const [lead, ...others] = state.posts;
  const bar = 'animate-pulse rounded bg-[#f4f4f6]';

  return (
    <section id={id} className="scroll-mt-20 bg-surface-white pt-16 lg:pt-[72px]">
      <Container className="flex flex-col gap-8">
        <h2 className="text-[28px] font-medium leading-[1.2] tracking-[-0.02em] text-ink-900 lg:text-[36px]">
          {title}
        </h2>
        {state.loading ? (
          <div
            aria-busy="true"
            aria-label="Loading featured articles"
            className="grid gap-8 rounded-[24px] border border-[#ececf0] p-4 sm:p-6 lg:grid-cols-[1.15fr_1fr]"
          >
            <div className={`aspect-[8/5] rounded-[16px] ${bar}`} />
            <div className="flex flex-col justify-center gap-4">
              <div className={`h-4 w-24 ${bar}`} />
              <div className={`h-8 w-11/12 ${bar}`} />
              <div className={`h-8 w-2/3 ${bar}`} />
              <div className={`h-4 w-40 ${bar}`} />
            </div>
          </div>
        ) : (
          <>
            <FeaturedPost post={lead} />
            {others.length > 0 && (
              <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2">
                {others.map((p) => (
                  <li key={p.id}>
                    <BlogCard post={p} />
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </Container>
    </section>
  );
}
