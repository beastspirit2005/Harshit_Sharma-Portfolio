import { motion } from 'motion/react';
import { Maximize2 } from 'lucide-react';
import { EASE_EDITORIAL, VIEWPORT_DEFAULT } from '../animations/presets.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

/**
 * Refined browser frame for presenting live app & UI screenshots cleanly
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
      className={`group relative overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)] transition-all duration-300 hover:border-[var(--color-border-strong)] hover:shadow-[var(--shadow-card-hover)] ${className}`}
    >
      {/* Window chrome */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-3.5 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]/70" />
        </div>

        <div className="flex min-w-0 flex-1 items-center justify-center">
          <span className="truncate rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-0.5 font-mono text-[10px] text-muted">
            {url}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {badge && (
            <span className="hidden items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-muted sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-emerald)]" />
              {badge}
            </span>
          )}
          {onExpand && (
            <button
              type="button"
              onClick={onExpand}
              aria-label={`Expand ${alt || url}`}
              className="touch-target rounded-full p-1.5 text-muted transition-colors hover:bg-[var(--color-accent-tint)] hover:text-accent"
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
            initial={reduced ? false : { opacity: 0, scale: 1.02 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={VIEWPORT_DEFAULT}
            transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
            className="h-full w-full"
          >
            <img
              src={src}
              alt={alt}
              loading="lazy"
              onClick={onExpand}
              className={`h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025] ${
                onExpand ? 'cursor-zoom-in' : ''
              } ${imageClassName}`}
            />
          </motion.div>
        ) : (
          children
        )}
      </div>
    </div>
  );
}
