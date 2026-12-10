import { ROUTES } from '@/constants/routes';
import { link, listing, resBreadcrumb, resCta } from './resources';

/** listing() config + rows → a `blog` section that fetches WordPress and keeps the rows as fallback. */
const blogListing = (opts, rows, linkLabel) => {
  const { items, ...rest } = listing(opts, rows, linkLabel);
  return { ...rest, type: 'blog', link: linkLabel, fallback: items };
};

const TITLE = 'Ideas for better meetings and better decisions';

/** 13.02 · Blog (Figma 49:138510). No related row in Figma. */
export default {
  breadcrumb: resBreadcrumb('Blog'),

  /** 01 · Hero: centred copy, no visual cards. */
  hero: {
    variant: 'centered',
    pattern: 'hairlines',
    titleSize: 62,
    leadSize: 19,
    copyWidth: 980,
    secondaryStyle: 'link',
    eyebrow: 'Blog',
    title: 'Ideas for better meetings and',
    accent: 'better decisions',
    lead: 'Perspectives on enterprise AI, meeting intelligence, security and compliance.',
    primary: link('Read latest articles', '#articles'),
    secondary: link('Browse categories', ROUTES.resourcesPage.blogCategories),
  },

  sections: [
    /**
     * 02 · Listing (49:138604): live WordPress posts (BlogListing), with Figma's rows below as the
     * fallback if WordPress can't be reached or has no posts.
     */
    blogListing(
      {
        id: 'articles',
        chips: [
          'All',
          'Product',
          'AI',
          'Meeting Intelligence',
          'Security',
          'Compliance',
          'Enterprise Technology',
          'Industry Insights',
        ],
        more: 'Load more articles',
      },
      [
        [
          '6 min read  |  George Okoro',
          'What a credit committee record should capture',
          ['Meeting Intelligence', 'Industry Insights'],
        ],
        [
          '5 min read  |  Rachel Falade',
          'Redaction before storage: why timing matters',
          ['Security', 'Product'],
        ],
        [
          '4 min read  |  Sarah King',
          'Five signs your meeting actions are going missing',
          ['Meeting Intelligence'],
        ],
        [
          '7 min read  |  Ogonna Williams',
          'Responsible AI in regulated meetings',
          ['AI', 'Compliance'],
        ],
        [
          '5 min read  |  Faith Adeola',
          'From transcript to decision log',
          ['Product', 'Meeting Intelligence'],
        ],
        [
          '8 min read  |  George Okoro',
          'Data residency questions to ask any AI vendor',
          ['Security', 'Enterprise Technology'],
        ],
      ],
      'Read more',
    ),
  ],

  cta: resCta(TITLE),
};
