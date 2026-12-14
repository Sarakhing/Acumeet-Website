import { useEffect } from 'react';
import { useRouteError } from 'react-router';
import Button from '@/components/ui/Button';

/** How browsers word "this page's file is gone": Chrome, Firefox, Safari, and Vite for styles. */
const MISSING_FILE =
  /dynamically imported module|Importing a module script failed|Unable to preload CSS/i;
const KEY = 'acumeet-reloaded-at';

/** True if we may reload: at most once every 30 seconds, so a real outage can't cause a loop. */
function claimReload() {
  try {
    if (Date.now() - Number(sessionStorage.getItem(KEY)) < 30_000) return false;
    sessionStorage.setItem(KEY, String(Date.now()));
    return true;
  } catch {
    return false; // no storage, no way to stop a loop
  }
}

/**
 * Shown when a page crashes or can't load. Page files get new names on every deploy, so a tab
 * opened before one asks for files that no longer exist; reloading fetches the new version, and
 * that happens automatically. Anything else shows a message with a reload button.
 */
export default function RouteError() {
  const error = useRouteError();
  useEffect(() => {
    if (import.meta.env.DEV) console.error(error);
    if (MISSING_FILE.test(error?.message ?? '') && claimReload()) window.location.reload();
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-5 text-center">
      <h1 className="text-[32px] font-medium leading-[1.15] tracking-[-1px] text-ink-900 sm:text-[40px]">
        This page didn’t load
      </h1>
      <p className="max-w-[460px] text-body text-ink-600">
        It may have just been updated, or your connection dropped. Reloading usually fixes it.
      </p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        <Button onClick={() => window.location.reload()}>Reload page</Button>
        <Button href="/" intent="secondary">
          Go to homepage
        </Button>
      </div>
    </main>
  );
}
