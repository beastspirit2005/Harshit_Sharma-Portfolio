import { motion } from 'motion/react';
import { Maximize2 } from 'lucide-react';
import { EASE_EDITORIAL, VIEWPORT_DEFAULT } from '../animations/presets.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

/**
 * Architectural browser frame for presenting live app & UI screenshots cleanly
 * across portfolio showcase cards.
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
  const reduced = useReducedMotion();

  return (
    <div
      className={`group relative overflow-hidden rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-deep)] shadow-[var(--color-shadow)] transition-colors duration-200 hover:border-[var(--color-border-strong)] ${className}`}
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

        <div className="flex shrink-0 items-center gap-2">
          {badge && (
            <span className="hidden items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-muted sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
              {badge}
            </span>
          )}
          {onExpand && (
            <button
              type="button"
              onClick={onExpand}
              aria-label={`Expand ${alt || url}`}
              className="touch-target rounded-sm p-1.5 text-muted transition-colors hover:bg-[var(--color-accent-soft)] hover:text-accent"
            >
              <Maximize2 size={13} />
            </button>
          )}
        </div>
      </div>

      {/* Viewport */}
      <div className={`relative w-full overflow-hidden bg-[var(--color-bg-deep)] ${aspectClass}`}>
        {src ? (
          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 1.015 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={VIEWPORT_DEFAULT}
            transition={{ duration: 0.48, ease: EASE_EDITORIAL }}
            className="h-full w-full"
          >
            <img
              src={src}
              alt={alt}
              loading="lazy"
              onClick={onExpand}
              className={`h-full w-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015] ${
                onExpand ? 'cursor-zoom-in' : ''
              } ${imageClassName}`}
            />
          </motion.div>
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
