import { SpotlightCard } from './SpotlightCard.jsx';

/**
 * Editorial studio portrait component preserving original photo fidelity.
 * Uses corner registration marks and soft edge vignette so the bright studio
 * backdrop reads cleanly against both dark slate and light paper surfaces.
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
        <div className="h-12 w-12 overflow-hidden rounded-full border-2 border-[var(--color-accent)]/60 bg-white shadow-sm">
          <img
            src="/assets/harshit-portrait.jpg"
            alt="Harshit Sharma"
            className="h-full w-full object-cover object-top"
          />
        </div>
        <span
          className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[var(--color-surface-solid)] bg-[#10B981]"
          title="Active"
        />
      </div>
    );
  }

  return (
    <SpotlightCard className={`group p-3 ${className}`}>
      <div className="relative overflow-hidden rounded-sm border border-[var(--color-border)] bg-[#F1F5F9]">
        {/* Architectural electric-blue corner brackets */}
        <span className="pointer-events-none absolute left-2 top-2 z-10 h-3 w-3 border-l-2 border-t-2 border-[#3B82F6]/70" />
        <span className="pointer-events-none absolute right-2 top-2 z-10 h-3 w-3 border-r-2 border-t-2 border-[#3B82F6]/70" />
        <span className="pointer-events-none absolute bottom-2 left-2 z-10 h-3 w-3 border-b-2 border-l-2 border-[#3B82F6]/70" />
        <span className="pointer-events-none absolute bottom-2 right-2 z-10 h-3 w-3 border-b-2 border-r-2 border-[#3B82F6]/70" />

        <div className="aspect-[4/4.2] w-full overflow-hidden">
          <img
            src="/assets/harshit-portrait.jpg"
            alt="Harshit Sharma — Software Engineer"
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>

        {/* Soft perimeter vignette so edges melt smoothly into dark slate bezel */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ boxShadow: 'inset 0 0 28px rgba(11, 17, 27, 0.22)' }}
          aria-hidden="true"
        />
      </div>

      {/* Telemetry caption footer */}
      <div className="mt-3 flex items-center justify-between gap-2 px-1">
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-semibold text-heading">
            Harshit Sharma
          </p>
          <p className="truncate font-mono text-[10px] text-muted">{subtitle}</p>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-deep)] px-2 py-1 font-mono text-[9px] text-body">
          <span className="relative flex h-2 w-2">
            <span className="pulse-dot absolute inline-flex h-full w-full rounded-full bg-[#10B981]" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
          </span>
          {status}
        </span>
      </div>
    </SpotlightCard>
  );
}
