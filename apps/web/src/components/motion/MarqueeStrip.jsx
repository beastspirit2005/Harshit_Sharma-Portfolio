import { useReducedMotion } from '../../hooks/useReducedMotion.js';

/**
 * Calm infinite horizontal ticker for credentials & core stack.
 * Pauses on hover; renders as a clean wrapped row under reduced-motion.
 */
export function MarqueeStrip({ items = [], label, className = '' }) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <div className={`flex flex-wrap items-center justify-center gap-3 ${className}`}>
        {label && (
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            {label}
          </span>
        )}
        {items.map((item) => (
          <span
            key={item}
            className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-1.5 font-mono text-[11px] text-body"
          >
            {item}
          </span>
        ))}
      </div>
    );
  }

  const doubled = [...items, ...items];

  return (
    <div
      className={`marquee-viewport relative overflow-hidden ${className}`}
      aria-label={label || 'Credentials and technology highlights'}
      style={{
        maskImage:
          'linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%)',
      }}
    >
      <div className="marquee-track flex items-center gap-3 py-1">
        {doubled.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-1.5 font-mono text-[11px] font-medium text-body shadow-[0_1px_2px_rgba(17,24,39,0.03)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]/60" aria-hidden="true" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
