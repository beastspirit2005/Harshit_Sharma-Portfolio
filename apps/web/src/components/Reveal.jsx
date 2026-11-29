import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { EASE_EDITORIAL, VIEWPORT_DEFAULT } from '../animations/presets.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

const OFFSETS = {
  up: { x: 0, y: 18 },
  down: { x: 0, y: -18 },
  left: { x: 18, y: 0 },
  right: { x: -18, y: 0 },
  none: { x: 0, y: 0 },
};

/**
 * Scroll-triggered entrance wrapper passing through DOM attributes (e.g. id).
 * Immediately becomes visible when navigated via URL hash or prefers-reduced-motion.
 */
export function Reveal({
  children,
  delay = 0,
  duration = 0.52,
  direction = 'up',
  className = '',
  ...rest
}) {
  const offset = OFFSETS[direction] || OFFSETS.up;
  const reduced = useReducedMotion();
  const [forceVisible, setForceVisible] = useState(
    () => typeof window !== 'undefined' && Boolean(window.location.hash)
  );

  useEffect(() => {
    const onHashChange = () => setForceVisible(true);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  if (forceVisible || reduced) {
    return (
      <div className={className} {...rest}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={VIEWPORT_DEFAULT}
      transition={{ duration, delay, ease: EASE_EDITORIAL }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggered scroll-reveal parent container (80–120ms child cadence).
 */
export function StaggerGroup({
  children,
  stagger = 0.095,
  delay = 0.04,
  className = '',
  ...rest
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <div className={className} {...rest}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_DEFAULT}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/**
 * Child item for StaggerGroup using opacity + 18px editorial translation.
 */
export function StaggerItem({ children, direction = 'up', className = '', ...rest }) {
  const offset = OFFSETS[direction] || OFFSETS.up;
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <div className={className} {...rest}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, x: offset.x, y: offset.y },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          transition: { duration: 0.5, ease: EASE_EDITORIAL },
        },
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
