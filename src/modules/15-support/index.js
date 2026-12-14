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

const HelpCollectionPage = lazy(() => import('./pages/HelpCollectionPage'));
const HelpArticlePage = lazy(() => import('./pages/HelpArticlePage'));
const HC = rel(ROUTES.helpCenter);

export const supportRoutes = [
  { path: rel(S.overview), element: page(() => import('./content/overview')) }, // 15.01 · 49:167033
  // Help Center stands alone at /help-center: overview, collections, articles (Figma 441:78752).
  { path: HC, element: page(() => import('./content/help-center')) }, // 392:73803
  { path: `${HC}/:collection`, element: createElement(HelpCollectionPage) }, // 406:65575
  { path: `${HC}/:collection/:article`, element: createElement(HelpArticlePage) }, // 448:70982
  // Retired pages keep working: /support is the only support page, ticket status is a modal and
  // support plans live on the pricing page. More specific paths win over the catch-all.
  { path: 'support/raise-a-ticket', element: redirect(S.ticket) },
  { path: 'support/contact', element: redirect(S.ticket) },
  { path: 'support/ticket-status', element: redirect(`${S.overview}#ticket-status`) },
  { path: 'support/help-center', element: redirect(ROUTES.helpCenter) },
  { path: 'support/support-plans', element: redirect(S.supportPlans) },
  { path: 'support/*', element: redirect(S.overview) },
];
