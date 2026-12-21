import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { EASE_CURTAIN, EASE_EDITORIAL } from '../animations/presets.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

const STORAGE_KEY = 'harshit_preloader_seen';

/**
 * Editorial light-theme preloader:
 * - Animated SVG `H.` monogram draw-in
 * - Smooth `00 -> 100` tabular counter + hairline progress bar
 * - Vertical curtain lift (`y: -100%`) handing off cleanly to Hero
 * - Runs once per browser session; instantly skipped on reduced-motion.
 */
export function Preloader({ onComplete }) {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return !sessionStorage.getItem(STORAGE_KEY);
    } catch {
      return false;
    }
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible || reduced) {
      if (visible && reduced) setVisible(false);
      onComplete?.();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const durationMs = 1150;
    const start = performance.now();
    let rafId;
    let finishTimer;

    const tick = (now) => {
      const t = Math.min(1, (now - start) / durationMs);
      // Ease-out cubic for natural deceleration near 100
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        finishTimer = setTimeout(() => {
          try {
            sessionStorage.setItem(STORAGE_KEY, '1');
          } catch {
            // ignore storage errors
          }
          setVisible(false);
          onComplete?.();
        }, 160);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(finishTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [visible, reduced, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label="Loading Harshit Sharma portfolio"
          initial={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: EASE_CURTAIN }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FAF9F6]"
        >
          {/* Soft ambient indigo whisper */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[420px] w-[420px] rounded-full opacity-55 blur-[100px]"
            style={{ background: 'radial-gradient(circle, #E0E7FF 0%, transparent 70%)' }}
          />

          <div className="relative flex flex-col items-center gap-6 px-6">
            {/* Animated H. SVG monogram draw-in */}
            <svg
              viewBox="0 0 88 64"
              className="h-14 w-auto"
              fill="none"
              aria-hidden="true"
            >
              {/* Left vertical */}
              <motion.path
                d="M16 10 V54"
                stroke="#111827"
                strokeWidth="7.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.48, ease: EASE_EDITORIAL }}
              />
              {/* Right vertical */}
              <motion.path
                d="M48 10 V54"
                stroke="#111827"
                strokeWidth="7.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.48, delay: 0.1, ease: EASE_EDITORIAL }}
              />
              {/* Crossbar */}
              <motion.path
                d="M16 32 H48"
                stroke="#111827"
                strokeWidth="7"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.36, delay: 0.22, ease: EASE_EDITORIAL }}
              />
              {/* Accent dot */}
              <motion.circle
                cx="68"
                cy="50"
                r="6"
                fill="#4F46E5"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  type: 'spring',
                  stiffness: 420,
                  damping: 18,
                  delay: 0.46,
                }}
              />
            </svg>

            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: 0.28, ease: EASE_EDITORIAL }}
              className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#6B7280]"
            >
              Harshit Sharma · Software · AI · Security
            </motion.p>
          </div>

          {/* Bottom progress bar & tabular counter */}
          <div className="absolute inset-x-0 bottom-8 mx-auto flex max-w-[360px] flex-col gap-2 px-6">
            <div className="flex items-center justify-between font-mono text-[11px] tabular-nums text-[#6B7280]">
              <span>Loading portfolio</span>
              <span className="font-medium text-[#111827]">
                {String(progress).padStart(2, '0')}
              </span>
            </div>
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#111827]/10">
              <div
                className="h-full origin-left rounded-full bg-[#4F46E5] transition-transform duration-75"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
