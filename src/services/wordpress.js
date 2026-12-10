import DOMPurify from 'dompurify';

/**
 * Headless WordPress (acumeet.ai) via the public REST API, read-only and unauthenticated, so only
 * published posts come back. The WordPress CORS setup already allows browser requests from any
 * origin.
 * Base URL: VITE_WP_API_URL, e.g. https://acumeet.ai/wp-json/wp/v2.
 */
const WP_API = (import.meta.env.VITE_WP_API_URL || 'https://acumeet.ai/wp-json/wp/v2').replace(
  /\/$/,
  '',
);

export const BLOG_PAGE_SIZE = 9;

async function wpFetch(path, params = {}, signal) {
  const url = new URL(`${WP_API}${path}`);
  for (const [k, v] of Object.entries(params)) if (v != null) url.searchParams.set(k, v);
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`WordPress ${path} responded ${res.status}`);
  return {
    data: await res.json(),
    total: Number(res.headers.get('X-WP-Total') || 0),
    totalPages: Number(res.headers.get('X-WP-TotalPages') || 0),
  };
}

/** "&#8217;" → "’" and drops any tags (titles and excerpts come back as HTML). */
export function htmlToText(html = '') {
  if (!html) return '';
  return new DOMParser().parseFromString(html, 'text/html').body.textContent.trim();
}

const loose = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '');

/**
 * Post HTML → safe, design-friendly HTML. Only semantic tags survive, so Elementor/Gutenberg layout
 * wrappers (div/section/span with classes and inline styles) fall away and leave their content.
 * A leading heading that repeats the post title is dropped, since the page renders the title itself.
 */
function cleanContent(html, title) {
  const safe = DOMPurify.sanitize(html || '', {
    ALLOWED_TAGS: [
      'h2',
      'h3',
      'h4',
      'p',
      'br',
      'ul',
      'ol',
      'li',
      'a',
      'strong',
      'b',
      'em',
      'i',
      'u',
      'blockquote',
      'figure',
      'figcaption',
      'img',
      'table',
      'thead',
      'tbody',
      'tr',
      'th',
      'td',
      'code',
      'pre',
      'hr',
    ],
    ALLOWED_ATTR: ['href', 'src', 'alt', 'width', 'height', 'colspan', 'rowspan'],
  });
  const doc = new DOMParser().parseFromString(safe, 'text/html');
  const first = doc.body.querySelector('h1, h2, h3, h4');
  if (first && loose(first.textContent) === loose(title)) first.remove();
  // Empty paragraphs/headings left behind by builder markup.
  doc.body.querySelectorAll('p, h2, h3, h4').forEach((el) => {
    if (!el.textContent.trim() && !el.querySelector('img')) el.remove();
  });
  doc.body.querySelectorAll('a[href^="http"]').forEach((a) => {
    if (!a.href.startsWith(window.location.origin)) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
  });
  doc.body.querySelectorAll('img').forEach((img) => (img.loading = 'lazy'));
  // Ids on h2s for the "On this page" list.
  const used = new Set();
  const headings = [...doc.body.querySelectorAll('h2')].map((h) => {
    let id = slugify(h.textContent) || 'section';
    while (used.has(id)) id += '-2';
    used.add(id);
    h.id = id;
    return { id, text: h.textContent.trim() };
  });
  return { html: doc.body.innerHTML.trim(), headings };
}

export const slugify = (s = '') =>
  s
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Gravatar's grey silhouette means "no photo": ask for a 404 instead so the UI shows initials. */
const avatar = (urls) => urls?.['96']?.replace(/([?&])d=[^&]*/, '$1d=404') || null;

/** WordPress image sizes → srcset, smallest first. */
function srcSet(media) {
  const sizes = Object.values(media?.media_details?.sizes || {})
    .filter((s) => s.width >= 300 && s.source_url)
    .sort((a, b) => a.width - b.width);
  return sizes.length ? sizes.map((s) => `${s.source_url} ${s.width}w`).join(', ') : undefined;
}

/** WordPress post → the shape the site uses. */
function normalizePost(post) {
  const media = post._embedded?.['wp:featuredmedia']?.[0];
  const terms = (post._embedded?.['wp:term'] || []).flat();
  const term = (t) => ({ id: t.id, name: htmlToText(t.name), slug: t.slug });
  const categories = terms.filter((t) => t.taxonomy === 'category').map(term);
  const tags = terms.filter((t) => t.taxonomy === 'post_tag').map(term);
  const author = post._embedded?.author?.[0];
  const title = htmlToText(post.title?.rendered);
  const { html: content, headings } = cleanContent(post.content?.rendered, title);
  const words = htmlToText(content).split(/\s+/).filter(Boolean).length;
  const excerpt = htmlToText(post.excerpt?.rendered);
  return {
    id: post.id,
    slug: post.slug,
    title,
    // WordPress fills an empty excerpt from the body, which here is often just the title again.
    excerpt: loose(excerpt) === loose(title) ? '' : excerpt,
    content,
    headings,
    hasBody: words > 0,
    minutes: Math.max(1, Math.round(words / 220)),
    date: post.date,
    modified: post.modified,
    // Treated as edited only if changed a day or more after publishing.
    updated: new Date(post.modified) - new Date(post.date) >= 864e5 ? post.modified : null,
    author: {
      name: author?.name || 'Acumeet',
      bio: htmlToText(author?.description),
      avatar: avatar(author?.avatar_urls),
    },
    image: media?.source_url || null,
    imageSrcSet: srcSet(media),
    imageAlt: media?.alt_text || '',
    imageCaption: htmlToText(media?.caption?.rendered),
    categories,
    tags,
    link: post.link,
  };
}

/** One page of published posts, newest first. `category` is a WordPress category id. */
export async function getPosts(
  { page = 1, perPage = BLOG_PAGE_SIZE, category, exclude, search } = {},
  signal,
) {
  const { data, total, totalPages } = await wpFetch(
    '/posts',
    {
      _embed: 'author,wp:term,wp:featuredmedia',
      page,
      per_page: perPage,
      categories: category,
      exclude,
      search: search || undefined,
    },
    signal,
  );
  return { posts: data.map(normalizePost), total, totalPages };
}

export async function getPostBySlug(slug, signal) {
  const { data } = await wpFetch(
    '/posts',
    { slug, _embed: 'author,wp:term,wp:featuredmedia' },
    signal,
  );
  return data[0] ? normalizePost(data[0]) : null;
}

export async function getCategories(signal) {
  const { data } = await wpFetch(
    '/categories',
    { per_page: 100, _fields: 'id,name,slug,count' },
    signal,
  );
  return data.map((c) => ({ ...c, name: htmlToText(c.name) }));
}

/** "22 Sep 2026". */
export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
