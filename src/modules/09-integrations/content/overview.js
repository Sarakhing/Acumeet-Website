import { createElement as h } from 'react';
import { ROUTES } from '@/constants/routes';
import ToolOrbit from '../components/ToolOrbit';
import { INTEGRATION_KEYS, INTEGRATIONS } from './integrations';
import { CATEGORIES, TOOLS } from './tools';

const GUIDES = `${ROUTES.helpCenter}/integrations`;

/**
 * Integrations home (no Figma frame; replaces 09.01 from 2026-12-14). The one place to start for
 * anything about integrations: the tools, how connecting works, the nine topic pages and guides.
 */
export default {
  breadcrumb: [{ label: 'Home', to: ROUTES.home }, { label: 'Integrations' }],

  hero: {
    variant: 'centered',
    title: 'Connect Acumeet to the tools',
    accent: 'you already use',
    lead: 'Acumeet joins meetings from your calendar, then sends the summaries and action items to the places your team works.',
    primary: { label: 'Browse integrations', to: '#tools' },
    secondary: { label: 'Read the setup guides', to: GUIDES },
    visual: h(ToolOrbit),
    visualWidth: 1040,
    visualCompact: h(ToolOrbit, { compact: true }),
    visualCompactWidth: 520,
  },

  sections: [
    {
      type: 'tools',
      id: 'tools',
      title: 'Integrations you can',
      accent: 'use today',
      lead: 'Choose a tool to see what it does and how to connect it.',
      tools: TOOLS,
      categories: CATEGORIES,
    },
    {
      type: 'steps',
      title: 'How it works',
      lead: 'Connect once, and Acumeet takes care of the rest.',
      steps: [
        {
          title: 'Connect your calendar',
          body: 'Sign in with Google or Microsoft and approve access. Acumeet finds your upcoming meeting links.',
        },
        {
          title: 'Acumeet joins your meetings',
          body: 'It records and transcribes your Zoom, Teams and Google Meet calls, then writes the summary and action items.',
        },
        {
          title: 'Send work where it belongs',
          body: 'Share the summary in Slack, and push action items to Asana, Jira, Microsoft To Do or Google Tasks.',
        },
      ],
    },
    {
      type: 'index',
      title: 'Explore integrations',
      accent: 'by topic',
      lead: 'See how Acumeet fits with the systems your organisation runs on.',
      items: INTEGRATION_KEYS.map((k) => ({
        title: INTEGRATIONS[k].title,
        to: INTEGRATIONS[k].to,
        icon: INTEGRATIONS[k].icon,
      })),
    },
    {
      type: 'ways',
      title: 'Guides and documentation',
      lead: 'Step-by-step help for your team, and reference material for your developers.',
      items: [
        {
          icon: 'books',
          tone: 'blue',
          title: 'Setup guides',
          body: 'Connect calendars, meeting platforms, Slack and task tools, with screenshots for each step.',
          link: 'Open setup guides',
          to: GUIDES,
        },
        {
          icon: 'cpu',
          tone: 'purple',
          title: 'Integration guides for developers',
          body: 'Plan and build an integration between Acumeet and your own systems.',
          link: 'Read integration guides',
          to: ROUTES.developersPage.integrationGuides,
        },
        {
          icon: 'lightning',
          tone: 'green',
          title: 'API and webhooks',
          body: 'Use the API documentation to work with meeting data, and webhooks to react when something changes.',
          link: 'View API documentation',
          to: ROUTES.developersPage.apiDocumentation,
        },
      ],
    },
  ],

  faq: {
    title: 'Integration questions',
    defaultOpen: 0,
    items: [
      {
        q: 'Which calendars does Acumeet support?',
        a: 'Google Calendar and Outlook Calendar (Microsoft 365). Each account connects to one calendar. To switch, reconnect with the other account.',
      },
      {
        q: 'Do I need an administrator to connect a tool?',
        a: 'Sometimes. Slack may ask for permission to install apps, and Microsoft 365 organisations may need an administrator to approve Acumeet. The setup guides explain what to ask for.',
      },
      {
        q: 'Are action items sent to my task tool automatically?',
        a: 'Acumeet finds the action items, and the meeting host reviews them first. They then choose the tool and the project or list to send each one to.',
      },
      {
        q: 'Can we keep recordings in our own storage?',
        a: 'Yes, on enterprise accounts. You can use Amazon S3, Google Cloud Storage or Azure Blob Storage.',
      },
      {
        q: 'Can I disconnect a tool later?',
        a: 'Yes. Open Integrations in Acumeet and select Disconnect. You can reconnect at any time.',
      },
    ],
  },

  cta: {
    title: 'Need a tool that isn’t listed?',
    lead: 'Tell us what your team uses and what you want to connect.',
    primary: { label: 'Contact sales', to: ROUTES.contactSales },
    secondary: { label: 'Contact support', to: ROUTES.support },
  },
};
