import { createElement as h } from 'react';
import { ROUTES } from '@/constants/routes';
import SupportSearch from '../components/SupportSearch';
import overview from './overview';

const S = ROUTES.supportPage;

/**
 * Help Center collections (Figma "Directory · Help center", 392:73955). Each opens the support page
 * that covers it. `count` is the article count on the header chip, as in the design.
 */
const COLLECTIONS = [
  {
    key: 'getting-started',
    title: 'Getting started',
    body: 'Set up your workspace, connect your calendar and capture your first meeting in about ten minutes.',
    to: S.gettingStarted,
    icon: 'lightning',
    tint: 'amber',
    visual: 'dots',
    count: 14,
  },
  {
    key: 'meetings',
    title: 'Meetings and capture',
    body: 'How Acumeet joins Teams, Zoom and Google Meet calls, records them, and handles uploads.',
    to: S.featureGuides,
    icon: 'video-camera',
    tint: 'blue',
    visual: 'bars',
    count: 22,
  },
  {
    key: 'transcripts',
    title: 'Transcripts and summaries',
    body: 'Speaker-labelled transcripts, summary templates, decisions and highlights after every call.',
    to: S.featureGuides,
    icon: 'file-text',
    tint: 'pink',
    visual: 'rings',
    count: 18,
  },
  {
    key: 'atlas',
    title: 'Atlas',
    body: 'Ask questions across past meetings and get answers with sources you can open and check.',
    to: S.featureGuides,
    icon: 'sparkle',
    tint: 'pink',
    visual: 'dots',
    count: 11,
  },
  {
    key: 'action-items',
    title: 'Action items and analytics',
    body: 'Track owners and due dates, push tasks to Jira or Asana, and read engagement trends.',
    to: S.featureGuides,
    icon: 'list-checks',
    tint: 'green',
    visual: 'drift',
    count: 16,
  },
  {
    key: 'integrations',
    title: 'Integrations',
    body: 'Connect calendars, video platforms, CRMs and project tools, and keep everything in sync.',
    to: ROUTES.developersPage.integrationGuides,
    icon: 'plugs-connected',
    tint: 'peach',
    visual: 'bars',
    count: 24,
  },
  {
    key: 'administration',
    title: 'Administration',
    body: 'Manage members, roles, SSO, auto-join rules and workspace settings as an admin.',
    to: S.administration,
    icon: 'users-three',
    tint: 'blue',
    visual: 'rings',
    count: 19,
  },
  {
    key: 'security',
    title: 'Security and privacy',
    body: 'Encryption, redaction, retention, BYOK and exactly how your meeting data is handled.',
    to: S.security,
    icon: 'shield-check',
    tint: 'pink',
    visual: 'rings',
    count: 21,
  },
  {
    key: 'billing',
    title: 'Billing and plans',
    body: 'Plans, meeting minutes, invoices, add-ons and how storage usage is counted.',
    to: S.billing,
    icon: 'storefront',
    tint: 'green',
    visual: 'dots',
    count: 12,
  },
  {
    key: 'troubleshooting',
    title: 'Troubleshooting',
    body: 'Fix capture failures, missing transcripts, calendar sync issues and sign-in problems.',
    to: S.troubleshooting,
    icon: 'wrench',
    tint: 'peach',
    visual: 'drift',
    count: 27,
  },
  {
    key: 'faqs',
    title: 'FAQs',
    body: 'Quick answers to the questions teams ask most in their first few weeks with Acumeet.',
    to: S.faqs,
    icon: 'lifebuoy',
    tint: 'peach',
    visual: 'rings',
    count: 30,
  },
  {
    key: 'developers',
    title: 'Developers and API',
    body: 'REST API, webhooks and authentication for building on top of Acumeet.',
    to: ROUTES.developers,
    icon: 'cpu',
    tint: 'dark',
    visual: 'dots',
    count: 9,
  },
];

const byKey = Object.fromEntries(COLLECTIONS.map((c) => [c.key, c]));
const popular = (key, articles) => ({ ...byKey[key], articles });

/** 15.02 · Help Center (Figma "15.01 · Help Center", 392:73803). Same hero as the support overview. */
export default {
  breadcrumb: [
    { label: 'Home', to: ROUTES.home },
    { label: 'Support overview', to: S.overview },
    { label: 'Help Center' },
  ],

  // No request form on this page, so "submit a request" in search goes to the overview's form.
  hero: { ...overview.hero, extra: h(SupportSearch, { contactHref: `${S.overview}#ticket` }) },

  sections: [
    { type: 'directory', id: 'collections', collections: COLLECTIONS },

    /** Popular articles (404:65902). Articles open their collection's page. */
    {
      type: 'popular',
      title: 'Popular articles',
      lead: 'What teams read most this month, grouped by collection.',
      viewAll: { label: 'Browse all collections', to: '#collections' },
      groups: [
        popular('getting-started', [
          { title: 'Create your Acumeet account', minutes: 3 },
          { title: 'Connect your calendar and set your preferences', minutes: 4 },
          { title: 'Sign in to Acumeet', minutes: 2 },
        ]),
        popular('meetings', [
          { title: 'Find your upcoming and past meetings', minutes: 3 },
          { title: 'Choose which meetings Acumeet joins', minutes: 3 },
          { title: 'Add Acumeet to a meeting that has already started', minutes: 2 },
        ]),
        popular('security', [
          { title: 'Turn on redaction and choose compliance packs', minutes: 4 },
          { title: 'Review redactions after a meeting', minutes: 4 },
          { title: 'Store recordings in your own cloud (BYOS)', minutes: 5 },
        ]),
      ],
    },

    // "More ways to get help", as on the support overview.
    ...overview.sections.filter((s) => s.type === 'ways'),
  ],

  cta: overview.cta,
};
