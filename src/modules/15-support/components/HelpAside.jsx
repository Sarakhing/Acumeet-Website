import { Link } from 'react-router';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/utils/cn';

const CONTACT = `${ROUTES.supportPage.overview}#ticket`;

/** Dark "contact support" box used in Help Center sidebars. */
function ContactBox({ title, text, compact }) {
  return (
    <div className={cn('bg-ink-800', compact ? 'rounded-2xl p-[18px]' : 'rounded-[20px] p-[22px]')}>
      <h2
        className={cn(
          'font-medium leading-[1.35] text-white',
          compact ? 'text-[15px]' : 'text-[18px]',
        )}
      >
        {title}
      </h2>
      <p
        className={cn(
          'mt-1.5 leading-[1.55] text-[#a9a9b8]',
          compact ? 'text-[13px]' : 'text-[14px]',
        )}
      >
        {text}
      </p>
      <Link
        to={CONTACT}
        className={cn(
          'mt-4 inline-flex rounded-pill bg-brand-blue font-medium leading-none text-white transition-colors hover:bg-brand-blue-deep',
          compact ? 'px-3.5 py-2 text-[13px]' : 'px-[18px] py-2.5 text-[14px]',
        )}
      >
        Contact support
      </Link>
    </div>
  );
}

/** Collection page sidebar (Figma "Still stuck?"). */
export const StillStuck = () => (
  <ContactBox
    title="Still stuck?"
    text="Tell us what you were trying to do and our support team will get back to you."
  />
);

/** Article page sidebar (Figma "Need more help?"). */
export const NeedMoreHelp = () => (
  <ContactBox compact title="Need more help?" text="Our team replies within one business day." />
);
