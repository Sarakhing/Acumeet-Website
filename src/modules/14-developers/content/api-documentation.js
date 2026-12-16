import { createElement as h } from 'react';
import { CodePanel } from '../components/panels';
import { CONTACT, docsPage } from './developers';

/** 14.03 · API Documentation (Figma 49:156617). */
export default docsPage('apiDocumentation', {
  eyebrow: 'Documentation',
  lead: 'Use Acumeet’s API documentation to understand prerequisites, access setup, request structure, responses, errors, and implementation practices. The documentation is updated alongside each release.',
  primary: CONTACT('Open API Documentation'),
  secondary: CONTACT('Contact the developer team'),
  panel: h(CodePanel, {
    title: 'quickstart',
    width: 500,
    code: '# List your recorded meetings\n\ncurl https://api.acumeet.ai/v1/meetings \\\n  -H "Authorization: Bearer $ACUMEET_API_KEY"\n\n// response\n\n{\n  "data": [{\n    "id": "mtg_8f2c",\n    "title": "Weekly Stand-up Call",\n    "participants": 9\n  }]\n}',
  }),
  sections: [
    [
      'Start with the quickstart',
      'The quickstart covers prerequisites, how to request access, how to store credentials safely, and a short working example you can run in a test environment.',
    ],
    [
      'Understand requests and responses',
      'Each operation lists its method, path, required permissions, parameters, request and response schemas, common errors, pagination and limits.',
    ],
    [
      'Build and troubleshoot confidently',
      'Find examples for common workflows, help with interpreting errors, versioning and deprecation policies, and a way to report documentation issues.',
    ],
  ],
  points: [
    'Examples you can run against a test environment.',
    'Required fields, optional fields and permissions clearly labelled.',
    'Common errors with safe troubleshooting steps.',
  ],
  related: ['authentication', 'restApis', 'apiReference'],
  faq: [
    [
      'Where are API examples?',
      'Examples are in the API documentation and are kept up to date with the current API version.',
    ],
    [
      'Is there a sandbox or test environment?',
      'Talk to our team about test environment access for your organisation.',
    ],
    [
      'How do I report a documentation issue?',
      'Contact our support team with the page and the issue, and we will correct it.',
    ],
  ],
});
