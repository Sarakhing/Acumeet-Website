import { WHATSAPP } from '@/constants/navigation';

const HREF = `https://wa.me/${WHATSAPP.number}?text=${encodeURIComponent(WHATSAPP.message)}`;

/** WhatsApp brand glyph (official mark, single path). */
function WhatsAppMark({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.43 9.43 0 0 1-4.8-1.32l-.35-.2-3.57.93.96-3.48-.23-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.89.99 6.67 2.77a9.37 9.37 0 0 1 2.76 6.68c0 5.2-4.24 9.44-9.44 9.44m8.04-17.48A11.3 11.3 0 0 0 12.05.7C5.78.7.68 5.8.68 12.06c0 2 .52 3.96 1.52 5.68L.58 23.62l6.02-1.58a11.33 11.33 0 0 0 5.44 1.39h.01c6.26 0 11.36-5.1 11.36-11.37 0-3.03-1.18-5.89-3.32-8.03" />
    </svg>
  );
}

/**
 * Floating "Chat on WhatsApp" link, bottom-right on every site page (the cookie banner sits
 * bottom-left). Opens WhatsApp with a short prefilled message to the footer number.
 * Phones show the round icon only; from sm up the pill carries a label.
 */
export default function WhatsAppChat() {
  return (
    <a
      href={HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Acumeet on WhatsApp"
      className="group fixed right-4 bottom-4 z-30 flex h-12 items-center gap-2.5 rounded-pill border border-black/[0.06] bg-surface-white pr-1.5 pl-1.5 text-[14px] font-medium text-ink-900 shadow-[0_8px_24px_-8px_rgba(16,16,28,0.25)] transition-shadow duration-200 hover:shadow-[0_10px_28px_-8px_rgba(16,16,28,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-900 sm:right-6 sm:bottom-6 sm:pr-5"
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
        <WhatsAppMark className="size-5" />
      </span>
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
