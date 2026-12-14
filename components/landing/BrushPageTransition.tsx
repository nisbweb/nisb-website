'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

interface BrushNavDetail {
  href: string;
  label?: string;
}

interface ActiveLabel {
  code: string;
  label: string;
}

const SECTION_META: Record<string, { code: string; label: string }> = {
  '#hero': { code: '01', label: 'HOME' },
  '#legacy': { code: '02', label: 'LEGACY' },
  '#awards': { code: '03', label: 'AWARDS' },
  '#events': { code: '04', label: 'EVENTS' },
  '#fests': { code: '05', label: 'FESTS' },
  '#activities': { code: '06', label: 'ACTIVITIES' },
  '#publications': { code: '07', label: 'PUBLICATIONS' },
  '#media': { code: '08', label: 'MEDIA' },
  '#nisbits': { code: '09', label: 'NISBITS' },
  '#team': { code: '10', label: 'CORE TEAM' },
  '#chapters': { code: '11', label: 'CHAPTERS' },
  '#contact': { code: '12', label: 'CONTACT' },
};

// 5 overlapping organic brush bands spanning 0-100vh with staggered timing
const BRUSH_BANDS = [
  { top: '-8%', height: '30%', skew: '-2.2deg', staggerMs: 0, accentLeadPct: 2.8 },
  { top: '14%', height: '29%', skew: '1.6deg', staggerMs: 28, accentLeadPct: 3.6 },
  { top: '36%', height: '30%', skew: '-1.8deg', staggerMs: 14, accentLeadPct: 3.1 },
  { top: '58%', height: '29%', skew: '2deg', staggerMs: 36, accentLeadPct: 3.8 },
  { top: '79%', height: '30%', skew: '-1.5deg', staggerMs: 22, accentLeadPct: 2.6 },
];

type LenisLike = {
  scrollTo: (target: HTMLElement | number, opts?: { immediate?: boolean; offset?: number }) => void;
};

/**
 * Dispatches a brush wipe navigation to an in-page section on all viewports.
 * Falls back to instant jump when prefers-reduced-motion is enabled.
 */
export function navigateWithBrush(href: string, label?: string) {
  if (typeof window === 'undefined') return;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    const targetEl = document.querySelector(href);
    targetEl?.scrollIntoView({ behavior: 'auto' });
    return;
  }

  window.dispatchEvent(
    new CustomEvent<BrushNavDetail>('nisb:brushNavigate', {
      detail: { href, label },
    })
  );
}

function jumpToSection(targetEl: HTMLElement) {
  const lenis = (window as Window & { __nisbLenis?: LenisLike }).__nisbLenis;
  if (lenis) {
    lenis.scrollTo(targetEl, { immediate: true });
    return;
  }
  const top = targetEl.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top, behavior: 'auto' });
}

export default function BrushPageTransition() {
  const [isActive, setIsActive] = useState(false);
  const [activeLabel, setActiveLabel] = useState<ActiveLabel>({ code: '01', label: 'HOME' });

  const accentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const inkRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stampRef = useRef<HTMLDivElement | null>(null);
  const runningAnimsRef = useRef<Animation[]>([]);
  const timersRef = useRef<number[]>([]);
  const rafRef = useRef<number | null>(null);

  const cancelOngoing = useCallback(() => {
    runningAnimsRef.current.forEach((anim) => {
      try {
        anim.cancel();
      } catch {
        // Ignore already-finished animations
      }
    });
    runningAnimsRef.current = [];
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const startBrushTransition = useCallback(
    (href: string, customLabel?: string) => {
      if (!href || !href.startsWith('#') || href.length < 2) return;
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const targetEl = document.querySelector(href) as HTMLElement | null;
      if (!targetEl) return;

      if (prefersReduced) {
        targetEl.scrollIntoView({ behavior: 'auto' });
        return;
      }

      const rect = targetEl.getBoundingClientRect();
      if (Math.abs(rect.top) < 40) return;

      cancelOngoing();

      const direction: 1 | -1 = rect.top >= 0 ? 1 : -1;
      const meta = SECTION_META[href] || {
        code: '★',
        label: (customLabel || href.replace('#', '')).toUpperCase(),
      };

      setActiveLabel({
        code: meta.code,
        label: (customLabel || meta.label).toUpperCase(),
      });
      setIsActive(true);

      // Wait one rAF so the overlay is visible before starting compositor WAAPI timelines
      rafRef.current = requestAnimationFrame(() => {
        const enterX = direction === 1 ? '-112%' : '112%';
        const coverX = '0%';
        const exitX = direction === 1 ? '112%' : '-112%';

        const totalDuration = 860;
        const anims: Animation[] = [];

        // Single uninterrupted compositor-thread keyframe sweep per band (zero mid-flight stalls)
        BRUSH_BANDS.forEach((band, idx) => {
          const accentEl = accentRefs.current[idx];
          const inkEl = inkRefs.current[idx];
          const accentLead = `${direction * band.accentLeadPct}%`;

          if (accentEl) {
            const anim = accentEl.animate(
              [
                { transform: `translate3d(${enterX}, 0, 0)`, offset: 0, easing: 'cubic-bezier(0.76, 0, 0.24, 1)' },
                { transform: `translate3d(${accentLead}, 0, 0)`, offset: 0.36, easing: 'linear' },
                { transform: `translate3d(${accentLead}, 0, 0)`, offset: 0.48, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
                { transform: `translate3d(${exitX}, 0, 0)`, offset: 1 },
              ],
              {
                duration: totalDuration,
                delay: band.staggerMs,
                fill: 'both',
              }
            );
            anims.push(anim);
          }

          if (inkEl) {
            const anim = inkEl.animate(
              [
                { transform: `translate3d(${enterX}, 0, 0)`, offset: 0, easing: 'cubic-bezier(0.76, 0, 0.24, 1)' },
                { transform: `translate3d(${coverX}, 0, 0)`, offset: 0.38, easing: 'linear' },
                { transform: `translate3d(${coverX}, 0, 0)`, offset: 0.50, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
                { transform: `translate3d(${exitX}, 0, 0)`, offset: 1 },
              ],
              {
                duration: totalDuration,
                delay: band.staggerMs + 24,
                fill: 'both',
              }
            );
            anims.push(anim);
          }
        });

        // Smooth compositor-only stamp (transform + opacity only, no expensive blur filter)
        if (stampRef.current) {
          const stampAnim = stampRef.current.animate(
            [
              { opacity: 0, transform: 'translate3d(0, 12px, 0) scale(0.94)', offset: 0, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
              { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)', offset: 0.34, easing: 'linear' },
              { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)', offset: 0.56, easing: 'cubic-bezier(0.4, 0, 1, 1)' },
              { opacity: 0, transform: 'translate3d(0, -10px, 0) scale(1.03)', offset: 1 },
            ],
            {
              duration: totalDuration,
              fill: 'both',
            }
          );
          anims.push(stampAnim);
        }

        runningAnimsRef.current = anims;

        // Teleport scroll cleanly inside the peak opaque hold window (~390ms)
        const jumpTimer = window.setTimeout(() => {
          jumpToSection(targetEl);
        }, 390);

        // Hide the pre-warmed overlay once the final staggered stroke clears the viewport
        const doneTimer = window.setTimeout(() => {
          setIsActive(false);
          runningAnimsRef.current = [];
        }, totalDuration + 75);

        timersRef.current = [jumpTimer, doneTimer];
      });
    },
    [cancelOngoing]
  );

  useEffect(() => {
    const onBrushEvent = (e: Event) => {
      const detail = (e as CustomEvent<BrushNavDetail>).detail;
      if (detail?.href) {
        startBrushTransition(detail.href, detail.label);
      }
    };

    const onDocumentClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }

      const anchor = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      e.preventDefault();
      startBrushTransition(href, anchor.dataset.brushLabel);
    };

    window.addEventListener('nisb:brushNavigate', onBrushEvent);
    document.addEventListener('click', onDocumentClick);

    return () => {
      cancelOngoing();
      window.removeEventListener('nisb:brushNavigate', onBrushEvent);
      document.removeEventListener('click', onDocumentClick);
    };
  }, [cancelOngoing, startBrushTransition]);

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[9998] overflow-hidden ${
        isActive ? 'visible' : 'invisible'
      }`}
      style={{ contain: 'layout style paint' }}
      aria-hidden="true"
    >
      {/* Pre-mounted, GPU-promoted brush bands for zero-jank first frame */}
      {BRUSH_BANDS.map((band, idx) => (
        <div
          key={idx}
          className="absolute -left-[12%] w-[124%]"
          style={{
            top: band.top,
            height: band.height,
            transform: `skewY(${band.skew}) translateZ(0)`,
          }}
        >
          {/* Leading Accent Under-Stroke */}
          <div
            ref={(el) => {
              accentRefs.current[idx] = el;
            }}
            className="absolute inset-0 will-change-transform"
            style={{ transform: 'translate3d(-112%, 0, 0)' }}
          >
            <svg viewBox="0 0 1200 280" preserveAspectRatio="none" className="w-full h-full opacity-90">
              <path
                d="M34,18 C250,4 520,26 810,10 C990,2 1120,16 1188,12 L1158,64 L1194,108 L1152,158 L1190,210 L1164,266 C940,278 670,260 400,272 C200,280 70,264 16,270 L46,216 L10,162 L48,108 L14,58 Z"
                fill="var(--accent)"
              />
            </svg>
          </div>

          {/* Primary Ink Bristle Stroke */}
          <div
            ref={(el) => {
              inkRefs.current[idx] = el;
            }}
            className="absolute inset-0 will-change-transform"
            style={{ transform: 'translate3d(-112%, 0, 0)' }}
          >
            <svg viewBox="0 0 1200 280" preserveAspectRatio="none" className="w-full h-full">
              <defs>
                <linearGradient id={`brushInk-${idx}`} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#02050c" />
                  <stop offset="50%" stopColor="#071124" />
                  <stop offset="100%" stopColor="#030712" />
                </linearGradient>
              </defs>
              <path
                d="M40,12 C270,0 540,22 830,6 C1010,-2 1130,14 1188,16 L1152,60 L1194,104 L1148,148 L1190,198 L1156,246 L1182,272 C950,282 680,264 410,276 C210,284 72,268 20,274 L52,226 L12,176 L56,126 L16,78 L48,36 Z"
                fill={`url(#brushInk-${idx})`}
              />
              {/* Crisp Dry-Brush Bristle Streaks */}
              <path
                d="M110,76 C370,68 650,84 1080,72"
                stroke="var(--accent)"
                strokeOpacity="0.26"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M160,206 C460,214 780,196 1110,208"
                stroke="#ffffff"
                strokeOpacity="0.09"
                strokeWidth="1.75"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </div>
        </div>
      ))}

      {/* Center Section Stamp (GPU-only transform + opacity) */}
      <div className="absolute inset-0 flex items-center justify-center px-4">
        <div
          ref={stampRef}
          className="will-change-transform flex flex-col items-center gap-1.5 sm:gap-2 px-6 py-4 sm:px-9 sm:py-5 rounded-2xl border border-white/15 bg-[#040914]/95 max-w-[90vw] text-center"
          style={{ opacity: 0 }}
        >
          <div className="flex items-center gap-2 sm:gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
            <span className="text-[10px] sm:text-xs font-mono font-bold tracking-[0.3em] sm:tracking-[0.35em] text-[var(--accent)] uppercase">
              NISB // {activeLabel.code}
            </span>
          </div>
          <div className="relative">
            <span
              aria-hidden="true"
              className="absolute -top-0.5 sm:-top-1 left-1 sm:left-1.5 text-2xl sm:text-3xl xl:text-5xl font-extrabold uppercase font-display tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.18)] select-none"
            >
              {activeLabel.label}
            </span>
            <span className="relative text-2xl sm:text-3xl xl:text-5xl font-extrabold uppercase font-display tracking-tight text-white">
              {activeLabel.label}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
