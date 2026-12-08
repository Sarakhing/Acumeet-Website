import { useEffect, useId, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { cn } from '@/utils/cn';
import { loadSupportIndex, searchSupport } from '../search';

/**
 * Support search (Figma 15.01 hero search bar). Searches every support page, guide and FAQ on the
 * device (see ../search.js) and lists the best matches as you type. Arrow keys move through the
 * results, Enter opens the highlighted (or first) one. With no match it points to the request form.
 * contactHref: where "Submit a request" goes when nothing matches.
 */
export default function SupportSearch({
  placeholder = 'Search guides, features and FAQs',
  contactHref = '#ticket',
}) {
  const uid = useId();
  const navigate = useNavigate();
  const box = useRef(null);
  const [q, setQ] = useState('');
  const [entries, setEntries] = useState(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  const load = () => {
    if (!entries) loadSupportIndex().then(setEntries);
  };
  const results = entries && q.trim() ? searchSupport(entries, q) : [];
  const showPanel = open && q.trim().length > 1;

  useEffect(() => {
    const close = (e) => {
      if (box.current && !box.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, []);

  const go = (r) => {
    setOpen(false);
    navigate(r.to);
  };

  return (
    <div ref={box} className="relative w-full max-w-[560px] text-left">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          const pick = results[active] ?? results[0];
          if (pick) go(pick);
          else setOpen(true);
        }}
        className="flex w-full items-center gap-2 rounded-pill border border-border-muted bg-surface-white p-1.5 pl-5 shadow-[0_8px_24px_rgb(11_11_18/0.06)] focus-within:border-brand-blue"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="shrink-0 text-ink-500"
        >
          <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        <label htmlFor={`${uid}-input`} className="sr-only">
          {placeholder}
        </label>
        <input
          id={`${uid}-input`}
          type="search"
          role="combobox"
          aria-expanded={showPanel}
          aria-controls={`${uid}-list`}
          aria-autocomplete="list"
          aria-activedescendant={active >= 0 ? `${uid}-opt-${active}` : undefined}
          autoComplete="off"
          value={q}
          onFocus={() => {
            load();
            setOpen(true);
          }}
          onChange={(e) => {
            load();
            setQ(e.target.value);
            setActive(-1);
            setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown' && results.length) {
              e.preventDefault();
              setActive((i) => (i + 1) % results.length);
            } else if (e.key === 'ArrowUp' && results.length) {
              e.preventDefault();
              setActive((i) => (i <= 0 ? results.length - 1 : i - 1));
            } else if (e.key === 'Escape') {
              setOpen(false);
            }
          }}
          placeholder={placeholder}
          className="min-w-0 flex-1 bg-transparent text-[15px] text-ink-900 outline-none placeholder:text-ink-500 [&::-webkit-search-cancel-button]:hidden"
        />
        <button
          type="submit"
          className="rounded-pill bg-brand-blue px-5 py-2.5 text-[14px] font-medium text-white hover:bg-[#0050d6]"
        >
          Search
        </button>
      </form>

      {showPanel && (
        <div className="absolute inset-x-0 top-[calc(100%+8px)] z-30 overflow-hidden rounded-[18px] border border-border-muted bg-surface-white shadow-[0_24px_48px_-16px_rgb(11_11_18/0.22)]">
          {!entries ? (
            <p className="px-5 py-4 text-[14px] text-ink-500">Searching…</p>
          ) : results.length ? (
            <ul id={`${uid}-list`} role="listbox" aria-label="Search results" className="py-2">
              {results.map((r, i) => (
                <li
                  key={`${r.kind}-${r.title}-${r.to}`}
                  id={`${uid}-opt-${i}`}
                  role="option"
                  aria-selected={i === active}
                >
                  <Link
                    to={r.to}
                    onClick={() => setOpen(false)}
                    onMouseEnter={() => setActive(i)}
                    className={cn('flex flex-col gap-1 px-5 py-3', i === active && 'bg-[#f5f7ff]')}
                  >
                    <span className="flex items-center gap-2 text-[12px] text-ink-500">
                      <span className="rounded-[6px] bg-[#f2f2f5] px-1.5 py-0.5 font-medium text-ink-700">
                        {r.kind}
                      </span>
                      {r.page && r.page !== r.title && <span className="truncate">{r.page}</span>}
                    </span>
                    <span className="text-[14.5px] font-medium text-ink-900">{r.title}</span>
                    {r.text && (
                      <span className="line-clamp-1 text-[13px] text-ink-600">{r.text}</span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div id={`${uid}-list`} className="flex flex-col gap-1 px-5 py-4 text-[14px]">
              <p className="text-ink-900">No results for “{q.trim()}”.</p>
              <p className="text-ink-600">
                Try different words, or{' '}
                <a
                  href={contactHref}
                  onClick={() => setOpen(false)}
                  className="font-medium text-brand-blue hover:underline"
                >
                  submit a request
                </a>{' '}
                and our team will help.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
