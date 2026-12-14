import { useEffect, useRef, useSyncExternalStore } from 'react';
import { Link } from 'react-router';
import Button from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';
import {
  closeCookieSettings,
  getConsent,
  saveConsent,
  startAnalytics,
  subscribeConsent,
} from '@/services/analytics';

/**
 * Cookie consent card, bottom left (full width on phones). Shows until the visitor answers and
 * again from "Cookie settings" in the footer. It doesn't block the page. Accept and Reject look
 * the same on purpose: the Cookie Policy promises rejecting is as easy as accepting.
 */
export default function CookieBanner() {
  const { choice, open } = useSyncExternalStore(subscribeConsent, getConsent);
  const card = useRef(null);
  const reopened = open && choice !== null;

  useEffect(startAnalytics, []);
  // Opened from the footer: move focus here, or keyboard users wouldn't know it appeared.
  useEffect(() => {
    if (reopened) card.current?.focus();
  }, [reopened]);

  if (!open) return null;
  return (
    <section
      ref={card}
      tabIndex={-1}
      aria-labelledby="cookie-title"
      className="fixed inset-x-4 bottom-4 z-40 flex flex-col gap-4 rounded-panel border border-border-default bg-surface-white p-5 shadow-window outline-none sm:right-auto sm:bottom-6 sm:left-6 sm:w-[400px] sm:p-6"
    >
      <div className="flex flex-col gap-2">
        <h2 id="cookie-title" className="text-heading-4 text-ink-900">
          Cookies on Acumeet
        </h2>
        <p className="text-body-sm text-ink-700">
          We’d like to use Google Analytics cookies to see how visitors use our website and improve
          it. They stay off unless you accept. Read our{' '}
          <Link to={ROUTES.legal.cookies} className="text-brand-blue underline">
            Cookie policy
          </Link>
          .
        </p>
        {reopened && (
          <p className="text-body-sm font-medium text-ink-900">
            Analytics cookies are currently {choice ? 'on' : 'off'}.
          </p>
        )}
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        <Button intent="dark" onClick={() => saveConsent(false)}>
          Reject
        </Button>
        <Button intent="dark" onClick={() => saveConsent(true)}>
          Accept
        </Button>
      </div>
      {reopened && (
        <button
          type="button"
          onClick={closeCookieSettings}
          className="w-fit text-[13px] font-medium text-ink-700 hover:underline"
        >
          Close without changing
        </button>
      )}
    </section>
  );
}
