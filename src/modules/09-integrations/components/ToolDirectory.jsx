import { useState } from 'react';
import { Link } from 'react-router';
import { Search } from 'lucide-react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/blocks/SectionHeading';
import { FilterChips } from '@/modules/13-resources/components/ResourceListing';
import { ROUTES } from '@/constants/routes';

function ToolCard({ tool }) {
  return (
    <Link
      to={tool.to}
      className="group flex h-full flex-col gap-3 rounded-[24px] border border-border-muted bg-surface-white p-6 transition-shadow hover:shadow-mock"
    >
      <span className="flex items-start justify-between gap-3">
        <span className="flex size-14 items-center justify-center rounded-[16px] border border-border-muted bg-surface-muted">
          <img src={tool.logo} alt="" className="size-8 object-contain" />
        </span>
        {tool.note && (
          <span className="rounded-pill bg-[#f4f1fa] px-2.5 py-1 text-[12px] font-medium text-[#6b3fd4]">
            {tool.note}
          </span>
        )}
      </span>
      <span className="mt-2 flex flex-col gap-1">
        <h3 className="text-[20px] font-medium leading-[1.3] text-ink-900">{tool.name}</h3>
        <span className="text-[13px] text-ink-600">{tool.category}</span>
      </span>
      <p className="text-[15px] leading-[1.5] text-ink-700">{tool.body}</p>
      <span className="mt-auto flex items-center gap-1.5 pt-2 text-[13px] font-medium text-ink-800">
        See how to connect
        <span
          aria-hidden="true"
          className="text-brand-magenta transition-transform group-hover:translate-x-0.5"
        >
          →
        </span>
      </span>
    </Link>
  );
}

/**
 * The integrations list: search, category chips and a card per tool, each opening its setup guide.
 * tools: content/tools.js; categories: chip labels, the first one showing everything.
 */
export default function ToolDirectory({ id, title, accent, lead, tools, categories }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const q = query.trim().toLowerCase();
  const shown = tools.filter(
    (t) =>
      (category === categories[0] || t.category === category) &&
      `${t.name} ${t.category} ${t.body}`.toLowerCase().includes(q),
  );

  return (
    <section id={id} className="scroll-mt-20 bg-surface-muted py-16 lg:py-28">
      <Container width="wide" className="flex flex-col gap-8 lg:gap-10">
        <SectionHeading title={title} accent={accent} lead={lead} titleSize={48} />
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <FilterChips chips={categories} active={category} onChange={setCategory} />
          <div className="relative w-full lg:w-[280px] lg:shrink-0">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-600"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search integrations"
              aria-label="Search integrations"
              className="h-10 w-full rounded-[10px] border border-[#e4e4e7] bg-surface-white pl-10 pr-3 text-[14px] text-ink-900 outline-none transition-colors placeholder:text-[#8b90a3] focus:border-brand-blue"
            />
          </div>
        </div>
        <p role="status" className="sr-only">
          {shown.length === 1 ? '1 integration' : `${shown.length} integrations`}
        </p>
        {shown.length > 0 ? (
          <ul data-no-reveal className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((t) => (
              <li key={t.name}>
                <ToolCard tool={t} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex flex-col items-center gap-3 rounded-[24px] border border-border-muted bg-surface-white px-6 py-14 text-center">
            <p className="text-[20px] font-medium text-ink-900">No integrations found</p>
            <p className="max-w-[460px] text-[15px] leading-[1.55] text-ink-700">
              Try another search, or{' '}
              <Link to={ROUTES.contactSales} className="font-medium text-brand-blue underline">
                tell us which tool you need
              </Link>
              .
            </p>
          </div>
        )}
      </Container>
    </section>
  );
}
