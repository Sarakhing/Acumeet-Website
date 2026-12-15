import { useId } from 'react';
import { cn } from '@/utils/cn';
import { useCount, useReveal } from './visuals';

/**
 * "Instrument panel" visuals for the home Meeting cost and risk section. Each plays every
 * time it scrolls into view and resets once it has left the screen; with reduced motion the final
 * state shows at once.
 */
const EASE = 'cubic-bezier(0.2, 0.7, 0.2, 1)';

/** Bright versions of the brand colours, readable on the night background. */
export const ON_DARK = {
  'bg-brand-magenta': '#d6338f',
  'bg-brand-amber': '#ffba00',
  'bg-brand-blue': '#3d8bff',
  'bg-signal-green': '#2fb57a',
};

/** The brand colours as they are, for a white background. */
export const ON_LIGHT = {
  'bg-brand-magenta': '#9e0059',
  'bg-brand-amber': '#ffba00',
  'bg-brand-blue': '#0060ff',
  'bg-signal-green': '#12a05c',
};

/** Colours for each tone: `dark` on the night background, `light` on white. */
export const TONES = {
  dark: {
    fills: ON_DARK,
    text: 'text-white',
    muted: 'text-ink-on-dark-muted',
    faint: 'text-white/35',
    dash: 'text-white/30',
    rule: 'border-white/10',
    off: 'rgb(255 255 255 / 0.06)',
    track: 'rgb(255 255 255 / 0.08)',
    tick: 'rgb(255 255 255 / 0.25)',
    needle: '#fff',
    hub: '#15151f',
    meterOff: 'rgb(255 255 255 / 0.12)',
    severity: { Critical: '#f0565f', High: '#ffba00', Medium: '#3d8bff' },
  },
  light: {
    fills: ON_LIGHT,
    text: 'text-ink-900',
    muted: 'text-ink-600',
    faint: 'text-ink-400',
    dash: 'text-ink-900/25',
    rule: 'border-black/[0.08]',
    off: 'rgb(10 10 11 / 0.06)',
    track: 'rgb(10 10 11 / 0.07)',
    tick: 'rgb(10 10 11 / 0.22)',
    needle: '#0a0a0b',
    hub: '#fff',
    meterOff: 'rgb(10 10 11 / 0.1)',
    severity: { Critical: '#e4405f', High: '#f5a300', Medium: '#0060ff' },
  },
};

/** "₦336.6M – ₦645.3M", counting up. */
export function RangeCounter({ range, tone = 'dark' }) {
  const t = TONES[tone];
  const [ref, on, reduced] = useReveal();
  const low = useCount(range[0], on, reduced);
  const high = useCount(range[1], on, reduced);
  return (
    <p
      ref={ref}
      aria-label={`₦${range[0]}M to ₦${range[1]}M`}
      className={cn(
        'text-[28px] leading-[1.05] font-medium tracking-[-1px] tabular-nums min-[420px]:text-[32px] sm:text-[48px] sm:tracking-[-1.6px]',
        t.text,
      )}
    >
      <span aria-hidden="true">
        <span className="whitespace-nowrap">₦{low.toFixed(1)}M</span>{' '}
        <span className={t.dash}>–</span>{' '}
        <span className="whitespace-nowrap">₦{high.toFixed(1)}M</span>
      </span>
    </p>
  );
}

/**
 * 100 squares, one per 1% of the leakage, lighting up category by category.
 * items: [{ label, pct, color }] adding up to 100.
 */
export function LeakageGrid({ items, tone = 'dark' }) {
  const t = TONES[tone];
  const [ref, on, reduced] = useReveal();
  const cells = items.flatMap((it) => Array.from({ length: it.pct }, () => t.fills[it.color]));
  return (
    <div
      ref={ref}
      role="img"
      aria-label={`Where the leakage comes from: ${items.map((it) => `${it.label} ${it.pct}%`).join(', ')}`}
      className="grid grid-cols-[repeat(20,minmax(0,1fr))] gap-[3px] sm:grid-cols-[repeat(25,minmax(0,1fr))] sm:gap-[5px]"
    >
      {cells.map((color, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="aspect-square rounded-[3px]"
          style={{
            background: on ? color : t.off,
            opacity: on ? 0.92 : 1,
            transform: on ? 'scale(1)' : 'scale(0.6)',
            transition: reduced
              ? 'none'
              : `background-color 0.35s ease ${0.15 + i * 0.012}s, transform 0.5s ${EASE} ${0.15 + i * 0.012}s`,
          }}
        />
      ))}
    </div>
  );
}

/** Half dial from 0 to 100 with a needle that swings to `score`. */
export function HalfDial({ score, tone = 'dark' }) {
  const t = TONES[tone];
  const [ref, on, reduced] = useReveal(false, 0.5);
  const n = useCount(score, on, reduced);
  const gradId = `dial-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const W = 280;
  const cx = W / 2;
  const cy = 150;
  const r = 118;
  const arc = (from, to) => {
    const p = (v) => {
      const a = Math.PI * (1 - v / 100);
      return `${(cx + r * Math.cos(a)).toFixed(2)} ${(cy - r * Math.sin(a)).toFixed(2)}`;
    };
    return `M ${p(from)} A ${r} ${r} 0 0 1 ${p(to)}`;
  };
  const angle = on ? -90 + (score / 100) * 180 : -90;
  return (
    <div
      ref={ref}
      role="img"
      aria-label={`Maturity score: ${score} out of 100`}
      className="relative mx-auto w-full max-w-[300px]"
    >
      <svg viewBox={`0 0 ${W} 170`} className="block w-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#e3405e" />
            <stop offset="0.55" stopColor="#f17d2f" />
            <stop offset="1" stopColor="#ffba00" />
          </linearGradient>
        </defs>
        {/* ticks every 10 */}
        {Array.from({ length: 11 }, (_, i) => {
          const a = Math.PI * (1 - i / 10);
          const r1 = r + 14;
          const r2 = r + (i % 5 === 0 ? 24 : 19);
          return (
            <line
              key={i}
              x1={cx + r1 * Math.cos(a)}
              y1={cy - r1 * Math.sin(a)}
              x2={cx + r2 * Math.cos(a)}
              y2={cy - r2 * Math.sin(a)}
              stroke={t.tick}
              strokeWidth="1.2"
            />
          );
        })}
        <path d={arc(0, 100)} fill="none" stroke={t.track} strokeWidth="14" strokeLinecap="round" />
        <path
          d={arc(0, score)}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="14"
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray="100 100"
          strokeDashoffset={on ? 0 : 100}
          style={{ transition: reduced ? 'none' : `stroke-dashoffset 1.4s ${EASE} 0.15s` }}
        />
        <g
          style={{
            transform: `rotate(${angle}deg)`,
            transformOrigin: `${cx}px ${cy}px`,
            transition: reduced ? 'none' : `transform 1.6s cubic-bezier(0.34, 1.4, 0.5, 1) 0.15s`,
          }}
        >
          <line
            x1={cx}
            y1={cy}
            x2={cx}
            y2={cy - r + 22}
            stroke={t.needle}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>
        <circle cx={cx} cy={cy} r="7" fill={t.needle} />
        <circle cx={cx} cy={cy} r="3" fill={t.hub} />
      </svg>
      <div aria-hidden="true" className="mt-3 flex items-baseline justify-center gap-1.5">
        <span
          className={cn(
            'text-[44px] leading-none font-medium tracking-[-1.2px] tabular-nums',
            t.text,
          )}
        >
          {Math.round(n)}
        </span>
        <span className={cn('text-[14px]', t.muted)}>/ 100</span>
      </div>
    </div>
  );
}

const SEVERITY = { Critical: 3, High: 2, Medium: 1 };

/** Gaps as audit findings: name, level and a three-step severity meter, sliding in one by one. */
export function Findings({ gaps, tone = 'dark' }) {
  const t = TONES[tone];
  const [ref, on, reduced] = useReveal();
  return (
    <ul ref={ref} className={cn('border-t', t.rule)}>
      {gaps.map((g, i) => (
        <li
          key={g.label}
          className={cn('flex items-center gap-4 border-b py-3.5', t.rule)}
          style={{
            opacity: on ? 1 : 0,
            transform: on ? 'none' : 'translateY(8px)',
            transition: reduced
              ? 'none'
              : `opacity 0.5s ease ${0.6 + i * 0.15}s, transform 0.6s ${EASE} ${0.6 + i * 0.15}s`,
          }}
        >
          <span className={cn('font-mono text-[11px]', t.faint)}>0{i + 1}</span>
          <span className={cn('min-w-0 flex-1 text-[15px] leading-5', t.text)}>{g.label}</span>
          <span className="flex items-center gap-2.5">
            <span className={cn('text-[12px]', t.muted)}>{g.level}</span>
            <span aria-hidden="true" className="flex gap-[3px]">
              {[1, 2, 3].map((k) => (
                <span
                  key={k}
                  className="h-3 w-1.5 rounded-[2px]"
                  style={{
                    background: k <= SEVERITY[g.level] ? t.severity[g.level] : t.meterOff,
                  }}
                />
              ))}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}
