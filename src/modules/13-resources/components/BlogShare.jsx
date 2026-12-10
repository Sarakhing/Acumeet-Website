import { useState } from 'react';
import { Check, Link2, Mail } from 'lucide-react';
import { cn } from '@/utils/cn';

const brand = {
  linkedin: (
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.83v1.54h.06c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.13V21h-4v-5.02c0-1.2-.02-2.74-1.67-2.74-1.67 0-1.93 1.3-1.93 2.65V21h-4V9.75Z" />
  ),
  x: (
    <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.17h1.7L7.4 4.74H5.58l11.09 14.43Z" />
  ),
  facebook: (
    <path d="M13.5 21v-7.5h2.53l.38-2.94H13.5V8.69c0-.85.24-1.43 1.46-1.43h1.55V4.63A20.9 20.9 0 0 0 14.25 4.5c-2.24 0-3.77 1.37-3.77 3.88v2.18H7.95v2.94h2.53V21h3.02Z" />
  ),
};

function Brand({ name }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
      {brand[name]}
    </svg>
  );
}

/** Share on LinkedIn, X, Facebook, by email, or copy the link. */
export default function BlogShare({ title, url, className, label = 'Share' }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    [
      'LinkedIn',
      `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
      <Brand key="l" name="linkedin" />,
    ],
    ['X', `https://x.com/intent/post?url=${u}&text=${t}`, <Brand key="x" name="x" />],
    [
      'Facebook',
      `https://www.facebook.com/sharer/sharer.php?u=${u}`,
      <Brand key="f" name="facebook" />,
    ],
    [
      'Email',
      `mailto:?subject=${t}&body=${u}`,
      <Mail key="m" className="size-4" aria-hidden="true" />,
    ],
  ];
  const btn =
    'flex size-9 items-center justify-center rounded-full border border-[#e4e4e7] text-ink-800 transition-colors hover:border-ink-900 hover:bg-ink-900 hover:text-white';

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: nothing to do */
    }
  };

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      <p className="text-[13px] font-medium text-ink-900">{label}</p>
      <ul className="flex flex-wrap gap-2">
        {links.map(([name, href, icon]) => (
          <li key={name}>
            <a
              href={href}
              target={name === 'Email' ? undefined : '_blank'}
              rel="noopener noreferrer"
              aria-label={`Share on ${name}`}
              className={btn}
            >
              {icon}
            </a>
          </li>
        ))}
        <li>
          <button
            type="button"
            onClick={copy}
            aria-label={copied ? 'Link copied' : 'Copy link'}
            className={cn(
              btn,
              copied &&
                'border-[#16a34a] bg-[#16a34a] text-white hover:border-[#16a34a] hover:bg-[#16a34a]',
            )}
          >
            {copied ? (
              <Check className="size-4" aria-hidden="true" />
            ) : (
              <Link2 className="size-4" aria-hidden="true" />
            )}
          </button>
        </li>
      </ul>
      <span aria-live="polite" className="sr-only">
        {copied ? 'Link copied to clipboard' : ''}
      </span>
    </div>
  );
}
