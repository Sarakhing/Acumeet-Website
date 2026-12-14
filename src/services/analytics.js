/**
 * Cookie consent and Google Analytics 4.
 *
 * Nothing is loaded from Google until the visitor accepts analytics cookies (Cookie Policy 4.2), and
 * only on the live domain, so previews and local work never reach the reports. The choice is kept in
 * localStorage and asked again after a year.
 *
 * Page views: GA's "Enhanced measurement" (on by default) counts the first page and every in-app
 * navigation, so nothing is sent by hand here; doing both would count pages twice.
 *
 * Never pass names, emails or anything a visitor typed to trackEvent: Google's terms forbid it.
 */
const MEASUREMENT_ID = 'G-CEL5JQZNTQ'; // public by design, not a secret
const LIVE_HOSTS = ['acumeet.ai', 'www.acumeet.ai'];
const STORAGE_KEY = 'acumeet-cookie-consent';
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

const listeners = new Set();

function readChoice() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    const fresh = saved && Date.now() - saved.at < MAX_AGE_MS;
    return fresh && typeof saved.analytics === 'boolean' ? saved.analytics : null;
  } catch {
    return null;
  }
}

const choice = readChoice();
/** choice: true accepted, false rejected, null not answered. open: the banner is showing. */
let state = { choice, open: choice === null };

const setState = (next) => {
  state = { ...state, ...next };
  listeners.forEach((fn) => fn());
};

export const getConsent = () => state;
export function subscribeConsent(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
export const openCookieSettings = () => setState({ open: true });
export const closeCookieSettings = () => setState({ open: false });

export function saveConsent(analytics) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ analytics, at: Date.now() }));
  } catch {
    // Storage blocked: the choice still applies until the page is closed.
  }
  setState({ choice: analytics, open: false });
  if (analytics) startAnalytics();
  else stopAnalytics();
}

let loaded = false;

function gtag() {
  // gtag.js expects the arguments object itself, not an array.
  window.dataLayer.push(arguments);  
}

/** Loads Google Analytics if the visitor has accepted. Safe to call more than once. */
export function startAnalytics() {
  if (!state.choice || !LIVE_HOSTS.includes(window.location.hostname)) return;
  window[`ga-disable-${MEASUREMENT_ID}`] = false;
  if (loaded) {
    gtag('consent', 'update', { analytics_storage: 'granted' });
    return;
  }
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  gtag('js', new Date());
  gtag('config', MEASUREMENT_ID);
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
  document.head.append(script);
}

/** Stops sending and removes the _ga cookies (set on the parent domain, so try each level). */
function stopAnalytics() {
  window[`ga-disable-${MEASUREMENT_ID}`] = true;
  if (loaded) gtag('consent', 'update', { analytics_storage: 'denied' });
  const { hostname } = window.location;
  const domains = ['', hostname, hostname.split('.').slice(-2).join('.')];
  document.cookie
    .split('; ')
    .map((c) => c.split('=')[0])
    .filter((name) => name === '_ga' || name.startsWith('_ga_'))
    .forEach((name) =>
      domains.forEach((d) => {
        document.cookie = `${name}=; Max-Age=0; path=/${d && `; domain=${d}`}`;
      }),
    );
}

/** Records an event, e.g. trackEvent('generate_lead', { form_name: 'book-demo' }). */
export function trackEvent(name, params) {
  if (loaded && state.choice) gtag('event', name, params);
}
