import { Fragment } from 'react';
import { Link, useLocation } from 'react-router';
import { usePageTitle } from '@/hooks/usePageMeta';
import { cameFrom, setPageLabel } from './cameFrom';

/**
 * Where the visitor came from replaces the page's middle steps, so the trail shows the path they
 * took: Home / {page they left} / {this page}. Unchanged when they arrived from outside the site,
 * or when the page they left is already in the trail (moving within a section).
 */
function visitedTrail(items, pathname) {
  const from = cameFrom(pathname);
  if (!from || from.path === pathname) return items;
  const home = { label: 'Home', to: '/' };
  const here = items.at(-1);
  if (from.path === '/') return [home, here];
  if (items.some((it) => it.to === from.path)) return items;
  return [home, { label: from.label.replace(/ overview$/, ''), to: from.path }, here];
}

/**
 * Figma "Breadcrumb" (19:15126). items: [{ label, to? }] — last item is current page.
 * Also names the page in the browser tab and search results: "Identity - Integrations | Acumeet"
 * (always from the page's own trail, so search titles don't depend on how someone arrived).
 */
export default function Breadcrumb({ items: pageTrail }) {
  const { pathname } = useLocation();
  const [parent, current] = pageTrail.slice(-2);
  setPageLabel(pathname, pageTrail.at(-1).label);
  usePageTitle(
    pageTrail.length > 2
      ? `${current.label} - ${parent.label.replace(/ overview$/, '')}`
      : pageTrail.at(-1).label,
  );
  const items = visitedTrail(pageTrail, pathname);
  return (
    <nav aria-label="Breadcrumb" className="border-b border-border-muted bg-surface-white">
      <ol className="mx-auto flex w-full max-w-(--container-page) items-center gap-2.5 overflow-x-auto whitespace-nowrap px-(--gutter) py-3.5 text-[13px]">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <Fragment key={item.label}>
              <li>
                {last ? (
                  <span aria-current="page" className="font-medium text-ink-800">
                    {item.label}
                  </span>
                ) : (
                  <Link to={item.to} className="text-ink-500 hover:text-ink-900">
                    {item.label}
                  </Link>
                )}
              </li>
              {!last && (
                <li aria-hidden="true" className="text-ink-300">
                  /
                </li>
              )}
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
