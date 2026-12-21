import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { EASE_EDITORIAL } from '../animations/presets.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

function getViewportTier() {
  if (typeof window === 'undefined') return 'desktop';
  if (window.matchMedia('(min-width: 1024px)').matches) return 'desktop';
  if (window.matchMedia('(min-width: 768px)').matches) return 'tablet';
  return 'mobile';
}

function useViewportTier() {
  const [tier, setTier] = useState(getViewportTier);

  useEffect(() => {
    const mqDesktop = window.matchMedia('(min-width: 1024px)');
    const mqTablet = window.matchMedia('(min-width: 768px)');
    const update = () => setTier(getViewportTier());
    mqDesktop.addEventListener('change', update);
    mqTablet.addEventListener('change', update);
    return () => {
      mqDesktop.removeEventListener('change', update);
      mqTablet.removeEventListener('change', update);
    };
  }, []);

  return tier;
}

const DESKTOP_NODES = [
  { cx: 78, cy: 96, active: true, illuminate: true, delay: 0.1 },
  { cx: 282, cy: 96, active: true, illuminate: true, delay: 0.16 },
  { cx: 78, cy: 204, active: false, illuminate: false, delay: 0.13 },
  { cx: 282, cy: 204, active: false, illuminate: true, delay: 0.2 },
  { cx: 180, cy: 62, active: false, illuminate: false, delay: 0.15 },
  { cx: 180, cy: 238, active: false, illuminate: false, delay: 0.22 },
];

/**
 * Full desktop SVG composition (1024px+):
 * 1. Nodes appear -> 2. Paths draw -> 3. Finite data packets travel ->
 * 4. Selected nodes illuminate briefly -> 5. Settles into a quiet static state.
 */
function DesktopArchitectureSvg({ reduced }) {
  return (
    <div className="w-full max-w-[420px] rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-card)] sm:p-6">
      <svg viewBox="0 0 360 300" className="w-full" fill="none">
        {/* Outer Swiss grid crosshairs */}
        <line x1="20" y1="150" x2="340" y2="150" stroke="var(--color-border)" strokeWidth="0.75" />
        <line x1="180" y1="20" x2="180" y2="280" stroke="var(--color-border)" strokeWidth="0.75" />

        {/* Dashed security perimeter boundary */}
        <motion.rect
          x="44"
          y="36"
          width="272"
          height="228"
          rx="2"
          stroke="var(--color-border-strong)"
          strokeWidth="1"
          strokeDasharray="4 4"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.18, ease: EASE_EDITORIAL }}
        />

        {/* Inner trust zone ring */}
        <motion.circle
          cx="180"
          cy="150"
          r="74"
          stroke="var(--color-border)"
          strokeWidth="1"
          initial={reduced ? false : { scale: 0.94, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.22, ease: EASE_EDITORIAL }}
        />

        {/* Step 2: Connection paths draw */}
        <motion.path
          d="M 78 96 L 146 96 L 180 130 L 214 96 L 282 96"
          stroke="var(--color-accent)"
          strokeWidth="1.5"
          initial={reduced ? false : { pathLength: 0, opacity: 0.2 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3, ease: EASE_EDITORIAL }}
        />
        <motion.path
          d="M 78 204 L 146 204 L 180 170 L 214 204 L 282 204"
          stroke="var(--color-border-strong)"
          strokeWidth="1.25"
          initial={reduced ? false : { pathLength: 0, opacity: 0.2 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.38, ease: EASE_EDITORIAL }}
        />
        <motion.path
          d="M 180 62 L 180 238"
          stroke="var(--color-accent)"
          strokeWidth="1"
          strokeOpacity="0.35"
          initial={reduced ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.5, delay: 0.42, ease: EASE_EDITORIAL }}
        />

        {/* Step 1: Central core square */}
        <motion.g
          initial={reduced ? false : { opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.34, delay: 0.12, ease: EASE_EDITORIAL }}
          style={{ transformOrigin: '180px 150px' }}
        >
          <rect
            x="164"
            y="134"
            width="32"
            height="32"
            rx="2"
            fill="var(--color-surface)"
            stroke="var(--color-accent)"
            strokeWidth="1.5"
          />
          <circle cx="180" cy="150" r="4" fill="var(--color-accent)" />
        </motion.g>

        {/* Step 1 & 4: Perimeter boundary nodes + restrained one-shot illumination */}
        {DESKTOP_NODES.map((pt, i) => (
          <motion.g
            key={i}
            initial={reduced ? false : { opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: pt.delay, ease: EASE_EDITORIAL }}
            style={{ transformOrigin: `${pt.cx}px ${pt.cy}px` }}
          >
            {pt.illuminate && !reduced && (
              <motion.circle
                cx={pt.cx}
                cy={pt.cy}
                r="7"
                stroke="var(--color-accent)"
                strokeWidth="1.25"
                initial={{ opacity: 0, scale: 1 }}
                animate={{ opacity: [0, 0.55, 0], scale: [1, 1.85, 2] }}
                transition={{ duration: 0.5, delay: 1.24 + i * 0.06, ease: EASE_EDITORIAL }}
                style={{ transformOrigin: `${pt.cx}px ${pt.cy}px` }}
              />
            )}
            <circle
              cx={pt.cx}
              cy={pt.cy}
              r="7"
              fill="var(--color-surface)"
              stroke={pt.active ? 'var(--color-accent)' : 'var(--color-border-strong)'}
              strokeWidth="1.25"
            />
            {pt.active && <circle cx={pt.cx} cy={pt.cy} r="2.5" fill="var(--color-accent)" />}
          </motion.g>
        ))}

        {/* Step 3: Finite single-pass data points traveling along paths, then settling */}
        {!reduced && (
          <>
            <motion.circle
              r="3"
              fill="var(--color-accent)"
              initial={{ cx: 78, cy: 96, opacity: 0 }}
              animate={{
                cx: [78, 146, 180, 214, 282],
                cy: [96, 96, 130, 96, 96],
                opacity: [0, 1, 1, 1, 0],
              }}
              transition={{
                duration: 0.72,
                delay: 0.76,
                times: [0, 0.29, 0.5, 0.71, 1],
                ease: 'linear',
              }}
            />
            <motion.circle
              r="2.5"
              fill="var(--color-accent)"
              fillOpacity="0.8"
              initial={{ cx: 78, cy: 204, opacity: 0 }}
              animate={{
                cx: [78, 146, 180, 214, 282],
                cy: [204, 204, 170, 204, 204],
                opacity: [0, 0.9, 0.9, 0.9, 0],
              }}
              transition={{
                duration: 0.72,
                delay: 0.9,
                times: [0, 0.29, 0.5, 0.71, 1],
                ease: 'linear',
              }}
            />
          </>
        )}

        {/* Precision calibration corner ticks */}
        <path d="M 16 24 L 16 12 L 28 12" stroke="var(--color-border-strong)" strokeWidth="1" />
        <path d="M 332 12 L 344 12 L 344 24" stroke="var(--color-border-strong)" strokeWidth="1" />
        <path d="M 16 276 L 16 288 L 28 288" stroke="var(--color-border-strong)" strokeWidth="1" />
        <path d="M 332 288 L 344 288 L 344 276" stroke="var(--color-border-strong)" strokeWidth="1" />
      </svg>

      <div className="mt-3 flex items-center justify-between border-t border-[var(--color-border)] pt-3 font-mono text-[10px] tracking-[0.14em] text-muted">
        <span>SYSTEMS · BOUNDARIES</span>
        <span className="text-accent">FLOW · STATE</span>
      </div>
    </div>
  );
}

/**
 * Tablet composition (768px–1023px):
 * Purpose-built horizontal topology (not scaled desktop SVG).
 */
function TabletArchitectureSvg({ reduced }) {
  const nodes = [
    { cx: 44, cy: 76, active: true, delay: 0.1 },
    { cx: 132, cy: 76, active: false, delay: 0.14 },
    { cx: 308, cy: 48, active: true, delay: 0.18 },
    { cx: 308, cy: 104, active: false, delay: 0.2 },
    { cx: 396, cy: 76, active: true, delay: 0.24 },
  ];

  return (
    <div className="w-full max-w-[540px] rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
      <svg viewBox="0 0 440 152" className="w-full" fill="none">
        {/* Horizontal axis crosshair */}
        <line x1="16" y1="76" x2="424" y2="76" stroke="var(--color-border)" strokeWidth="0.75" />

        {/* Security perimeter zone */}
        <motion.rect
          x="108"
          y="22"
          width="224"
          height="108"
          rx="2"
          stroke="var(--color-border-strong)"
          strokeWidth="1"
          strokeDasharray="4 4"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.16, ease: EASE_EDITORIAL }}
        />

        {/* Paths draw */}
        <motion.path
          d="M 44 76 L 220 76 L 264 48 L 308 48 L 352 76 L 396 76"
          stroke="var(--color-accent)"
          strokeWidth="1.5"
          initial={reduced ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.58, delay: 0.28, ease: EASE_EDITORIAL }}
        />
        <motion.path
          d="M 220 76 L 264 104 L 308 104 L 352 76"
          stroke="var(--color-border-strong)"
          strokeWidth="1.25"
          initial={reduced ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.5, delay: 0.36, ease: EASE_EDITORIAL }}
        />

        {/* Core square */}
        <motion.g
          initial={reduced ? false : { opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.32, delay: 0.14, ease: EASE_EDITORIAL }}
          style={{ transformOrigin: '220px 76px' }}
        >
          <rect
            x="206"
            y="62"
            width="28"
            height="28"
            rx="2"
            fill="var(--color-surface)"
            stroke="var(--color-accent)"
            strokeWidth="1.5"
          />
          <circle cx="220" cy="76" r="3.5" fill="var(--color-accent)" />
        </motion.g>

        {nodes.map((pt, i) => (
          <motion.g
            key={i}
            initial={reduced ? false : { opacity: 0, scale: 0.82 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.28, delay: pt.delay, ease: EASE_EDITORIAL }}
            style={{ transformOrigin: `${pt.cx}px ${pt.cy}px` }}
          >
            {pt.active && !reduced && i === 4 && (
              <motion.circle
                cx={pt.cx}
                cy={pt.cy}
                r="6.5"
                stroke="var(--color-accent)"
                strokeWidth="1.25"
                initial={{ opacity: 0, scale: 1 }}
                animate={{ opacity: [0, 0.55, 0], scale: [1, 1.85, 2] }}
                transition={{ duration: 0.6, delay: 1.32, ease: EASE_EDITORIAL }}
                style={{ transformOrigin: `${pt.cx}px ${pt.cy}px` }}
              />
            )}
            <circle
              cx={pt.cx}
              cy={pt.cy}
              r="6.5"
              fill="var(--color-surface)"
              stroke={pt.active ? 'var(--color-accent)' : 'var(--color-border-strong)'}
              strokeWidth="1.25"
            />
            {pt.active && <circle cx={pt.cx} cy={pt.cy} r="2.25" fill="var(--color-accent)" />}
          </motion.g>
        ))}

        {!reduced && (
          <motion.circle
            r="2.75"
            fill="var(--color-accent)"
            initial={{ cx: 44, cy: 76, opacity: 0 }}
            animate={{
              cx: [44, 220, 264, 308, 352, 396],
              cy: [76, 76, 48, 48, 76, 76],
              opacity: [0, 1, 1, 1, 1, 0],
            }}
            transition={{
              duration: 0.68,
              delay: 0.72,
              times: [0, 0.45, 0.59, 0.71, 0.85, 1],
              ease: 'linear',
            }}
          />
        )}
      </svg>

      <div className="mt-2.5 flex items-center justify-between border-t border-[var(--color-border)] pt-2.5 font-mono text-[10px] tracking-[0.14em] text-muted">
        <span>SYSTEMS · BOUNDARIES</span>
        <span className="text-accent">FLOW · STATE</span>
      </div>
    </div>
  );
}

/**
 * Mobile simplified composition (< 768px, max-width 340px, safe at 320px):
 * Clean 3-node boundary schematic with minimal geometric complexity.
 */
function MobileArchitectureSvg({ reduced }) {
  return (
    <div className="w-full max-w-[340px] rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3.5">
      <svg viewBox="0 0 296 96" className="w-full" fill="none">
        <line x1="12" y1="48" x2="284" y2="48" stroke="var(--color-border)" strokeWidth="0.75" />

        {/* Dashed trust perimeter */}
        <motion.rect
          x="96"
          y="16"
          width="104"
          height="64"
          rx="2"
          stroke="var(--color-border-strong)"
          strokeWidth="1"
          strokeDasharray="4 4"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.36, delay: 0.16, ease: EASE_EDITORIAL }}
        />

        {/* Primary orthogonal flow path */}
        <motion.path
          d="M 36 48 L 260 48"
          stroke="var(--color-accent)"
          strokeWidth="1.5"
          initial={reduced ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.52, delay: 0.28, ease: EASE_EDITORIAL }}
        />

        {/* Secondary bypass arc */}
        <motion.path
          d="M 36 48 L 112 28 L 184 28 L 260 48"
          stroke="var(--color-border-strong)"
          strokeWidth="1"
          initial={reduced ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.52, delay: 0.34, ease: EASE_EDITORIAL }}
        />

        {/* Core node */}
        <motion.g
          initial={reduced ? false : { opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: 0.12, ease: EASE_EDITORIAL }}
          style={{ transformOrigin: '148px 48px' }}
        >
          <rect
            x="136"
            y="36"
            width="24"
            height="24"
            rx="2"
            fill="var(--color-surface)"
            stroke="var(--color-accent)"
            strokeWidth="1.5"
          />
          <circle cx="148" cy="48" r="3" fill="var(--color-accent)" />
        </motion.g>

        {/* Left & Right boundary nodes */}
        {[
          { cx: 36, cy: 48, delay: 0.1 },
          { cx: 260, cy: 48, delay: 0.18, pulse: true },
        ].map((pt, i) => (
          <motion.g
            key={i}
            initial={reduced ? false : { opacity: 0, scale: 0.82 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.28, delay: pt.delay, ease: EASE_EDITORIAL }}
            style={{ transformOrigin: `${pt.cx}px ${pt.cy}px` }}
          >
            {pt.pulse && !reduced && (
              <motion.circle
                cx={pt.cx}
                cy={pt.cy}
                r="6"
                stroke="var(--color-accent)"
                strokeWidth="1.25"
                initial={{ opacity: 0, scale: 1 }}
                animate={{ opacity: [0, 0.55, 0], scale: [1, 1.8, 1.95] }}
                transition={{ duration: 0.55, delay: 1.25, ease: EASE_EDITORIAL }}
                style={{ transformOrigin: `${pt.cx}px ${pt.cy}px` }}
              />
            )}
            <circle
              cx={pt.cx}
              cy={pt.cy}
              r="6"
              fill="var(--color-surface)"
              stroke="var(--color-accent)"
              strokeWidth="1.25"
            />
            <circle cx={pt.cx} cy={pt.cy} r="2" fill="var(--color-accent)" />
          </motion.g>
        ))}

        {/* Single data pulse */}
        {!reduced && (
          <motion.circle
            r="2.5"
            fill="var(--color-accent)"
            initial={{ cx: 36, cy: 48, opacity: 0 }}
            animate={{ cx: [36, 148, 260], cy: [48, 48, 48], opacity: [0, 1, 0] }}
            transition={{ duration: 0.6, delay: 0.7, ease: 'linear' }}
          />
        )}
      </svg>

      <div className="mt-2 flex items-center justify-between border-t border-[var(--color-border)] pt-2 font-mono text-[9px] tracking-[0.14em] text-muted">
        <span>SYSTEMS · BOUNDARIES</span>
        <span className="text-accent">FLOW · STATE</span>
      </div>
    </div>
  );
}

/**
 * Custom art-directed Neo-Swiss geometric composition representing interconnected
 * system nodes, security boundaries, and deterministic data flow.
 * Renders a tailored schematic per viewport tier (`desktop`, `tablet`, `mobile`),
 * mounting only the active slot so offscreen breakpoints never duplicate animations.
 */
export function HeroBoundaryVisual({ slot = 'desktop' }) {
  const reduced = useReducedMotion();
  const tier = useViewportTier();

  if (slot === 'desktop' && tier !== 'desktop') return null;
  if (slot === 'compact' && tier === 'desktop') return null;

  if (tier === 'tablet') {
    return (
      <div className="relative flex w-full items-center justify-start" aria-hidden="true">
        <TabletArchitectureSvg reduced={reduced} />
      </div>
    );
  }

  if (tier === 'mobile') {
    return (
      <div className="relative flex w-full items-center justify-start" aria-hidden="true">
        <MobileArchitectureSvg reduced={reduced} />
      </div>
    );
  }

  return (
    <div
      className="relative flex w-full items-center justify-center lg:justify-end"
      aria-hidden="true"
    >
      <DesktopArchitectureSvg reduced={reduced} />
    </div>
  );
}
