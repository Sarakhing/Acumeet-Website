import { createElement as h } from 'react';
import { EventPanel } from '../components/panels';
import { CONTACT, docsPage } from './developers';

/** 14.06 · Webhooks (Figma 49:157036). */
export default docsPage('webhooks', {
  eyebrow: 'Event-driven integrations',
  lead: 'Webhooks notify your application when defined events occur, so you can trigger downstream workflows. The webhook documentation covers event types, delivery and security.',
  primary: CONTACT('Explore webhook support'),
  secondary: CONTACT('Discuss event-driven workflows'),
  panel: h(EventPanel),
  sections: [
    [
      'Choose the events your workflow needs',
      'Start by identifying the event that should trigger your process and the minimum information required to respond. Check the event is available and review its payload.',
    ],
    [
      'Verify incoming notifications',
      'Implement the verification method documented by Acumeet before trusting a webhook request. Keep secrets protected and reject requests that fail verification.',
    ],
    [
      'Handle delivery and retries',
      'Design handlers to be resilient to duplicate, delayed, or out-of-order notifications unless the documented contract guarantees otherwise. Check timeout, retry, ordering and replay behaviour in the documentation.',
    ],
    [
      'Monitor and recover',
      'Record delivery outcomes without logging sensitive payloads unnecessarily. Establish alerting, failure handling, and a recovery process that matches the supported webhook model.',
    ],
  ],
  points: [
    'Verify event types and payload schemas before development.',
    'Design for duplicate delivery unless documented otherwise.',
    'Check retries, ordering, signature verification and replay support.',
  ],
  related: ['apiDocumentation', 'authentication', 'integrationGuides'],
  faq: [
    [
      'Which webhook events are available?',
      'The webhook documentation lists the available events and their payloads.',
    ],
    [
      'Are webhook requests signed?',
      'The webhook documentation explains how to verify that requests come from Acumeet.',
    ],
    [
      'Are events guaranteed to arrive in order?',
      'Not necessarily. Build your handler to cope with duplicate or out-of-order events, and check the delivery guarantees in the documentation.',
    ],
    [
      'Can failed events be replayed?',
      'Talk to our team about redelivery options for failed events.',
    ],
  ],
});
