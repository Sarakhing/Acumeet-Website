import { createElement as h } from 'react';
import { StepsPanel } from '../components/panels';
import { CONTACT, docsPage } from './developers';

/** 14.07 · Integration Guides (Figma 49:157258). */
export default docsPage('integrationGuides', {
  eyebrow: 'Step-by-step guides',
  lead: 'Use task-focused guides to move from a defined business workflow to a tested integration. Each guide lists prerequisites, permissions, tested steps, sample requests, expected results and troubleshooting advice.',
  primary: CONTACT('Browse integration guides'),
  secondary: CONTACT('Suggest a guide'),
  panel: h(StepsPanel, {
    title: 'Guides organised by outcome',
    steps: [
      'Connecting a supported system',
      'Retrieving supported meeting outputs',
      'Responding to events',
      'Sending approved information to another workflow',
    ],
  }),
  sections: [
    [
      'Guides organised by outcome',
      'Guides are organised around what you want to achieve, such as connecting a supported system, retrieving meeting outputs, responding to events or sending information to another workflow.',
    ],
    [
      'Clear prerequisites and tested steps',
      'Each guide sets out the access, configuration, scopes, dependencies and environment setup you need, and the expected result at each key step.',
    ],
    [
      'Troubleshoot common issues',
      'Get help with authentication and permission failures, validation errors, rate limits, configuration mistakes, and a clear path to support.',
    ],
  ],
  points: [
    'One guide per practical task.',
    'Code samples tested against the current API.',
    'Examples that are secure, minimal and easy to adapt.',
  ],
  related: ['apiDocumentation', 'restApis', 'webhooks', 'sdks'],
  faq: [
    [
      'Which integrations are covered?',
      'Guides cover the integrations and API workflows Acumeet currently supports.',
    ],
    [
      'Can I request a new guide?',
      'Yes—contact the Acumeet team with the workflow and technical questions you need the guide to address.',
    ],
    [
      'Are code examples production-ready?',
      'Each example says whether it is illustrative or production-ready. Review and test any code before using it in production.',
    ],
  ],
});
