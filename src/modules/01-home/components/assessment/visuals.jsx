import { useEffect, useId, useRef, useState } from 'react';
import usePrefersReducedMotion from '@/hooks/usePrefersReducedMotion';
import { cn } from '@/utils/cn';

/**
 * Shared motion helpers and the score gauge used by the assessment pop-up and instruments.
 * Each visual plays every time it scrolls into view and resets once it has left the screen (or plays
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
export function useCount(value, on, reduced, ms = 1400) {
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
    return {
      d: `M ${pt(from)} A ${r} ${r} 0 0 1 ${pt(Math.min(score, from + 0.65))}`,
      color: colorAt(from + 0.25),
    };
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
        <circle
          cx={c}
          cy={c}
          r={r}
          fill="none"
          stroke={dark ? '#262633' : '#e5e5eb'}
          strokeWidth={stroke}
        />
        <g mask={`url(#${maskId})`} fill="none" strokeWidth={stroke}>
          {segments.map((s) => (
            <path key={s.d} d={s.d} stroke={s.color} />
          ))}
        </g>
      </svg>
      <div
        aria-hidden="true"
        className="absolute inset-0 flex flex-col items-center justify-center"
      >
        <span
          className={cn(
            'leading-none font-medium tracking-[-1px] tabular-nums',
            dark ? 'text-white' : 'text-brand-magenta',
          )}
          style={{ fontSize: Math.round(size / 3) }}
        >
          {Math.round(n)}
        </span>
        <span className={cn('mt-1 text-[12px]', dark ? 'text-ink-on-dark-muted' : 'text-ink-400')}>
          of 100
        </span>
      </div>
    </div>
  );
}
