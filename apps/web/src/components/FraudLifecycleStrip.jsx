import { motion } from 'motion/react';
import { EASE_EDITORIAL } from '../animations/presets.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

const LIFECYCLE_STAGES = [
  'FRAUD_REPORTED',
  'TRIAGED',
  'INVESTIGATING',
  'EVIDENCE_COLLECTED',
  'ACTION_INITIATED',
  'ACTION_CONFIRMED',
  'RESOLVED',
  'RECONCILED',
];

/**
 * Architectural state-machine strip documenting the eight deterministic
 * Digital Rakshak fraud lifecycle transitions without live status fakery.
 */
export function FraudLifecycleStrip() {
  const reduced = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduced ? 0 : 0.04,
        delayChildren: reduced ? 0 : 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduced ? 0 : 0.32, ease: EASE_EDITORIAL },
    },
  };

  return (
    <div className="mt-7 min-w-0 border-t border-[var(--color-border)] pt-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
          Deterministic Lifecycle Sequence
        </span>
        <span className="font-mono text-[10px] text-muted">
          8-Stage State Chain
        </span>
      </div>

      {/* Horizontal scroll rail on narrow viewports; single architectural line on wide viewports */}
      <div
        className="relative -mx-1 overflow-x-auto overflow-y-hidden px-1 py-1.5"
        tabIndex={0}
        aria-label="Digital Rakshak deterministic fraud lifecycle sequence"
      >
        <div className="relative inline-flex min-w-full items-center">
          {/* Connecting baseline spine drawn left-to-right once on entry */}
          <motion.span
            aria-hidden="true"
            initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: reduced ? 0 : 0.6, ease: EASE_EDITORIAL }}
            className="pointer-events-none absolute inset-x-3 top-1/2 h-px -translate-y-1/2 origin-left bg-[var(--color-border-strong)]"
          />

          <motion.ol
            aria-label="Fraud lifecycle stages"
            variants={containerVariants}
            initial={reduced ? 'visible' : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="relative z-10 flex w-full items-center justify-between gap-2"
          >
            {LIFECYCLE_STAGES.map((stage, idx) => (
              <motion.li
                key={stage}
                variants={itemVariants}
                className="flex shrink-0 items-center gap-1.5 rounded-[2px] border border-[var(--color-border)] bg-[var(--color-surface)] px-2 py-1.5"
              >
                <span className="font-mono text-[9px] text-accent">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="font-mono text-[10px] tracking-tight text-heading">
                  {stage}
                </span>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </div>
    </div>
  );
}
