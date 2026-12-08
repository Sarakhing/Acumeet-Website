import { ROUTES } from '@/constants/routes';

/**
 * Client-side search over the Support section. The index is built on first use from the same
 * content modules the support routes load (so it adds no extra download beyond those pages):
 * each page (title, eyebrow, lead), its section headings and cards, and every FAQ.
 */
const S = ROUTES.supportPage;
const PAGES = [
  [ROUTES.helpCenter, () => import('./content/help-center')],
  [S.gettingStarted, () => import('./content/getting-started')],
  [S.featureGuides, () => import('./content/feature-guides')],
  [S.administration, () => import('./content/administration')],
  [S.billing, () => import('./content/billing')],
  [S.security, () => import('./content/security')],
  [S.troubleshooting, () => import('./content/troubleshooting')],
  [S.faqs, () => import('./content/faqs')],
  [S.contact, () => import('./content/contact')],
  [S.raiseTicket, () => import('./content/raise-ticket')],
];

const str = (v) => (typeof v === 'string' ? v.trim() : '');
const join = (...parts) => parts.map(str).filter(Boolean).join(' ');
const pageName = (c) => {
  const crumb = c.breadcrumb?.at?.(-1)?.label;
  return str(crumb) || join(c.hero?.title, c.hero?.accent);
};

function entriesFor(to, c) {
  const page = pageName(c);
  const out = [
    {
      kind: 'Page',
      title: page,
      text: str(c.hero?.lead) || join(c.hero?.title, c.hero?.accent),
      // Matched but not shown: the hero heading often repeats the page name.
      keys: join(c.hero?.eyebrow, c.hero?.title, c.hero?.accent),
      to,
      page,
    },
  ];
  // Section headings and any cards/tabs/items with a title and some text.
  const walk = (node, depth = 0) => {
    if (!node || typeof node !== 'object' || depth > 4) return;
    if (Array.isArray(node)) return node.forEach((n) => walk(n, depth + 1));
    if (node.$$typeof) return; // React element
    const title = join(node.title, node.accent);
    const text = join(node.lead, node.body, node.description, node.tagline);
    if (title && text && title !== page) {
      out.push({ kind: 'Guide', title, text, to: str(node.to) || to, page });
    }
    for (const [k, v] of Object.entries(node)) {
      if (k !== 'faq' && v && typeof v === 'object') walk(v, depth + 1);
    }
  };
  walk(c.sections);
  for (const { q, a } of c.faq?.items ?? []) {
    if (str(q)) out.push({ kind: 'FAQ', title: str(q), text: str(a), to: `${to}#faq`, page });
  }
  return out;
}

/** Every Help Center article, with its headings and text as hidden match keys. */
const helpArticles = () =>
  import('./help-center/data').then(({ ARTICLES, articlePath, findCollection }) =>
    ARTICLES.map((a) => ({
      kind: 'Article',
      title: a.title,
      text: a.lead,
      keys: a.body
        .map((b) =>
          typeof b === 'string' ? b.replace(/^## /, '') : (b.steps ?? [b.note]).join(' '),
        )
        .join(' '),
      to: articlePath(a),
      page: findCollection(a.collection)?.title ?? 'Help Center',
    })),
  );

let index;
export function loadSupportIndex() {
  index ??= Promise.all([
    helpArticles().catch(() => []),
    ...PAGES.map(([to, load]) =>
      load()
        .then((m) => entriesFor(to, m.default ?? {}))
        .catch(() => []),
    ),
  ]).then((lists) => {
    const seen = new Set();
    return lists.flat().filter((e) => {
      const key = `${e.kind}|${e.title}|${e.to}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  });
  return index;
}

/** Ranks entries for a query: every word must appear; title hits and whole words score higher. */
export function searchSupport(entries, query, limit = 6) {
  const words = query
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w.length > 1);
  if (!words.length) return [];
  return entries
    .map((e) => {
      const title = e.title.toLowerCase();
      const text = join(e.text, e.keys).toLowerCase();
      let score = 0;
      for (const w of words) {
        const inTitle = title.includes(w);
        if (!inTitle && !text.includes(w)) return null;
        score += inTitle ? 3 : 1;
        if (new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(title)) score += 1;
      }
      if (title.includes(query.toLowerCase().trim())) score += 4;
      if (e.kind === 'FAQ') score += 0.5;
      return { ...e, score };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
