import { access, actions, analytics, audit, CONNECTED, decisions, integrations, redaction, summary } from '@/components/visuals/mocks';
import { centeredHero } from '@/components/blocks/heroPresets';
import { cards, exploreSecurity, explorer, faq, HERO_ACTIONS, secBreadcrumb, secCta } from './security';

const heroActions = actions(
  5,
  [
    ['Share the audit status report with the committee', 'Fri'],
    ['Schedule the IT general controls walkthrough', 'May 23'],
    ['Close out last quarter’s low-risk findings', 'Today'],
  ],
  { width: 400, shadow: 'float' },
);

/** 06.06 · Audit & Monitoring (Figma 48:325863). */
export default {
  breadcrumb: secBreadcrumb('Audit & monitoring'),

  /** 01 · Hero (910 tall): audit log (+6°) and decisions (−6°) tilted behind action items. */
  ...centeredHero({
    eyebrow: 'Audit & monitoring',
    title: 'Make relevant activity easier to review',
    accent: 'and investigate.',
    lead: 'Audit and monitoring capabilities can help teams understand activity, identify operational or security concerns, and support investigation. We document which events are recorded, how long they are kept, and how they reach your monitoring tools.',
    ...HERO_ACTIONS,
    height: 910,
    copyHeight: 368,
    top: 508,
    gap: 44,
    items: [
      [
        230,
        572,
        audit(
          [
            ['10:36', 'Signed in via SSO', 'Ruth Godwin'],
            ['10:21', 'Applied legal hold', 'Admin'],
            ['09:59', 'Edited action item', 'George Nwokoro'],
            ['09:47', 'Approved redactions', 'Faith Oluwale'],
          ],
          { width: 400, shadow: 'float' },
        ),
        6,
      ],
      [
        807,
        572,
        decisions(
          'May 30',
          ['Request management responses by Friday', 'Extend the remediation date for finding 3'],
          'Incomplete evidence for access reviews',
          ['Controls', 'Findings', 'Evidence', 'Remediation'],
          400,
          { shadow: 'float' },
        ),
        -6,
      ],
      [520, 508, heroActions],
    ],
    compact: heroActions,
  }),

  sections: [
    /** Tabs explorer + "Explorer · " (48:330472) — no overline. */
    explorer(
      {
        titleSize: 44,
        title: 'Make activity visible and reviewable',
        lead: 'How auditability, monitoring and alerting, and SIEM integration work together.',
      },
      [
        [
          'Auditability',
          'Identify the user, administrative, access, configuration, and data-related events recorded by Acumeet. Review event detail, timestamps, who performed each action, retention, export and access controls.',
          audit(
            [
              ['08:56', 'Applied legal hold', 'Admin'],
              ['08:39', 'Edited action item', 'George Nwokoro'],
              ['08:32', 'Approved redactions', 'Faith Oluwale'],
              ['08:18', 'Exported summary', 'George Nwokoro'],
            ],
            { width: 480 },
          ),
        ],
        [
          'Monitoring and alerting',
          'Define which events or conditions are monitored, what triggers an alert, who receives it, and how an alert becomes an actionable response.',
          analytics('This quarter', [91, 49, 45], { width: 350 }),
        ],
        [
          'SIEM integration',
          'Where supported, SIEM integration can help route selected security events into an organisation’s monitoring workflows. We agree the integration method, event format, delivery and scope with your security team.',
          integrations(CONNECTED, 6),
        ],
        [
          'Key points',
          'Distinguish recorded logs from real-time security monitoring.',
          summary(
            'Audit Walkthrough',
            [76, 71, 35],
            ['Internal Audit reported two findings closed this quarter.', 'Evidence is outstanding for the access review finding.'],
            { width: 480 },
          ),
        ],
      ],
    ),

    /** Immutable audit logs — four cards. */
    cards(
      {
        eyebrow: 'Immutable audit logs',
        title: 'Preserve a reliable record of',
        accent: 'important activity.',
        lead: 'Audit logs can help teams reconstruct relevant actions and support investigations. If logs are described as immutable, the underlying design must prevent or detect unauthorised alteration for the stated scope.',
      },
      [
        [
          'Define logged events',
          'Document which user, administrator, access, configuration, and data lifecycle events are captured, including actor, timestamp, outcome, and relevant context.',
        ],
        [
          'Verify integrity protections',
          'Understand how logs are protected, for example append-only storage, cryptographic protection or restricted permissions.',
        ],
        [
          'Control access and retention',
          'Define who can view, export, administer, and retain logs, and how log access itself is audited.',
        ],
        ['Key points', 'Know how log integrity is protected. Agree retention, export and access restrictions.'],
      ],
    ),

    /** SIEM + "Explorer · Bring supported Acumeet events…" (48:330809). */
    explorer(
      {
        eyebrow: 'SIEM',
        title: 'Bring supported Acumeet events into your',
        accent: 'security workflow.',
        lead: 'A SIEM integration can help security teams centralise and correlate selected events from supported systems. We set out how Acumeet provides events, which data is included, and how delivery and access are secured.',
      },
      [
        [
          'Choose the integration path',
          'Determine whether events are available through a native connector, API, export, webhook, or another supported mechanism.',
          integrations(CONNECTED, 6),
        ],
        [
          'Define event scope and format',
          'Agree event types, format, timestamps, identifiers, filtering, delivery frequency and any data-minimisation needs.',
          audit(
            [
              ['11:38', 'Downloaded recording', 'Fredelina Augustus'],
              ['11:17', 'Signed in via SSO', 'Ruth Godwin'],
              ['11:06', 'Applied legal hold', 'Admin'],
              ['10:48', 'Edited action item', 'George Nwokoro'],
            ],
            { width: 480 },
          ),
        ],
        [
          'Secure and monitor delivery',
          'Establish authentication, permissions, failure handling, monitoring, and ownership for the integration.',
          access(
            [
              ['Faith Oluwale', 'Owner'],
              ['George Nwokoro', 'Admin'],
              ['Ruth Godwin', 'Member'],
              ['Warith Abraham', 'Viewer'],
            ],
            { width: 380 },
          ),
        ],
        [
          'Key points',
          'Clarify delivery method and event coverage. Protect event payloads and credentials.',
          summary(
            'Remediation Follow-up',
            [81, 76, 20],
            ['Management responses are due before the next committee.', 'Internal Audit reported two findings closed this quarter.'],
            { width: 480 },
          ),
        ],
      ],
    ),

    /** Security monitoring — four cards. */
    cards(
      {
        eyebrow: 'Security monitoring',
        title: 'Understand how security-relevant activity',
        accent: 'is observed.',
        lead: 'Security monitoring helps teams review relevant events and conditions for potential issues. We can share which components and activities are monitored, what signals are collected and how findings are triaged.',
      },
      [
        [
          'Define the monitoring scope',
          'Identify the applications, infrastructure, integrations, identity events, and operational signals covered by the monitoring programme.',
        ],
        [
          'Separate telemetry from security evidence',
          'Not every metric or application log is a security alert. Document how signals are classified, retained, reviewed, and escalated.',
        ],
        [
          'Clarify response ownership',
          'Agree who investigates alerts, how escalation works and which response commitments are in your service agreement.',
        ],
        ['Key points', 'Describe scope and limits clearly. Explain escalation and responsibility boundaries.'],
      ],
    ),

    /** Alerting + "Explorer · Route important signals…" (48:331145). */
    explorer(
      {
        eyebrow: 'Alerting',
        title: 'Route important signals to the people',
        accent: 'who can act.',
        lead: 'Alerts are useful when they are tied to defined conditions, assigned to an owner, and connected to a response process. We help administrators set up alerts, recipients and thresholds.',
      },
      [
        [
          'Define alert conditions',
          'Identify supported triggers, thresholds, severity levels, and whether the alert is security-related, operational, or usage-related.',
          analytics('Last 30 days', [80, 26, 61], { width: 350 }),
        ],
        [
          'Set recipients and escalation',
          'Decide who can configure alerts, where notifications go and how unacknowledged alerts are escalated.',
          actions(
            4,
            [
              ['Confirm remediation date for finding 3', 'Today'],
              ['Share the audit status report with the committee', 'Jun 12'],
              ['Schedule the IT general controls walkthrough', 'Fri'],
            ],
            { width: 400 },
          ),
        ],
        [
          'Reduce noise and protect information',
          'Tune alert rules where supported and avoid placing sensitive meeting content or credentials in notification messages.',
          redaction(
            6,
            ['The salary review for', '[PERSON_NAME]', 'is set at', '[SALARY_AMOUNT]', 'effective', '[DATE]'],
            [
              ['Salary amount', '97%'],
              ['Person name', '90%'],
            ],
          ),
        ],
        [
          'Key points',
          'Define ownership and escalation for each alert.',
          summary(
            'Internal Audit Status Review',
            [41, 81, 45],
            ['Evidence is outstanding for the access review finding.', 'Management responses are due before the next committee.'],
            { width: 480 },
          ),
        ],
      ],
    ),
  ],

  faq: faq([
    ['Are audit logs immutable?', 'Talk to our team about how audit logs are protected from alteration and who can access them.'],
    ['Can Acumeet send logs to our SIEM?', 'Talk to our team about SIEM integration and the event types available for your plan.'],
    [
      'Does monitoring guarantee detection of every threat?',
      'No monitoring system can detect every threat. We share the monitoring scope and our response process.',
    ],
    [
      'What makes an audit log immutable?',
      'A log is immutable when its design prevents, or reliably detects, unauthorised changes. We can explain how this applies to Acumeet audit logs.',
    ],
    ['Can customers export audit logs?', 'Talk to our team about export options, formats and permissions for audit logs on your plan.'],
    ['Which SIEM platforms are supported?', 'Talk to our team for the current list of supported platforms and integration methods.'],
    [
      'Are all audit events sent to the SIEM?',
      'Not always. Coverage depends on the integration and configuration. We can share the event catalogue.',
    ],
    ['Does monitoring mean incidents are prevented?', 'Monitoring can support detection and response but does not eliminate all risk.'],
    ['Which alert channels are supported?', 'Talk to our team about alert channels and configuration options.'],
    ['Can alerts be sent to a SIEM or ticketing system?', 'Talk to our team about the integrations, event formats and delivery options available.'],
  ]),

  related: exploreSecurity(['overview', 'zeroTrust', 'identityAccess', 'dataSecurity']),

  cta: secCta('Make relevant activity easier to review and investigate.'),
};
