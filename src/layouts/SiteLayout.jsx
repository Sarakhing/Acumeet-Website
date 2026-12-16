import { lazy, Suspense, useEffect, useRef } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router';
import Navbar from '@/components/navigation/Navbar';
import Footer from '@/components/navigation/Footer';
import { useCanonical } from '@/hooks/usePageMeta';
import ScrollReveal from '@/components/motion/ScrollReveal';
import WhatsAppChat from '@/components/feedback/WhatsAppChat';
import { TICKET_STATUS_HASH } from '@/modules/15-support/components/ticketStatus';
import { trackCameFrom } from '@/components/navigation/cameFrom';

const TicketStatusModal = lazy(() => import('@/modules/15-support/components/TicketStatusModal'));

/**
 * New page → top. With a #hash, scroll to that element once it exists: pages are lazy, so the
 * target can appear a moment after navigation (checked every 100ms for up to 3s).
 * Hash-only changes on the same page (opening or closing the ticket status modal) don't scroll.
 */
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const last = useRef(null);
  useEffect(() => {
    const samePage = last.current === pathname;
    last.current = pathname;
    if (hash === TICKET_STATUS_HASH) return undefined;
    if (!hash) {
      if (!samePage) window.scrollTo({ top: 0, behavior: 'instant' });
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

/** Shows the ticket status modal while the URL hash is #ticket-status; closing it drops the hash. */
function TicketStatusHost() {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  if (hash !== TICKET_STATUS_HASH) return null;
  return (
    <Suspense fallback={null}>
      <TicketStatusModal
        onClose={() => navigate({ pathname, search, hash: '' }, { replace: true })}
      />
    </Suspense>
  );
}

/** Shell for every page: fixed nav (with 68px spacer) + page + footer. */
export default function SiteLayout() {
  useCanonical(useLocation().pathname);
  useEffect(() => trackCameFrom(), []); // breadcrumbs show the page the visitor came from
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
      <TicketStatusHost />
      <WhatsAppChat />
      <ScrollReveal />
    </>
  );
}
