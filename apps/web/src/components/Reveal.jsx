import { motion } from 'motion/react';
import { EASE_EDITORIAL, VIEWPORT_DEFAULT, staggerContainer, staggerItem } from '../animations/presets.js';

const OFFSETS = {
  up: { x: 0, y: 12 },
  down: { x: 0, y: -12 },
  left: { x: 14, y: 0 },
  right: { x: -14, y: 0 },
  none: { x: 0, y: 0 },
};

/** Scroll-triggered entrance wrapper passing through standard DOM props (e.g. id). */
export function Reveal({ children, delay = 0, direction = 'up', className = '', ...rest }) {
  const offset = OFFSETS[direction] || OFFSETS.up;

  return (
    <motion.div
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={VIEWPORT_DEFAULT}
      transition={{ duration: 0.38, delay, ease: EASE_EDITORIAL }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Coordinates staggered reveal across child StaggerItem elements. */
export function StaggerGroup({ children, className = '', ...rest }) {
  return (
    <motion.div
      variants={staggerContainer}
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

export function StaggerItem({ children, className = '', ...rest }) {
  return (
    <motion.div variants={staggerItem} className={className} {...rest}>
      {children}
    </motion.div>
  );
}
