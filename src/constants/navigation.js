import { ROUTES } from './routes';

export const NAV_SECONDARY = [
  { label: 'Integrations', to: ROUTES.integrations },
  { label: 'Pricing', to: ROUTES.pricing },
];

/** WhatsApp chat: Nigerian line 0912 859 9316, in international digits for wa.me. */
export const WHATSAPP = {
  number: '2349128599316',
  message: 'Hi Acumeet, I would like to learn more about Acumeet.',
};

/** Footer — Figma "Footer" (19:15204). */
export const FOOTER_CONTACT = [
  { label: '+1 716 317 9506', href: 'tel:+17163179506' },
  { label: 'info@acumeet.ai', href: 'mailto:info@acumeet.ai' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/acumeet-ai/' },
  { label: 'X (Twitter)', href: 'https://x.com/AcumeetAi' },
  { label: 'YouTube', href: 'https://www.youtube.com/@AcumeetAi' },
  { label: 'Facebook', href: 'https://www.facebook.com/acumeetai/' },
  { label: 'Instagram', href: 'https://www.instagram.com/acumeetai/' },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'Enterprise', to: ROUTES.enterprise },
      { label: 'AI transcription', to: `${ROUTES.products}/ai-transcription` },
      { label: 'AI meeting summaries', to: `${ROUTES.products}/ai-meeting-summaries` },
      { label: 'Action item management', to: `${ROUTES.products}/action-item-management` },
      { label: 'Atlas', to: `${ROUTES.products}/atlas` },
      { label: 'Meeting intelligence', to: `${ROUTES.products}/meeting-intelligence` },
      { label: 'Integrations', to: ROUTES.integrations },
      { label: 'Product overview', to: ROUTES.products },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'Financial services', to: `${ROUTES.industries}/financial-services` },
      { label: 'Executive & board meetings', to: `${ROUTES.useCases}/executive-board-meetings` },
      { label: 'Risk & compliance', to: `${ROUTES.useCases}/risk-compliance` },
      { label: 'Audit', to: `${ROUTES.useCases}/audit` },
      { label: 'Telecommunications', to: `${ROUTES.industries}/telecommunications` },
      { label: 'Enterprise operations', to: `${ROUTES.industries}/enterprise` },
    ],
  },
  {
    title: 'Security',
    links: [
      { label: 'Security overview', to: ROUTES.security },
      { label: 'Trust Center', to: ROUTES.trustCenter },
      { label: 'Privacy', to: `${ROUTES.trustCenter}/privacy` },
      { label: 'Govern', to: ROUTES.solutions.govern },
      { label: 'Compliance', to: ROUTES.compliance },
      { label: 'Deployment', to: ROUTES.deployment },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Company hub', to: ROUTES.company },
      { label: 'Blog', to: `${ROUTES.resources}/blog` },
      { label: 'Pricing', to: ROUTES.pricing },
      { label: 'Help Center', to: ROUTES.helpCenter },
      { label: 'Support', to: ROUTES.support },
      { label: 'Book a demo', to: ROUTES.bookDemo },
    ],
  },
  {
    title: 'Competitors',
    wide: true,
    links: [
      { label: 'Competitive comparison', to: ROUTES.compare },
      { label: 'Acumeet vs AI meeting assistants', to: `${ROUTES.compare}/ai-meeting-assistants` },
      {
        label: 'Acumeet vs traditional meeting notes',
        to: `${ROUTES.compare}/traditional-meeting-notes`,
      },
      { label: 'Acumeet vs enterprise platforms', to: `${ROUTES.compare}/enterprise-platforms` },
      { label: 'Acumeet vs Fireflies', to: `${ROUTES.compare}/fireflies` },
      { label: 'Acumeet vs Otter', to: `${ROUTES.compare}/otter` },
      {
        label: 'Acumeet vs Microsoft Teams Premium',
        to: `${ROUTES.compare}/microsoft-teams-premium`,
      },
    ],
  },
];
