import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { EASE_EDITORIAL, SPRING_SNAPPY } from '../animations/presets.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

const LIFECYCLE_STAGES = [
  {
    id: 'FRAUD_REPORTED',
    label: 'FRAUD_REPORTED',
    component: 'Ingestion API · FastAPI',
    detail: 'Citizen submits structured complaint; server validates schema, assigns deterministic ID, and logs tamper-evident hash.',
  },
  {
    id: 'TRIAGED',
    label: 'TRIAGED',
    component: 'Risk Scorer · Rule + ML Engine',
    detail: 'Automated risk scoring evaluates transaction patterns, account age, and linked entities to assign severity priority.',
  },
  {
    id: 'INVESTIGATING',
    label: 'INVESTIGATING',
    component: 'Graph Layer · Neo4j',
    detail: 'Graph traversal maps mule-account rings, shared device fingerprints, and upstream fund flows across entities.',
  },
  {
    id: 'EVIDENCE_COLLECTED',
    label: 'EVIDENCE_COLLECTED',
    component: 'Audit Vault · PostgreSQL',
    detail: 'Supporting artifacts, timestamps, and analyst notes are sealed with integrity verification before any action fires.',
  },
  {
    id: 'ACTION_INITIATED',
    label: 'ACTION_INITIATED',
    component: 'Event Bus · Redis Streams',
    detail: 'Idempotent freeze/alert commands are dispatched downstream with retry tracking and correlation IDs.',
  },
  {
    id: 'ACTION_CONFIRMED',
    label: 'ACTION_CONFIRMED',
    component: 'Bank Webhook · Callback Guard',
    detail: 'Partner endpoint acknowledges execution; state machine enforces strict transition guards against duplicate replays.',
  },
  {
    id: 'RESOLVED',
    label: 'RESOLVED',
    component: 'Case Controller · State Engine',
    detail: 'Outcome is finalized with full decision lineage so supervisors and regulators can trace every transition.',
  },
  {
    id: 'RECONCILED',
    label: 'RECONCILED',
    component: 'Ledger Sync · Hash Chain',
    detail: 'Final audit record closes the lifecycle loop and verifies end-to-end cryptographic continuity across all 8 states.',
  },
];

/**
 * Interactive clickable 8-stage deterministic state machine documenting
 * Digital Rakshak's fraud lifecycle transitions ("show, don't just tell").
 */
export function FraudLifecycleStrip() {
  const reduced = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const current = LIFECYCLE_STAGES[activeIdx];

  return (
    <div className="mt-8 min-w-0 border-t border-[var(--color-border)] pt-6">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
          Interactive Lifecycle State Machine
        </span>
        <span className="font-mono text-[10px] text-accent">
          Click any stage to inspect · {activeIdx + 1}/8
        </span>
      </div>

      {/* Scrollable pill rail on narrow viewports */}
      <div
        className="relative -mx-1 overflow-x-auto overflow-y-hidden px-1 py-1.5"
        aria-label="Digital Rakshak deterministic fraud lifecycle sequence"
      >
        <div className="relative inline-flex min-w-full items-center">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-3 top-1/2 h-px -translate-y-1/2 bg-[var(--color-border-strong)]"
          />

          <ol className="relative z-10 flex w-full items-center justify-between gap-2">
            {LIFECYCLE_STAGES.map((stage, idx) => {
              const isActive = idx === activeIdx;
              const isPast = idx < activeIdx;
              return (
                <li key={stage.id} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-pressed={isActive}
                    className={`relative flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-[10px] tracking-tight transition-colors ${
                      isActive
                        ? 'border-[var(--color-accent)] text-heading shadow-sm'
                        : isPast
                          ? 'border-[var(--color-accent)]/35 bg-[var(--color-accent-tint)]/60 text-heading hover:border-[var(--color-accent)]'
                          : 'border-[var(--color-border)] bg-[var(--color-surface)] text-muted hover:border-[var(--color-border-strong)] hover:text-heading'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={reduced ? undefined : 'lifecycle-active-bg'}
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 -z-10 rounded-lg bg-[var(--color-accent-tint)]"
                      />
                    )}
                    <span className="font-mono text-[9px] font-medium text-accent">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{stage.label}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* Animated stage inspector panel */}
      <div className="mt-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-4">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id}
            initial={reduced ? false : { opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: reduced ? 0 : 0.18, ease: EASE_EDITORIAL }}
            className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[var(--color-accent-tint)] px-2.5 py-0.5 font-mono text-[10px] font-medium text-accent">
                  Stage {String(activeIdx + 1).padStart(2, '0')}
                </span>
                <span className="font-mono text-xs font-semibold text-heading">
                  {current.label}
                </span>
                <span className="font-mono text-[10px] text-muted">
                  · {current.component}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-body">
                {current.detail}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveIdx((prev) => (prev + 1) % LIFECYCLE_STAGES.length)}
              className="shrink-0 self-start rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3 py-1 font-mono text-[10px] font-medium text-heading transition-colors hover:border-[var(--color-accent)] hover:text-accent sm:self-center"
            >
              Next stage →
            </button>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
