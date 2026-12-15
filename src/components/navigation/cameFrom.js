/**
 * Remembers which page a visitor came from, so a breadcrumb can show the path they actually took
 * ("Home / Pricing / Contact sales") instead of a fixed one ("Home / Get started / Contact sales").
 *
 * A click on any link to another page on the site records { path, label } of the page being left,
 * keyed by the page being opened. It is kept per tab (sessionStorage), so a refresh keeps the same
 * trail; arriving from outside (Google, a typed address) records nothing, and the page's own trail
 * shows.
 */
const KEY = 'acumeet-came-from';
const labels = new Map([['/', 'Home']]);

/** Breadcrumbs register their page's name so it can be shown on the next page. */
export function setPageLabel(path, label) {
  labels.set(path, label);
}

/** Name of the page at `path`: its breadcrumb name, else the tab title before " | Acumeet". */
function labelFor(path) {
  if (labels.has(path)) return labels.get(path);
  const title = document.title.replace(/\s*\|\s*Acumeet\s*$/, '');
  return title && title !== document.title ? title.split(' - ')[0] : null;
}

function readAll() {
  try {
    return JSON.parse(sessionStorage.getItem(KEY)) ?? {};
  } catch {
    return {};
  }
}

/** Where the visitor came from to reach `path`, or null. */
export function cameFrom(path) {
  return readAll()[path] ?? null;
}

function record(toPath, from) {
  try {
    const all = readAll();
    all[toPath] = from;
    const keys = Object.keys(all);
    if (keys.length > 50) delete all[keys[0]];
    sessionStorage.setItem(KEY, JSON.stringify(all));
  } catch {
    // Storage blocked: breadcrumbs fall back to the page's own trail.
  }
}

/** Starts listening for link clicks. Returns a function that stops it. */
export function trackCameFrom() {
  const onClick = (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return;
    }
    const a = e.target.closest?.('a[href]');
    if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
    const url = new URL(a.href, window.location.href);
    if (url.origin !== window.location.origin) return;
    const here = window.location.pathname;
    if (url.pathname === here) return;
    const label = labelFor(here);
    if (label) record(url.pathname, { path: here, label });
  };
  document.addEventListener('click', onClick, true);
  return () => document.removeEventListener('click', onClick, true);
}
