import { motion } from 'motion/react';
import { EASE_EDITORIAL } from '../animations/presets.js';

/**
 * Custom art-directed Neo-Swiss geometric composition representing interconnected
 * system nodes, security boundaries, and deterministic data flow.
 * Purely structural SVG; avoids decorative terminals or continuous motion.
 */
export function HeroBoundaryVisual() {
  return (
    <div
      className="relative flex w-full items-center justify-center lg:justify-end"
      aria-hidden="true"
    >
      <div className="w-full max-w-[420px] rounded-[2px] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-6">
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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
          />

          {/* Inner trust zone ring */}
          <motion.circle
            cx="180"
            cy="150"
            r="74"
            stroke="var(--color-border)"
            strokeWidth="1"
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
          />

          {/* Orthogonal system data-flow trace */}
          <motion.path
            d="M 78 96 L 146 96 L 180 130 L 214 96 L 282 96"
            stroke="var(--color-accent)"
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
          />
          <motion.path
            d="M 78 204 L 146 204 L 180 170 L 214 204 L 282 204"
            stroke="var(--color-border-strong)"
            strokeWidth="1.25"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.75, delay: 0.1, ease: EASE_EDITORIAL }}
          />
          <line
            x1="180"
            y1="62"
            x2="180"
            y2="238"
            stroke="var(--color-accent)"
            strokeWidth="1"
            strokeOpacity="0.35"
          />

          {/* Central core square */}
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

          {/* Perimeter boundary nodes */}
          {[
            { cx: 78, cy: 96, active: true },
            { cx: 282, cy: 96, active: true },
            { cx: 78, cy: 204, active: false },
            { cx: 282, cy: 204, active: false },
            { cx: 180, cy: 62, active: false },
            { cx: 180, cy: 238, active: false },
          ].map((pt, i) => (
            <g key={i}>
              <circle
                cx={pt.cx}
                cy={pt.cy}
                r="7"
                fill="var(--color-surface)"
                stroke={pt.active ? 'var(--color-accent)' : 'var(--color-border-strong)'}
                strokeWidth="1.25"
              />
              {pt.active && <circle cx={pt.cx} cy={pt.cy} r="2.5" fill="var(--color-accent)" />}
            </g>
          ))}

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
    </div>
  );
}
