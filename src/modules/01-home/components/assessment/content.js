import { EXTERNAL, ROUTES } from '@/constants/routes';

/**
 * Sample results shown in the home "Meeting cost and risk" section (Direction A) and in the two
 * assessment pop-ups. Illustrative figures from the Direction A design.
 */
export const TOOL_URL = EXTERNAL.riskAssessment;

export const LEAKAGE = {
  title: 'Productivity leakage',
  subtitle: 'Best-estimate report',
  range: [336.6, 645.3], // ₦ millions a year
  caption: 'Time, money and focus lost to meetings that don’t move work forward.',
  maturity: [
    // 8 axes clockwise from the top, 0–1
    ['Agenda', 0.78],
    ['Actions', 0.5],
    ['Follow-up', 0.4],
    ['Records', 0.56],
    ['Decisions', 0.42],
    ['Knowledge', 0.32],
    ['Load', 0.98],
    ['Tools', 0.3],
  ],
  breakdown: [
    { label: 'Unproductive meetings', pct: 42, color: 'bg-brand-magenta' },
    { label: 'Decision delays', pct: 28, color: 'bg-brand-amber' },
    { label: 'No follow-up', pct: 18, color: 'bg-brand-blue' },
    { label: 'Over-attendance', pct: 12, color: 'bg-signal-green' },
  ],
  footnote: 'Find your productivity leaks and compliance gaps in under 30 seconds.',
  cta: 'Calculate my leakage',
};

export const GOVERNANCE = {
  title: 'Governance and compliance',
  subtitle: 'Maturity score',
  score: 60,
  gaps: [
    { label: 'Decision amnesia', level: 'Critical' },
    { label: 'No audit trail', level: 'High' },
    { label: 'Lost follow-ups', level: 'Medium' },
  ],
  cta: 'Check my risk score',
};

export const LEVEL_TONES = {
  Critical: { pill: 'bg-[#fdecec] text-[#d92d20]', dot: 'bg-[#d92d20]' },
  High: { pill: 'bg-tint-amber text-[#c27c00]', dot: 'bg-brand-amber' },
  Medium: { pill: 'bg-tint-blue text-brand-blue', dot: 'bg-brand-blue' },
};

export const DEMO_CARD = {
  title: 'Discover how much meeting waste exists in your organisation',
  body: 'See where time, money and focus are being lost, and what to fix first.',
  cta: { label: 'Book a demo', to: ROUTES.bookDemo },
};
