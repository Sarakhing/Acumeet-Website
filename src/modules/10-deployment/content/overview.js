import { access, keys, retention } from '@/components/visuals/mocks';
import { ROUTES } from '@/constants/routes';
import { keySummary, members, POLICY_ROWS, tasks } from './shared';
import { CONTACT, DEPLOYMENT, DEPLOYMENT_KEYS, depCta, faq, options } from './deployment';

/* Explorer panels in Figma order: lilac dots, pink rings, blue hairlines, mint waveform, amber dots. */
const PANELS = [
  ['lilac', 'dots'],
  ['pink', 'rings'],
  ['blue', 'hairlines'],
  ['mint', 'waveform'],
  ['amber', 'dots'],
];

const APPROACHES = [
  [
    'Cloud Hosted',
    'Explore a hosted approach designed to help teams access Acumeet without managing the underlying application infrastructure themselves. Talk to our team about the configuration for your organisation.',
  ],
  [
    'Enterprise Hosted',
    'Discuss an enterprise-focused deployment assessment that considers your organisation’s scale, identity environment, integrations, governance, and support expectations.',
  ],
  [
    'Customer Azure Tenant',
    'Assess whether deploying or operating agreed components within your organisation’s Azure tenant is suitable for your architecture and control requirements.',
  ],
  [
    'BYOS Deployment',
    'Discuss Bring Your Own Storage (BYOS) requirements, including supported storage configuration, access permissions, key handling, and responsibility boundaries.',
  ],
  [
    'Private Deployment',
    'Explore whether a private deployment arrangement is available and appropriate for your organisation’s isolation, access, and operational requirements.',
  ],
];

const stepPanel = (tint) => ({ tint, pattern: { type: 'rings', size: 'stepper' } });

/** 10.01 · Deployment Overview (Figma 48:393391). */
export default {
  breadcrumb: [{ label: 'Home', to: ROUTES.home }, { label: 'Deployment overview' }],

  /** 01 · Hero: copy only (the visual cards were removed). */
  hero: {
    variant: 'centered',
    pattern: 'hairlines',
    titleSize: 62,
    leadSize: 19,
    copyWidth: 980,
    secondaryStyle: 'link',
    eyebrow: 'Deployment overview',
    title: 'Meeting intelligence that fits',
    accent: 'your environment.',
    lead: 'Acumeet helps organisations turn meetings into searchable knowledge, clear decisions, and accountable actions. Explore deployment approaches with our team to determine the right fit for your organisation’s architecture, governance, storage, and operational requirements.',
    primary: CONTACT('Discuss your deployment'),
    secondary: CONTACT('Talk to an enterprise specialist'),
  },

  sections: [
    /** Tabs explorer + "Explorer · Choose a deployment approach" (48:351784). */
    {
      type: 'explorer',
      title: 'Choose a deployment',
      accent: 'approach',
      lead: 'Different organisations have different requirements for infrastructure, control, storage, and implementation. Acumeet’s deployment discussions help your team evaluate the available approach against your technical environment and governance needs.',
      items: APPROACHES.map(([title, body], i) => ({
        title,
        body,
        tint: PANELS[i][0],
        pattern: { type: PANELS[i][1], size: 'explorer' },
        visual: options(i),
      })),
    },

    /** Split · Deployment is more than infrastructure (48:393509). */
    {
      type: 'split',
      size: 'standard',
      reverse: true,
      title: 'Deployment is more than infrastructure',
      body: [
        'A successful rollout also depends on identity and access, data handling, integrations, administrator responsibilities, user enablement, and operational readiness. Acumeet works with stakeholders to define the requirements and agree the next steps before implementation.',
      ],
      visual: {
        tint: 'pink',
        pattern: { type: 'rings', size: 'panel' },
        content: access(members, { width: 380 }),
      },
    },

    /** Stepper + "Stepper · How to get started" (48:352124): sentence labels, no body. */
    {
      type: 'stepper',
      title: 'How to get',
      accent: 'started',
      accentBreak: false,
      tone: 'white',
      steps: [
        {
          label:
            'Share your environment: outline your cloud platform, identity setup, storage preferences, and relevant policies.',
          ...stepPanel('blue'),
          visual: keys(['Configure', 'Configure']),
        },
        {
          label:
            'Define the requirements: identify data residency, security, availability, recovery, and integration needs.',
          ...stepPanel('mint'),
          visual: retention(POLICY_ROWS, { status: 'All meetings', width: 350 }),
        },
        {
          label:
            'Review the fit: work with Acumeet to choose the deployment option for your use case.',
          ...stepPanel('amber'),
          visual: keySummary('Deployment Planning', [66, 76, 30], ['cutover', 'tenant'], 440),
        },
        {
          label:
            'Plan implementation: agree responsibilities, configuration, testing, rollout, and acceptance criteria.',
          ...stepPanel('grey'),
          visual: tasks(
            5,
            [
              ['region', 'Jun 14'],
              ['network', 'Jun 7'],
              ['storage', 'This week'],
            ],
            { width: 440, footer: false },
          ),
        },
      ],
    },

    /** Directory · DEPLOYMENT (48:393556): 10 link cards (06 and 10 are shared pages). */
    {
      type: 'directory',
      eyebrow: 'Deployment',
      title: 'Explore deployment',
      items: DEPLOYMENT_KEYS.map((k) => ({
        title: DEPLOYMENT[k].title,
        description: DEPLOYMENT[k].tagline,
        to: DEPLOYMENT[k].to,
      })),
    },
  ],

  /** FAQ (48:393571). */
  faq: faq([
    [
      'Which deployment option is right for us?',
      'It depends on your infrastructure, security policies, storage requirements, and operating model. Acumeet can review these requirements with your team.',
    ],
    [
      'Can Acumeet use our Azure environment?',
      'It can be an option. A technical assessment shows whether a customer Azure tenant fits, what would be in scope and who is responsible for what.',
    ],
    [
      'Does Acumeet support customer-owned storage?',
      'Yes, on eligible plans. Bring Your Own Storage is agreed during the deployment assessment, including supported providers and configuration.',
    ],
    [
      'Can we agree data residency before implementation?',
      'Yes. Raise data location and processing requirements during the deployment assessment and we confirm the configuration in writing.',
    ],
  ]),

  cta: depCta('Meeting intelligence that fits your environment.'),
};
