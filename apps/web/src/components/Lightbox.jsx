import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { EASE_EDITORIAL } from '../animations/presets.js';

/**
 * Full-screen screenshot inspection lightbox mounted into document.body via React Portal
 * so its backdrop always sits cleanly above the sticky navigation header.
 */
export function Lightbox({ items = [], activeIndex, onClose, onNavigate }) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && items[activeIndex];
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && items.length > 1) {
        onNavigate((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft' && items.length > 1) {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={current.title || 'Screenshot preview'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[var(--color-border-strong)] bg-[var(--color-surface-solid)] shadow-2xl"
          >
            {/* Header bar */}
            <div className="flex items-center justify-between border-b border-[var(--color-border)] px-4 py-3">
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-semibold text-heading">
                  {current.title}
                </p>
                {current.caption && (
                  <p className="truncate font-mono text-[11px] text-muted">{current.caption}</p>
                )}
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {items.length > 1 && (
                  <span className="font-mono text-xs text-muted">
                    {activeIndex + 1} / {items.length}
                  </span>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close preview"
                  className="rounded-full border border-[var(--color-border)] p-1.5 text-muted transition-colors hover:border-[var(--color-accent)] hover:text-heading"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Image viewport */}
            <div className="relative flex flex-1 items-center justify-center overflow-auto bg-[#060911] p-2 sm:p-4">
              <img
                src={current.src}
                alt={current.title}
                className="max-h-[75vh] w-auto rounded-lg object-contain"
              />

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-black/75 p-2.5 text-white backdrop-blur-sm transition hover:border-[var(--color-accent)] hover:bg-black/90"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate((activeIndex + 1) % items.length)}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-black/75 p-2.5 text-white backdrop-blur-sm transition hover:border-[var(--color-accent)] hover:bg-black/90"
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
