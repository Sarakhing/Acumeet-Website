import { createElement as h } from 'react';
import { ROUTES } from '@/constants/routes';
import { AddOnsCard, BillingCard, PlansCard, SupportPlansCard } from '../components/SupportCards';

/** Builders shared by the support, Help Center and pricing pages. */
export const link = (label, to) => ({ label, to });
export const DEMO = link('Book a demo', ROUTES.bookDemo);
export const cta = (title, lead, primary, secondary) => ({ title, lead, primary, secondary });

/** Subtle waveform statement ("Overview" + 52px statement with a gradient ending). */
export const statement = (title, accent) => ({
  type: 'statement',
  tone: 'subtle',
  pattern: 'waveform',
  eyebrow: 'Overview',
  title,
  accent,
});

const PANELS = [
  ['lilac', 'dots'],
  ['pink', 'rings'],
  ['blue', 'hairlines'],
  ['mint', 'waveform'],
  ['amber', 'dots'],
  ['grey', 'rings'],
];

/** Explorer: explorer({ title, accent, lead? }, [[tab, body, visual], …]). */
export const explorer = (head, items) => ({
  type: 'explorer',
  titleSize: 44,
  ...head,
  items: items.map(([title, body, visual], i) => ({
    title,
    body,
    tint: PANELS[i % PANELS.length][0],
    pattern: { type: PANELS[i % PANELS.length][1], size: 'explorer' },
    visual,
  })),
});

export const faq = (title, items) => ({
  eyebrow: 'FAQ',
  title,
  items: items.map(([q, a]) => ({ q, a })),
  defaultOpen: 'all',
});

export const supportPlans = (opts) => h(SupportPlansCard, opts);
export const plans = (opts) => h(PlansCard, opts);
export const billing = (opts) => h(BillingCard, opts);
export const addOns = (opts) => h(AddOnsCard, opts);
