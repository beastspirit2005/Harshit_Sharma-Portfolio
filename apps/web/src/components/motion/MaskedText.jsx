import { motion } from 'motion/react';
import { EASE_EDITORIAL } from '../../animations/presets.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';

/** Editorial overflow-hidden line clip reveal for hero and section headlines. */
export function MaskedText({
  children,
  delay = 0,
  duration = 0.62,
  ready = true,
  className = '',
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '108%', opacity: 0.15 }}
        animate={ready ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0.15 }}
        transition={{ duration, delay, ease: EASE_EDITORIAL }}
      >
        {children}
      </motion.span>
    </span>
  );
}
