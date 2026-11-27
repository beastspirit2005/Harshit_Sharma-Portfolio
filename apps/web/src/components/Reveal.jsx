import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { EASE_EDITORIAL, staggerContainer, staggerItem } from '../animations/presets.js';

const OFFSETS = {
  up: { x: 0, y: 10 },
  down: { x: 0, y: -10 },
  left: { x: 12, y: 0 },
  right: { x: -12, y: 0 },
  none: { x: 0, y: 0 },
};

/**
 * Scroll-triggered entrance wrapper passing through DOM attributes (e.g. id).
 * Immediately becomes visible when navigated via URL hash so jump-links never sit hidden.
 */
export function Reveal({ children, delay = 0, direction = 'up', className = '', ...rest }) {
  const offset = OFFSETS[direction] || OFFSETS.up;
  const [forceVisible, setForceVisible] = useState(
    () => typeof window !== 'undefined' && Boolean(window.location.hash)
  );

  useEffect(() => {
    const onHashChange = () => setForceVisible(true);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  if (forceVisible) {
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
      viewport={{ once: true, amount: 0 }}
      transition={{ duration: 0.32, delay, ease: EASE_EDITORIAL }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGroup({ children, className = '', ...rest }) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0 }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '', ...rest }) {
  return (
    <motion.div variants={staggerItem} className={className} {...rest}>
      {children}
    </motion.div>
  );
}
