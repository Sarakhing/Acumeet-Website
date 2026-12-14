import { useEffect } from 'react';

const SITE = 'https://acumeet.ai';
const tag = (selector) => document.head.querySelector(selector);
const DEFAULTS = {
  title: document.title,
  description: tag('meta[name="description"]')?.content ?? '',
};

function applyTitle(title) {
  document.title = title;
  tag('meta[property="og:title"]')?.setAttribute('content', title);
}

function applyDescription(text) {
  tag('meta[name="description"]')?.setAttribute('content', text);
  tag('meta[property="og:description"]')?.setAttribute('content', text);
}

/** Cuts at a word so search results don't show half a word (they show about 160 characters). */
const clip = (text) =>
  text.length <= 160 ? text : `${text.slice(0, 157).replace(/\s+\S*$/, '')}…`;

/** Browser tab and search title, "{title} | Acumeet"; index.html's default returns on leaving. */
export function usePageTitle(title) {
  useEffect(() => {
    if (!title) return undefined;
    applyTitle(`${title} | Acumeet`);
    return () => applyTitle(DEFAULTS.title);
  }, [title]);
}

/** Search description. Accepts a hero lead: a string, or an array of paragraphs (first is used). */
export function usePageDescription(lead) {
  const text = [lead].flat()[0];
  useEffect(() => {
    if (typeof text !== 'string' || !text.trim()) return undefined;
    applyDescription(clip(text.trim()));
    return () => applyDescription(DEFAULTS.description);
  }, [text]);
}

/** One canonical address per page, without search parameters or a trailing slash. */
export function useCanonical(pathname) {
  useEffect(() => {
    const url = SITE + (pathname.replace(/\/+$/, '') || '/');
    tag('link[rel="canonical"]')?.setAttribute('href', url);
    tag('meta[property="og:url"]')?.setAttribute('content', url);
  }, [pathname]);
}
