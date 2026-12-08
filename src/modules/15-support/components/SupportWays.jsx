import { Link } from 'react-router';
import { Activity, LifeBuoy, Ticket } from 'lucide-react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/blocks/SectionHeading';

const ICONS = { ticket: Ticket, status: Activity, plans: LifeBuoy };

/**
 * Support 15.01 "More ways to get help": a heading over three equal link cards. Each card has an icon,
 * a title, a short description, a short line on when to use it, and a link.
 * items: [{ icon: 'ticket' | 'status' | 'plans', title, body, when, link, to }]
 */
export default function SupportWays({ eyebrow, title, accent, lead, items = [] }) {
  return (
    <section className="bg-surface-muted py-16 lg:py-28">
      <Container width="wide" className="flex flex-col gap-10 lg:gap-14">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          accent={accent}
          lead={lead}
          titleSize={44}
          flush
        />
        <ul className="grid grid-cols-[minmax(0,1fr)] gap-5 md:grid-cols-3">
          {items.map(({ icon, title: t, body, when, link = 'Open', to }) => {
            const Icon = ICONS[icon] ?? Ticket;
            return (
              <li key={t} className="min-w-0">
                <Link
                  to={to}
                  className="group flex h-full flex-col gap-5 rounded-[20px] border border-border-muted bg-surface-white p-6 transition-[box-shadow,border-color] hover:border-ink-900/15 hover:shadow-mock lg:p-7"
                >
                  <span className="flex size-11 items-center justify-center rounded-[12px] bg-[#eef3ff] text-brand-blue">
                    <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
                  </span>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-[20px] font-medium leading-[1.3] tracking-[-0.4px] text-ink-900">
                      {t}
                    </h3>
                    <p className="text-[15px] leading-[1.55] text-ink-700">{body}</p>
                  </div>
                  {when && (
                    <p className="border-t border-border-muted pt-4 text-[13.5px] leading-[1.5] text-ink-600">
                      {when}
                    </p>
                  )}
                  <span className="mt-auto inline-flex items-center gap-1.5 text-[14px] font-medium text-brand-blue">
                    {link}
                    <span
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
