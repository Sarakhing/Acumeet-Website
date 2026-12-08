import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router';

/**
 * Site-wide scroll reveal. Rendered once in SiteLayout; on each page it finds the content blocks
 * inside <main> and reveals them as they scroll into view (styles in styles/index.css):
 *   h1–h3                → "text"  soft line-by-line wipe while rising
 *   p, blockquote, short list items → "copy"  rise, un-blur, fade
 *   cards, images, figures, forms   → "block" rise with a slight scale-up
 * Blocks entering together are staggered, and siblings in a row come in together (so cards
 * clipped off the side of a scroller aren't left hidden). Very tall wrappers are skipped in
 * favour of their children. Only the outermost match animates (a card's own text
 * comes in with the card). Skipped: navigation, dialogs, toasts, anything aria-hidden, anything
 * that already has its own entrance animation (animate-* / hero-rise), and `data-no-reveal`.
 * New content is picked up for a few seconds after navigation (pages load lazily); content that
 * appears later from clicks (tabs, search results, panels) is left alone.
 * Does nothing when the visitor prefers reduced motion.
 */
const CANDIDATES =
  'h1,h2,h3,p,li,figure,img,video,picture,form,table,blockquote,article,[data-reveal-block]';
const SKIP = [
  'nav',
  'header',
  'footer',
  '[role="dialog"]',
  '[role="status"]',
  '[role="listbox"]',
  '[aria-hidden="true"]',
  '[data-no-reveal]',
  '[class*="animate-"]',
  '.hero-rise',
].join(',');
const MARK = 'data-rv'; // kept on every element we've handled, so it's never picked twice
const WATCH_MS = 5000; // how long after navigation newly mounted content is still revealed
const STAGGER_MS = 90;
const MAX_DELAY_MS = 540;

const kindOf = (el) => {
  const tag = el.tagName;
  if (tag === 'H1' || tag === 'H2' || tag === 'H3') return 'text';
  if (tag === 'P' || tag === 'BLOCKQUOTE') return 'copy';
  if (tag === 'LI' && !el.querySelector('img,svg,h2,h3,h4,p,div')) return 'copy';
  return 'block';
};

function finish(el) {
  el.removeAttribute('data-reveal');
  el.style.removeProperty('--reveal-delay');
}

function play(el, delay) {
  if (delay) el.style.setProperty('--reveal-delay', `${delay}ms`);
  el.setAttribute('data-reveal', el.dataset.rvKind);
  const done = (e) => {
    if (e && e.target !== el) return;
    el.removeEventListener('animationend', done);
    finish(el);
  };
  el.addEventListener('animationend', done);
  window.setTimeout(done, 1600 + delay); // in case the animation never runs
}

export default function ScrollReveal() {
  const { pathname } = useLocation();
  const io = useRef(null);
  const watchUntil = useRef(0);
  const scan = useRef(() => {});

  useEffect(() => {
    const main = document.querySelector('main');
    if (!main || !('IntersectionObserver' in window)) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    io.current = new IntersectionObserver(
      (entries) => {
        const entering = [];
        const add = (el) => {
          if (el.getAttribute('data-reveal') !== 'hidden' || entering.includes(el)) return;
          io.current.unobserve(el);
          entering.push(el);
        };
        for (const entry of entries) {
          const el = entry.target;
          if (entry.isIntersecting) {
            add(el);
            // Rows come in together, including cards clipped off the side of a scroller.
            for (const sib of el.parentElement?.children ?? []) add(sib);
          } else if (entry.boundingClientRect.bottom <= 0) {
            // Already scrolled past (e.g. arriving on a #hash): just show it.
            io.current.unobserve(el);
            finish(el);
          }
        }
        const rects = new Map(entering.map((el) => [el, el.getBoundingClientRect()]));
        entering
          .sort(
            (a, b) => rects.get(a).top - rects.get(b).top || rects.get(a).left - rects.get(b).left,
          )
          .forEach((el, i) => play(el, Math.min(i * STAGGER_MS, MAX_DELAY_MS)));
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    scan.current = () => {
      for (const el of main.querySelectorAll(CANDIDATES)) {
        if (el.hasAttribute(MARK)) continue;
        if (el.closest(SKIP) || el.parentElement?.closest(`[${MARK}]`)) continue;
        if (el.tagName === 'IMG' && el.getBoundingClientRect().width < 48) continue; // icons
        const pos = getComputedStyle(el).position;
        if (pos === 'fixed' || pos === 'sticky') continue;
        // Very tall wrappers (a whole article, a long form) pass the reveal on to their children.
        if (!/^H[1-3]$/.test(el.tagName) && el.offsetHeight > window.innerHeight * 0.9) continue;
        el.setAttribute(MARK, '');
        el.dataset.rvKind = kindOf(el);
        el.setAttribute('data-reveal', 'hidden');
        io.current.observe(el);
      }
    };

    const mo = new MutationObserver(() => {
      if (performance.now() < watchUntil.current) scan.current();
    });
    mo.observe(main, { childList: true, subtree: true });
    watchUntil.current = performance.now() + WATCH_MS;
    scan.current();

    return () => {
      mo.disconnect();
      io.current?.disconnect();
      io.current = null;
      scan.current = () => {};
      for (const el of main.querySelectorAll('[data-reveal]')) finish(el);
    };
  }, []);

  // New page: watch for its (lazy) content and pick up what's already there, before paint.
  useLayoutEffect(() => {
    watchUntil.current = performance.now() + WATCH_MS;
    scan.current();
  }, [pathname]);

  return null;
}
