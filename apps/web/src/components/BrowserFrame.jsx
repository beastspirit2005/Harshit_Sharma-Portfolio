import { Maximize2 } from 'lucide-react';

/**
 * Architectural browser frame for presenting live app & UI screenshots cleanly
 * across both dark and light portfolio surfaces.
 */
export function BrowserFrame({
  url,
  src,
  alt,
  badge,
  onExpand,
  aspectClass = 'aspect-[16/10]',
  imageClassName = 'object-cover object-top',
  children,
  className = '',
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-deep)] shadow-[var(--color-shadow)] ${className}`}
    >
      {/* Window chrome */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--color-border)] bg-[var(--color-surface-solid)] px-3.5 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]/65" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]/65" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]/65" />
        </div>

        <div className="flex min-w-0 flex-1 items-center justify-center">
          <span className="truncate rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-deep)] px-3 py-0.5 font-mono text-[10px] text-muted">
            {url}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {badge && (
            <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
              {badge}
            </span>
          )}
          {onExpand && (
            <button
              type="button"
              onClick={onExpand}
              aria-label={`Expand ${alt || url}`}
              className="rounded-sm p-1 text-muted transition-colors hover:bg-[var(--color-accent-soft)] hover:text-accent"
            >
              <Maximize2 size={13} />
            </button>
          )}
        </div>
      </div>

      {/* Viewport */}
      <div className={`relative w-full overflow-hidden bg-[var(--color-bg-deep)] ${aspectClass}`}>
        {src ? (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            onClick={onExpand}
            className={`h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.025] ${
              onExpand ? 'cursor-zoom-in' : ''
            } ${imageClassName}`}
          />
        ) : (
          children
        )}

        {/* Subtle inner top gloss line */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/10"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
