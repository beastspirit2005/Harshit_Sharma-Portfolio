import { SpotlightCard } from './SpotlightCard.jsx';

/**
 * Editorial studio portrait component using theme variables & soft radii.
 */
export function PortraitFrame({
  variant = 'card',
  subtitle = 'Manipal University Jaipur',
  status = 'SDE Intern @ HKRM.Labs',
  className = '',
}) {
  if (variant === 'avatar') {
    return (
      <div className={`relative inline-flex shrink-0 items-center ${className}`}>
        <div className="h-12 w-12 overflow-hidden rounded-full border-2 border-[var(--color-accent)]/50 bg-white shadow-sm">
          <img
            src="/assets/harshit-portrait.jpg"
            alt="Harshit Sharma"
            className="h-full w-full object-cover object-top"
          />
        </div>
        <span
          className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[var(--color-surface-solid)] bg-[var(--color-emerald)]"
          title="Active"
        />
      </div>
    );
  }

  return (
    <SpotlightCard className={`group p-3.5 ${className}`}>
      <div className="relative overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)]">
        {/* Subtle indigo corner brackets */}
        <span className="pointer-events-none absolute left-2.5 top-2.5 z-10 h-3.5 w-3.5 rounded-tl-sm border-l-2 border-t-2 border-[var(--color-accent)]/60" />
        <span className="pointer-events-none absolute right-2.5 top-2.5 z-10 h-3.5 w-3.5 rounded-tr-sm border-r-2 border-t-2 border-[var(--color-accent)]/60" />
        <span className="pointer-events-none absolute bottom-2.5 left-2.5 z-10 h-3.5 w-3.5 rounded-bl-sm border-b-2 border-l-2 border-[var(--color-accent)]/60" />
        <span className="pointer-events-none absolute bottom-2.5 right-2.5 z-10 h-3.5 w-3.5 rounded-br-sm border-b-2 border-r-2 border-[var(--color-accent)]/60" />

        <div className="aspect-[4/4.3] w-full overflow-hidden">
          <img
            src="/assets/harshit-portrait.jpg"
            alt="Harshit Sharma — Software Engineer"
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>

        <div
          className="pointer-events-none absolute inset-0 rounded-xl"
          style={{ boxShadow: 'inset 0 0 0 1px rgba(17, 24, 39, 0.05)' }}
          aria-hidden="true"
        />
      </div>

      {/* Caption footer */}
      <div className="mt-3.5 flex items-center justify-between gap-2 px-1">
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-semibold text-heading">
            Harshit Sharma
          </p>
          <p className="truncate font-mono text-[10px] text-muted">{subtitle}</p>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-2.5 py-1 font-mono text-[9px] text-body">
          <span className="relative flex h-2 w-2">
            <span className="pulse-dot absolute inline-flex h-full w-full rounded-full bg-[var(--color-emerald)]" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-emerald)]" />
          </span>
          {status}
        </span>
      </div>
    </SpotlightCard>
  );
}
