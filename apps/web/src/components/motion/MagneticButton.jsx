import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { SPRING_MAGNETIC } from '../../animations/presets.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';

/**
 * Subtle magnetic cursor-follow wrapper for primary CTAs on desktop pointers.
 * Pulls the button gently toward the pointer (max ~5px) and springs back on leave.
 */
export function MagneticButton({ children, strength = 0.18, className = '' }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, SPRING_MAGNETIC);
  const springY = useSpring(y, SPRING_MAGNETIC);

  const handleMove = (e) => {
    if (reduced || e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(Math.max(-6, Math.min(6, dx * strength)));
    y.set(Math.max(-5, Math.min(5, dy * strength)));
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  if (reduced) {
    return <span className={`inline-flex ${className}`}>{children}</span>;
  }

  return (
    <motion.span
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ x: springX, y: springY }}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.span>
  );
}
