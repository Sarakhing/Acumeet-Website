import { createElement as h } from 'react';
import { ROUTES } from '@/constants/routes';
import SupportSearch from '../components/SupportSearch';
import {
  COLLECTIONS,
  articleByTitle,
  articlePath,
  collectionPath,
  findCollection,
} from '../help-center/data';
import overview from './overview';

/** Directory cards: each collection opens its own page at /help-center/{slug}. */
const cards = COLLECTIONS.map((c) => ({ ...c, to: collectionPath(c.slug) }));

/** A popular-articles group; articles open their page (or the collection if there is none). */
const popular = (slug, titles) => {
  const c = findCollection(slug);
  return {
    ...c,
    to: collectionPath(slug),
    articles: titles.map((title) => {
      const a = articleByTitle(title, slug);
      const row = c.rows.find((r) => r[0] === title);
      return {
        title,
        minutes: a?.minutes ?? row?.[2],
        to: a ? articlePath(a) : collectionPath(slug),
      };
    }),
  };
};

/**
 * Help Center overview (Figma "15.01 · Help Center", 392:73803). Stands alone at /help-center
 * (reached from the footer, the header menu and Help Center links), so the breadcrumb is
 * Home / Help Center. Same hero as the support overview.
 */
export default {
  breadcrumb: [{ label: 'Home', to: ROUTES.home }, { label: 'Help Center' }],

  // No request form on this page, so "submit a request" in search goes to the support form.
  hero: {
    ...overview.hero,
    lead: 'Search our guides and answers, or send a request to the support team.',
    primary: null,
    secondary: null,
    extra: h(SupportSearch, { contactHref: ROUTES.supportPage.ticket }),
  },

  sections: [
    { type: 'directory', id: 'collections', collections: cards },

    /** Popular articles (404:65902). */
    {
      type: 'popular',
      title: 'Popular articles',
      lead: 'What teams read most this month, grouped by collection.',
      viewAll: { label: 'Browse all collections', to: '#collections' },
      groups: [
        popular('getting-started', [
          'Create your Acumeet account',
          'Connect your calendar and set your preferences',
          'Sign in to Acumeet',
        ]),
        popular('meetings-and-capture', [
          'Find your upcoming and past meetings',
          'Choose which meetings Acumeet joins',
          'Add Acumeet to a meeting that has already started',
        ]),
        popular('security-and-privacy', [
          'Turn on redaction and choose compliance packs',
          'Review redactions after a meeting',
          'Store recordings in your own cloud (BYOS)',
        ]),
      ],
    },

    // "More ways to get help", as on the support overview.
    ...overview.sections.filter((s) => s.type === 'ways'),
  ],

  cta: overview.cta,
};
