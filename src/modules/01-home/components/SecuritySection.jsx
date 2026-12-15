import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router';
import Container from '@/components/ui/Container';
import usePrefersReducedMotion from '@/hooks/usePrefersReducedMotion';
import { cn } from '@/utils/cn';
import { CONTROLS } from './security/controls';

const STEP_MS = 6000;
const SIZE = 480;
const C = SIZE / 2;
const R = 200;
const N = CONTROLS.length;
const STEP_DEG = 360 / N;
const ARC = (2 * Math.PI * R) / N; // length of one step along the ring

/** A point on the ring, `deg` clockwise from the top. */
function at(deg, r = R) {
  const a = (deg * Math.PI) / 180;
  return [C + r * Math.sin(a), C - r * Math.cos(a)];
}

/**
 * Home "Your data. Your rules.": a precision dial. A thin ring with a fine bezel and one
 * marker per control turns to bring the chosen control to the top; a hairline traces towards the
 * next marker while the dial waits. The centre states that control's setting for one meeting in
 * plain type. The list beside it names every control, opens the chosen one and turns the dial.
 */
export default function SecuritySection() {
  const headingId = `${useId()}-security-heading`;
  const reduced = usePrefersReducedMotion();
  const ref = useRef(null);
  const [turn, setTurn] = useState(0); // counts steps, so the ring always turns the short way
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const active = ((turn % N) + N) % N;

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(node);
    return () => io.disconnect();
  }, []);

  const running = auto && !paused && inView && !reduced;
  useEffect(() => {
    if (!running) return undefined;
    const t = window.setTimeout(() => setTurn((x) => x + 1), STEP_MS);
    return () => window.clearTimeout(t);
  }, [turn, running]);

  const pick = (i) => {
    setAuto(false);
    setTurn((x) => x + (((i - active + N + 2) % N) - 2));
  };

  const { setting } = CONTROLS[active];
  const spin = reduced ? 'none' : 'transform 1.1s cubic-bezier(0.65, 0, 0.35, 1)';
  const [tx, ty] = at(0);
  const [ax, ay] = at(STEP_DEG);

  return (
    <section
      ref={ref}
      aria-labelledby={headingId}
      className="bg-surface-dark py-20 sm:py-24 lg:py-32"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <Container className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)] lg:gap-20">
        <div>
          <h2
            id={headingId}
            className="text-[38px] leading-[1.05] font-medium tracking-[-1.1px] text-balance text-ink-on-dark sm:text-[48px] sm:tracking-[-1.44px] lg:text-[56px] lg:tracking-[-1.7px]"
          >
            Your data. Your rules.
          </h2>
          <p className="mt-5 max-w-[480px] text-[16px] leading-[1.55] text-[#a3a3b5] sm:text-[17px]">
            You decide who sees each meeting and how long it is kept. Meeting data is never used to
            train public AI models, and Enterprise plans add SSO, audit logs and your own storage
            and keys.
          </p>

          <ol className="mt-10 max-w-[480px] border-t border-white/10">
            {CONTROLS.map((c, i) => {
              const on = i === active;
              return (
                <li key={c.title} className="border-b border-white/10">
                  <button
                    type="button"
                    onClick={() => pick(i)}
                    onFocus={() => setPaused(true)}
                    onBlur={() => setPaused(false)}
                    aria-expanded={on}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    <span
                      className={cn(
                        'text-[17px] leading-6 transition-colors duration-500',
                        on ? 'font-medium text-white' : 'text-[#8c8ca0] hover:text-white',
                      )}
                    >
                      {c.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        'size-1.5 shrink-0 rounded-full transition-colors duration-500',
                        on ? 'bg-white' : 'bg-white/15',
                      )}
                    />
                  </button>
                  <div
                    className={cn(
                      'grid transition-[grid-template-rows] duration-500 ease-out',
                      on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[420px] text-[15px] leading-[1.6] text-[#a3a3b5]">
                        {c.detail}
                      </p>
                      <Link
                        to={c.to}
                        tabIndex={on ? undefined : -1}
                        className="mt-3 mb-5 inline-block text-[14px] font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
                      >
                        Learn about {c.title.toLowerCase()}
                      </Link>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Dial */}
        <div className="relative mx-auto aspect-square w-full max-w-[400px] lg:order-none lg:max-w-[480px]">
          <svg
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            className="absolute inset-0 size-full"
            aria-hidden="true"
          >
            <g
              style={{
                transform: `rotate(${-turn * STEP_DEG}deg)`,
                transformOrigin: `${C}px ${C}px`,
                transition: spin,
              }}
            >
              {/* bezel: a fine tick every 3 degrees, inside the ring */}
              {Array.from({ length: 120 }, (_, k) => {
                const deg = k * 3;
                const major = deg % 30 === 0;
                const [x1, y1] = at(deg, R - (major ? 12 : 7));
                const [x2, y2] = at(deg, R - 3);
                return (
                  <line
                    key={k}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={`rgb(255 255 255 / ${major ? 0.22 : 0.09})`}
                    strokeWidth="1"
                  />
                );
              })}
              <circle cx={C} cy={C} r={R} fill="none" stroke="rgb(255 255 255 / 0.16)" />
              {/* one marker per control */}
              {CONTROLS.map((c, i) => {
                const [x, y] = at(i * STEP_DEG);
                const on = i === active;
                return (
                  <circle
                    key={c.title}
                    cx={x}
                    cy={y}
                    r={on ? 6 : 4}
                    fill={on ? '#fff' : '#0e0e14'}
                    stroke={on ? '#fff' : 'rgb(255 255 255 / 0.45)'}
                    strokeWidth="1.25"
                    style={{ transition: 'r 0.5s ease, fill 0.5s ease' }}
                  />
                );
              })}
            </g>

            {/* the wait before the next turn, traced along the ring */}
            {running && (
              <path
                key={turn}
                d={`M ${tx} ${ty} A ${R} ${R} 0 0 1 ${ax} ${ay}`}
                fill="none"
                stroke="#fff"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeDasharray={ARC}
                strokeDashoffset={ARC}
                style={{ animation: `dial-trace ${STEP_MS}ms linear forwards` }}
              />
            )}
            {/* fixed index above the top marker */}
            <line x1={C} y1={C - R - 26} x2={C} y2={C - R - 12} stroke="#fff" strokeWidth="1.25" />
          </svg>

          {/* the chosen control's setting, stated plainly */}
          <div
            className="absolute inset-[22%] flex flex-col items-center justify-center text-center"
            aria-live="polite"
          >
            <p className="text-[11px] leading-4 text-[#8c8ca0] sm:text-[12px]">
              Board risk committee
            </p>
            <div key={active} className="motion-safe:animate-fade-up">
              <p className="mt-3 text-[12px] leading-4 text-[#a3a3b5] sm:text-[13px]">
                {setting.label}
              </p>
              <p className="mt-2 text-[22px] leading-[1.15] font-medium tracking-[-0.5px] text-balance text-white sm:text-[28px] sm:tracking-[-0.7px]">
                {setting.value}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
