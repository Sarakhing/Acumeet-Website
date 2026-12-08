import { createElement, lazy } from 'react';
import { Navigate } from 'react-router';
import { ROUTES } from '@/constants/routes';

/**
 * 15 · Support module (Figma section "15 · Support", 49:167019). Routes are children of the root
 * layout, so paths are relative (no leading slash).
 */
const rel = (path) => path.replace(/^\//, '');
const S = ROUTES.supportPage;

const page = (loadContent) =>
  createElement(
    lazy(() =>
      Promise.all([import('./pages/SupportPage'), loadContent()]).then(([p, content]) => ({
        default: () => createElement(p.default, { content: content.default }),
      })),
    ),
  );

const redirect = (to) => createElement(Navigate, { to, replace: true });

export const supportRoutes = [
  { path: rel(S.overview), element: page(() => import('./content/overview')) }, // 15.01 · 49:167033
  { path: rel(S.helpCenter), element: page(() => import('./content/help-center')) }, // 15.02 · 392:73803
  { path: rel(S.gettingStarted), element: page(() => import('./content/getting-started')) }, // 15.04 · 49:167278
  { path: rel(S.featureGuides), element: page(() => import('./content/feature-guides')) }, // 15.05 · 49:167407
  { path: rel(S.administration), element: page(() => import('./content/administration')) }, // 15.07 · 49:167457
  { path: rel(S.billing), element: page(() => import('./content/billing')) }, // 15.08 · 49:167571
  { path: rel(S.security), element: page(() => import('./content/security')) }, // 15.09 · 49:167728
  { path: rel(S.troubleshooting), element: page(() => import('./content/troubleshooting')) }, // 15.10 · 49:167791
  { path: rel(S.faqs), element: page(() => import('./content/faqs')) }, // 15.11 · 49:167903
  { path: rel(S.contact), element: page(() => import('./content/contact')) }, // 15.12 · 49:168043
  { path: rel(S.raiseTicket), element: page(() => import('./content/raise-ticket')) }, // 15.13 · 49:168095
  // Retired pages (2026-12-08): ticket status is a modal, service status is gone, support plans
  // live on the pricing page. Old links keep working.
  { path: 'support/ticket-status', element: redirect(`${S.overview}#ticket-status`) },
  { path: 'support/service-status', element: redirect(S.overview) },
  { path: 'support/support-plans', element: redirect(S.supportPlans) },
];
