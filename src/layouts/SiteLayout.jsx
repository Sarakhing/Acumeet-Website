import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import Navbar from '@/components/navigation/Navbar';
import Footer from '@/components/navigation/Footer';

/**
 * New page → top. With a #hash, scroll to that element once it exists: pages are lazy, so the
 * target can appear a moment after navigation (checked every 100ms for up to 3s).
 */
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return undefined;
    }
    let tries = 0;
    const timer = window.setInterval(() => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el || ++tries > 30) {
        window.clearInterval(timer);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
    return () => window.clearInterval(timer);
  }, [pathname, hash]);
  return null;
}

/** Shell for every page: fixed nav (with 68px spacer) + page + footer. */
export default function SiteLayout() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main className="pt-nav">
        <Suspense fallback={<div className="min-h-[60vh]" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
