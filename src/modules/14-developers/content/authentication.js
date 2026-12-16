import { createElement as h } from 'react';
import { HeadersPanel } from '../components/panels';
import { CONTACT, docsPage } from './developers';

const CHECKS = [
  'Use the documented authentication flows.',
  'Never embed server credentials in browser or mobile client code.',
  'Check scopes, token lifetimes, rotation and revocation.',
];

/** 14.04 · Authentication (Figma 49:156820). */
export default docsPage('authentication', {
  eyebrow: 'Secure API access',
  lead: 'Authentication establishes which application or user is making a request; authorisation determines what that identity is allowed to access. Follow Acumeet’s authentication instructions before you integrate.',
  primary: CONTACT('Review authentication requirements'),
  secondary: CONTACT('Request API access'),
  panel: h(HeadersPanel, {
    code: 'GET /meetings HTTP/1.1\nHost: api.acumeet.ai\nAuthorization: Bearer $ACUMEET_API_KEY',
    checks: CHECKS,
  }),
  sections: [
    [
      'Use the supported authentication method',
      'Acumeet’s API documentation sets out the supported method, such as API keys, and how to use it.',
    ],
    [
      'Protect credentials',
      'Keep secrets out of source code, public repositories, client-side bundles, logs, screenshots, and ordinary messages. Use a secrets manager, restrict access, and rotate or revoke credentials when required.',
    ],
    [
      'Apply least privilege',
      'Grant the narrowest scope and permissions required for the integration. Separate development and production credentials where supported, and review access when responsibilities change.',
    ],
    [
      'Plan for failures and revocation',
      'Handle expired, invalid, or revoked credentials without exposing secrets. Log security-relevant events appropriately while avoiding sensitive payloads and credential values.',
    ],
  ],
  points: CHECKS,
  related: ['api', 'apiDocumentation'],
  faq: [
    [
      'Does Acumeet support OAuth 2.0?',
      'The API documentation lists the supported authentication methods and flows. Talk to our team if you need OAuth 2.0.',
    ],
    [
      'Can I put an API key in frontend code?',
      'Do not expose confidential credentials in browser-delivered code. Follow Acumeet’s documented security model and keep server-side secrets protected.',
    ],
    [
      'How do I rotate or revoke credentials?',
      'Follow the documented process for your credential type, or contact our team for help before going to production.',
    ],
  ],
});
