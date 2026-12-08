import { createElement as h } from 'react';
import { ROUTES } from '@/constants/routes';
import SupportSearch from '../components/SupportSearch';
import { DEMO } from './support';

const S = ROUTES.supportPage;

/** 15.01 · Support Overview (Figma 49:167033). Also 15.02 Help Center. */
export default {
  breadcrumb: [{ label: 'Home', to: ROUTES.home }, { label: 'Support overview' }],

  /** 01 · Hero: centred copy with live search over the support guides and FAQs. */
  hero: {
    variant: 'centered',
    eyebrow: 'Support',
    title: 'How can we',
    accent: 'help?',
    lead: 'Search our guides and answers, or send a request to the support team.',
    primary: null,
    secondary: null,
    extra: h(SupportSearch, { contactHref: '#ticket' }),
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
          S.gettingStarted,
        ],
        [
          'Feature guides',
          'Learn transcription, summaries, action items, speaker recognition, Redaction AI and Atlas.',
          S.featureGuides,
        ],
        [
          'Integration guides',
          'Connect Acumeet to your meeting and work tools.',
          ROUTES.developersPage.integrationGuides,
        ],
        ['Admin and security', 'Manage users, access and enterprise controls.', S.administration],
        ['Billing', 'Plans, invoices and account questions.', S.billing],
        ['FAQs and troubleshooting', 'Quick answers and fixes for common issues.', S.faqs],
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
        points: [
          [
            'Describe the issue clearly',
            'Tell us what you were trying to do, what happened instead and when it started.',
          ],
          [
            'Use your work email',
            'This lets us find your workspace and reply to the right account.',
          ],
          [
            'Attach supporting files',
            'Screenshots, error messages or logs help us resolve your request faster.',
          ],
        ],
      },
    },

    /** More ways to get help: three link cards. */
    {
      type: 'ways',
      title: 'More ways to get help',
      lead: 'Follow up on a request, check platform availability or find the right level of support for your team.',
      items: [
        {
          icon: 'ticket',
          title: 'Ticket status',
          body: 'Track the progress of a request you have already submitted and see the latest update from our team.',
          when: 'Have your ticket reference ready. You will find it in your confirmation email.',
          link: 'Check ticket status',
          to: S.ticketStatus,
        },
        {
          icon: 'status',
          title: 'Service status',
          body: 'See current availability across Acumeet services, along with active incidents and scheduled maintenance.',
          when: 'Check here first if Acumeet is slow or unavailable.',
          link: 'View service status',
          to: S.serviceStatus,
        },
        {
          icon: 'plans',
          title: 'Support plans',
          body: 'Compare response times, support channels and dedicated assistance across our support plans.',
          when: 'Useful when your organisation needs faster response times or a named contact.',
          link: 'Compare support plans',
          to: S.supportPlans,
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
