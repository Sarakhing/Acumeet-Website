import { useEffect, useId, useRef, useState } from 'react';
import usePrefersReducedMotion from '@/hooks/usePrefersReducedMotion';
import { cn } from '@/utils/cn';
import { LEVEL_TONES } from './content';

/**
 * Animated sample visuals for the "Meeting cost and risk" section and the assessment pop-ups.
 * Each plays every time it scrolls into view and resets once it has left the screen (or plays
 * straight away with `play`, in the pop-up), and shows its final state at once when the visitor
 * prefers reduced motion.
 */

/**
 * True while the element is on screen: turns on once `threshold` of it is visible and off only
 * when it has left entirely, so small scrolls at the edge don't restart it. With `force` it turns
 * on just after mounting and stays on.
 */
export function useReveal(force = false, threshold = 0.4) {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (reduced) return undefined;
    const node = ref.current;
    if (force || !node || typeof IntersectionObserver === 'undefined') {
      // Start empty for one frame so the fill still animates.
      let frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => setSeen(true));
      });
      return () => cancelAnimationFrame(frame);
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio >= threshold) setSeen(true);
        else if (!e.isIntersecting) setSeen(false);
      },
      { threshold: [0, threshold] },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [force, reduced, threshold]);
  return [ref, reduced || seen, reduced];
}

const EASE = 'cubic-bezier(0.2, 0.7, 0.2, 1)';

/** Counts from 0 to `value` each time `on` turns true, and back to 0 when it turns off. */
function useCount(value, on, reduced, ms = 1400) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (reduced) return undefined;
    let frame;
    if (!on) {
      frame = requestAnimationFrame(() => setN(0));
      return () => cancelAnimationFrame(frame);
    }
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / ms);
      setN(value * (1 - (1 - t) ** 3));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, on, reduced, ms]);
  return reduced ? value : n;
}

/** "₦336.6M – ₦645.3M", counting up. */
export function LeakageRange({ range, play, className }) {
  const [ref, on, reduced] = useReveal(play);
  const low = useCount(range[0], on, reduced);
  const high = useCount(range[1], on, reduced);
  return (
    <p
      ref={ref}
      aria-label={`₦${range[0]}M to ₦${range[1]}M`}
      className={cn(
        'font-medium tracking-[-1.2px] text-ink-900 tabular-nums',
        'text-[28px] leading-[1.15] min-[420px]:text-[32px] sm:text-[44px]',
        className,
      )}
    >
      <span aria-hidden="true">
        <span className="whitespace-nowrap">₦{low.toFixed(1)}M</span> <span className="text-ink-300">–</span>{' '}
        <span className="whitespace-nowrap">₦{high.toFixed(1)}M</span>
      </span>
    </p>
  );
}

/** "Where the time goes": labelled bars that fill one after another. */
export function TimeBars({ items, play }) {
  const [ref, on, reduced] = useReveal(play);
  const max = Math.max(...items.map((it) => it.pct)); // the largest share fills the track
  return (
    <ul ref={ref} className="flex flex-col gap-5">
      {items.map((it, i) => (
        <li key={it.label}>
          <div className="flex items-baseline justify-between gap-3 text-[13px] leading-5 text-ink-900">
            <span>{it.label}</span>
            <span className="font-mono text-[12px] text-ink-600">{it.pct}%</span>
          </div>
          <div className="mt-2 h-1 overflow-hidden rounded-pill bg-[#ececf1]">
            <div
              className={cn('h-full rounded-pill', it.color)}
              style={{
                width: on ? `${Math.round((it.pct / max) * 100)}%` : '0%',
                transition: reduced ? 'none' : `width 1s ${EASE} ${0.15 + i * 0.15}s`,
              }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

/** "Meeting maturity" radar: rings, spokes and a shape that grows out from the centre. */
export function MaturityRadar({ axes, play }) {
  const [ref, on, reduced] = useReveal(play);
  const S = 230;
  const c = S / 2;
  const r = 74;
  const n = axes.length;
  const at = (i, k) => {
    const a = -Math.PI / 2 + (i / n) * Math.PI * 2;
    return [c + r * k * Math.cos(a), c + r * k * Math.sin(a)];
  };
  const ring = (k) => axes.map((_, i) => at(i, k).join(',')).join(' ');
  const shape = axes.map(([, v], i) => at(i, v));
  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${S} ${S}`}
      role="img"
      aria-label={`Meeting maturity: ${axes.map(([l, v]) => `${l} ${Math.round(v * 100)}%`).join(', ')}`}
      className="mx-auto block w-full max-w-[260px] overflow-visible"
    >
      {[0.33, 0.66, 1].map((k) => (
        <polygon key={k} points={ring(k)} fill="none" stroke="#ececf1" />
      ))}
      {axes.map((_, i) => {
        const [x, y] = at(i, 1);
        return <line key={i} x1={c} y1={c} x2={x} y2={y} stroke="#ececf1" />;
      })}
      <g
        style={{
          transformOrigin: `${c}px ${c}px`,
          transform: on ? 'scale(1)' : 'scale(0)',
          opacity: on ? 1 : 0,
          transition: reduced ? 'none' : `transform 1.1s ${EASE} 0.2s, opacity 0.4s ease 0.2s`,
        }}
      >
        <polygon
          points={shape.map((p) => p.join(',')).join(' ')}
          fill="rgb(158 0 89 / 0.14)"
          stroke="#9e0059"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {shape.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3" fill="#9e0059" />
        ))}
      </g>
      {axes.map(([label], i) => {
        const [x, y] = at(i, 1.28);
        const anchor = Math.abs(x - c) < 4 ? 'middle' : x > c ? 'start' : 'end';
        return (
          <text
            key={label}
            x={x}
            y={y}
            dy="0.35em"
            textAnchor={anchor}
            className="fill-ink-600"
            style={{ fontSize: 10 }}
          >
            {label}
          </text>
        );
      })}
    </svg>
  );
}

// Score gauge (Figma "Score" 46:8666): conic gradient from 3 o'clock clockwise, drawn as thin
// overlapping slices because SVG has no conic gradients.
const ARC_STOPS = [
  [0, [255, 186, 0]],
  [7.75, [251, 171, 12]],
  [15.5, [248, 156, 24]],
  [31, [241, 125, 47]],
  [46.5, [234, 94, 71]],
  [62, [227, 64, 94]],
];
function colorAt(pct) {
  for (let i = 1; i < ARC_STOPS.length; i += 1) {
    const [p1, c1] = ARC_STOPS[i];
    const [p0, c0] = ARC_STOPS[i - 1];
    if (pct <= p1) {
      const t = (pct - p0) / (p1 - p0);
      return `rgb(${c0.map((v, k) => Math.round(v + (c1[k] - v) * t)).join(' ')})`;
    }
  }
  return `rgb(${ARC_STOPS.at(-1)[1].join(' ')})`;
}

/** Circular score out of 100; the arc fills and the number counts up. */
export function ScoreGauge({ score, play, size = 132, dark = false }) {
  const [ref, on, reduced] = useReveal(play, 0.6);
  const n = useCount(score, on, reduced);
  const maskId = `gauge-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const stroke = 14;
  const c = 66;
  const r = c - stroke / 2;
  const pt = (p) => {
    const a = (p / 100) * Math.PI * 2;
    return `${(c + r * Math.cos(a)).toFixed(3)} ${(c + r * Math.sin(a)).toFixed(3)}`;
  };
  const segments = Array.from({ length: Math.ceil(score / 0.5) }, (_, i) => {
    const from = i * 0.5;
    return { d: `M ${pt(from)} A ${r} ${r} 0 0 1 ${pt(Math.min(score, from + 0.65))}`, color: colorAt(from + 0.25) };
  });
  return (
    <div
      ref={ref}
      role="img"
      aria-label={`Maturity score: ${score} out of 100`}
      className="relative shrink-0"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 132 132" width={size} height={size} aria-hidden="true" className="block">
        <defs>
          <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="132" height="132">
            <circle
              cx={c}
              cy={c}
              r={r}
              fill="none"
              stroke="white"
              strokeWidth={stroke + 2}
              pathLength={100}
              strokeDasharray="100 100"
              strokeDashoffset={on ? 100 - score : 100}
              style={{ transition: reduced ? 'none' : `stroke-dashoffset 1.4s ${EASE} 0.15s` }}
            />
          </mask>
        </defs>
        <circle cx={c} cy={c} r={r} fill="none" stroke={dark ? '#262633' : '#e5e5eb'} strokeWidth={stroke} />
        <g mask={`url(#${maskId})`} fill="none" strokeWidth={stroke}>
          {segments.map((s) => (
            <path key={s.d} d={s.d} stroke={s.color} />
          ))}
        </g>
      </svg>
      <div aria-hidden="true" className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className={cn(
            'leading-none font-medium tracking-[-1px] tabular-nums',
            dark ? 'text-white' : 'text-brand-magenta',
          )}
          style={{ fontSize: Math.round(size / 3) }}
        >
          {Math.round(n)}
        </span>
        <span className={cn('mt-1 text-[12px]', dark ? 'text-ink-on-dark-muted' : 'text-ink-400')}>of 100</span>
      </div>
    </div>
  );
}

/** "Top gaps found": rows that slide in one by one, each with a severity pill. */
export function GapList({ gaps, play }) {
  const [ref, on, reduced] = useReveal(play);
  return (
    <ul ref={ref} className="flex flex-col gap-2.5">
      {gaps.map((g, i) => (
        <li
          key={g.label}
          className="flex items-center justify-between gap-3 rounded-[12px] border border-border-default bg-surface-white px-3.5 py-3"
          style={{
            opacity: on ? 1 : 0,
            transform: on ? 'none' : 'translateX(12px)',
            transition: reduced ? 'none' : `opacity 0.5s ease ${0.5 + i * 0.15}s, transform 0.6s ${EASE} ${0.5 + i * 0.15}s`,
          }}
        >
          <span className="text-[13px] leading-5 font-medium text-ink-900">{g.label}</span>
          <span
            className={cn(
              'inline-flex shrink-0 items-center gap-1.5 rounded-pill px-2.5 py-1 text-[12px] leading-4',
              LEVEL_TONES[g.level].pill,
            )}
          >
            <span aria-hidden="true" className={cn('size-1.5 rounded-full', LEVEL_TONES[g.level].dot)} />
            {g.level}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Icon tiles beside each card title. */
export function LeakageIcon() {
  return (
    <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-tint-magenta">
      <svg viewBox="0 0 20 20" className="size-5" fill="none">
        <circle cx="10" cy="10" r="7" fill="#9e0059" opacity="0.85" />
        <path d="M10 6v4l2.5 1.5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </span>
  );
}
export function GovernanceIcon() {
  return (
    <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-tint-blue">
      <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="#0060ff" strokeWidth="1.6" strokeLinecap="round">
        <path d="M4 5.5l1.2 1.2L7.5 4.4M4 10.5l1.2 1.2 2.3-2.3M4 15.5l1.2 1.2 2.3-2.3M10 5.5h6M10 10.5h6M10 15.5h6" />
      </svg>
    </span>
  );
}
