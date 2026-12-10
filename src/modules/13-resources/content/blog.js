import { ROUTES } from '@/constants/routes';
import { link, resBreadcrumb, resCta } from './resources';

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
    /** Featured: WordPress sticky posts, or the newest post (BlogFeatured). */
    { type: 'blogFeatured', title: 'Featured' },
    /** 02 · Listing (49:138604): every WordPress post with filters, search and Load more. */
    {
      type: 'blog',
      id: 'articles',
      title: 'All articles',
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
  ],

  cta: resCta(TITLE),
};
