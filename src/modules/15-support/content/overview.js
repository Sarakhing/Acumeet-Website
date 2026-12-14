import { ROUTES } from '@/constants/routes';
import { collectionPath } from '../help-center/data';
import { DEMO } from './support';

const S = ROUTES.supportPage;

/** 15.01 · Support Overview (Figma 49:167033). */
export default {
  breadcrumb: [{ label: 'Home', to: ROUTES.home }, { label: 'Support overview' }],

  /** 01 · Hero: centred copy. Search lives in the Help Center. */
  hero: {
    variant: 'centered',
    eyebrow: 'Support',
    title: 'How can we',
    accent: 'help?',
    lead: 'Send a request to our support team, or find a quick answer in our guides.',
    primary: { label: 'Submit a request', to: S.ticket },
    secondary: { label: 'Browse the Help Center', to: ROUTES.helpCenter },
  },

  sections: [
    /** Index · Start with the answer that gets you moving (49:167121). */
    {
      type: 'index',
      title: 'Start with the answer that gets',
      accent: 'you moving',
      items: [
        [
          'Getting started',
          'Set up Acumeet and connect your first meeting platform.',
          collectionPath('getting-started'),
        ],
        [
          'Feature guides',
          'Learn transcription, summaries, action items, speaker recognition, Redaction AI and Atlas.',
          collectionPath('advanced-features'),
        ],
        [
          'Integration guides',
          'Connect Acumeet to your meeting and work tools.',
          collectionPath('integrations'),
        ],
        [
          'Admin and security',
          'Manage users, access and enterprise controls.',
          collectionPath('teams-and-workspaces'),
        ],
        ['Billing', 'Plans, invoices and account questions.', collectionPath('billing-and-plans')],
        [
          'FAQs and troubleshooting',
          'Quick answers and fixes for common issues.',
          collectionPath('faqs'),
        ],
        [
          'Documentation',
          'Product documentation for features, workflows and administration.',
          ROUTES.resourcesPage.documentation,
        ],
      ].map(([title, body, to]) => ({ title, body, to, link: to ? 'Explore' : undefined })),
    },

    /** 03 · Support request form (49:167207). */
    {
      type: 'form',
      variant: 'panel',
      id: 'ticket',
      title: 'Submit a support request',
      lead: 'Complete the form and our team will follow up by email.',
      aside: {
        title: 'Talk to our support team',
        lead: 'If the guides have not resolved your issue, send us the details. Our support specialists review every request and respond by email.',
      },
    },

    /** More ways to get help: three link cards (ticket status opens the modal). */
    {
      type: 'ways',
      title: 'More ways to get help',
      lead: 'Follow up on a request, find the right level of support for your team or catch up on what is new.',
      items: [
        {
          icon: 'list-checks',
          tone: 'blue',
          title: 'Ticket status',
          body: 'Track the progress of a request you have already submitted and see the latest update from our team.',
          when: 'Have your ticket reference ready. You will find it in your confirmation email.',
          link: 'Check ticket status',
          to: S.ticketStatus,
        },
        {
          icon: 'lifebuoy',
          tone: 'purple',
          title: 'Support plans',
          body: 'See the support included with each Acumeet plan, from guides and email support to a dedicated Customer Success Manager.',
          when: 'Useful when your organisation needs priority support or a named contact.',
          link: 'Compare support plans',
          to: S.supportPlans,
        },
        {
          icon: 'sparkle',
          tone: 'green',
          title: 'Product updates',
          body: 'Read about the latest features, improvements and fixes, so you know what has changed in Acumeet.',
          when: 'Check here if something looks different from the last time you used it.',
          link: 'See product updates',
          to: ROUTES.resourcesPage.productUpdates,
        },
      ],
    },
  ],

  cta: {
    title: 'Rolling Acumeet out across your organisation?',
    lead: 'Our team can help with onboarding, administration and enterprise deployment, and help you choose the support plan that fits.',
    primary: DEMO,
    secondary: { label: 'Compare support plans', to: S.supportPlans },
  },
};
