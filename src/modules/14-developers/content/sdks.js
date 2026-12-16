import { createElement as h } from 'react';
import { ChecklistPanel } from '../components/panels';
import { CONTACT, docsPage } from './developers';

/** 14.08 · SDKs (Figma 49:157482). */
export default docsPage('sdks', {
  eyebrow: 'Software development kits',
  lead: 'SDKs can make integration easier by packaging common API interactions for a particular language or platform. Ask our team which official SDKs are available, which versions they support and how they are maintained.',
  primary: CONTACT('View available SDKs'),
  secondary: CONTACT('Request SDK information'),
  panel: h(ChecklistPanel, {
    title: 'Before adopting an SDK',
    lead: 'Verify that it is:',
    checks: [
      'Published or endorsed by Acumeet',
      'Linked to its repository or package source',
      'Clear on supported languages, versions and dependencies',
      'Clear on release status',
    ],
  }),
  sections: [
    [
      'Choose an officially supported package',
      'Before adopting an SDK, verify that it is published or endorsed by Acumeet, identify its repository or package source, and review supported languages, versions, dependencies, and release status.',
    ],
    [
      'Understand what the SDK covers',
      'Check which API operations are supported, how authentication is configured, how errors are surfaced, and whether retries, pagination, or type definitions are provided.',
    ],
    [
      'Keep dependencies maintained',
      'Review release notes and security advisories, pin versions appropriately, and plan updates when API versions or SDK dependencies change.',
    ],
  ],
  points: [
    'Use only SDKs that Acumeet publishes or endorses.',
    'Install from the official repository or package source.',
    'Check compatibility, installation steps and maintenance status.',
  ],
  related: ['apiDocumentation', 'apiReference'],
  faq: [
    [
      'Which languages are supported?',
      'Talk to our team for the current list of official SDKs. A community package does not mean a language is officially supported.',
    ],
    [
      'Are community SDKs official?',
      'No. An SDK is official only when Acumeet maintains or has approved it.',
    ],
    [
      'How do I report an SDK issue?',
      'Contact our support team with the SDK name, version and a description of the issue.',
    ],
  ],
});
