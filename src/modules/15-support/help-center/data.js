import { ROUTES } from '@/constants/routes';
import { COLLECTIONS, ROW_DATES } from './collections';
import { ARTICLES as BASE } from './articles';
import { GUIDES } from './guides';

/** guides.js replaces any articles.js entry with the same collection and title. */
const key = (a) => `${a.collection}|${a.title}`;
const GUIDE_KEYS = new Set(GUIDES.map(key));
const ARTICLES = [...BASE.filter((a) => !GUIDE_KEYS.has(key(a))), ...GUIDES];

export { COLLECTIONS, ROW_DATES, ARTICLES };

/** URL slug for a title: "Turn on redaction (BYOS)" → "turn-on-redaction-byos". Matches the GIF names. */
export const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export const collectionPath = (slug) => `${ROUTES.helpCenter}/${slug}`;
export const articlePath = (a) => `${ROUTES.helpCenter}/${a.collection}/${slugify(a.title)}`;

export const findCollection = (slug) => COLLECTIONS.find((c) => c.slug === slug);

export const articlesIn = (slug) => ARTICLES.filter((a) => a.collection === slug);

export const findArticle = (collection, slug) =>
  ARTICLES.find((a) => a.collection === collection && slugify(a.title) === slug);

/** Article with this title, preferring the given collection (related lists cross collections). */
export const articleByTitle = (title, collection) =>
  ARTICLES.find((a) => a.title === title && a.collection === collection) ??
  ARTICLES.find((a) => a.title === title);

/** Ids for "On this page": one per '## Heading' block. */
export const headingId = (text) => slugify(text);
