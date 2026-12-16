import { createElement as h } from 'react';
import { LinksPanel } from '../components/panels';
import { CONTACT, docsPage } from './developers';

/** 14.10 · Developer Resources (Figma 49:157905). */
export default docsPage('resources', {
  eyebrow: 'Developer resources',
  lead: 'Find the technical materials, examples and support channels you need to evaluate and maintain an Acumeet integration, all in one place.',
  primary: { label: 'Explore developer resources', to: '#key-points' },
  secondary: CONTACT('Contact Acumeet'),
  panel: h(LinksPanel, {
    title: 'Developer resources',
    subtitle: 'Core technical resources',
    links: [
      'API Documentation',
      'Authentication',
      'REST APIs',
      'Webhooks',
      'Integration Guides',
      'SDKs',
      'API Reference',
    ],
  }),
  sections: [
    [
      'Core technical resources',
      'Go straight to API documentation, authentication, REST APIs, webhooks, integration guides, SDKs and the API reference.',
    ],
    [
      'Release and change information',
      'Keep up with API version changes, deprecation notices and service announcements for developers.',
    ],
    [
      'Support and contribution',
      'Ask technical questions, report documentation problems, request a guide or report an issue through our support team.',
    ],
  ],
  points: [
    'Kept current, with stale links removed.',
    'Official resources clearly separated from third-party material.',
    'A clear route to developer support.',
  ],
  related: [
    'api',
    'apiDocumentation',
    'authentication',
    'restApis',
    'webhooks',
    'integrationGuides',
    'sdks',
    'apiReference',
  ],
  faq: [
    [
      'Where can I get help?',
      'Contact the Acumeet team for access and integration questions.',
    ],
    [
      'Are release notes available?',
      'Talk to our team about API release notes and change notifications.',
    ],
    [
      'Can external developers contribute?',
      'Not at the moment. Send suggestions to our team and we will review them.',
    ],
  ],
});
