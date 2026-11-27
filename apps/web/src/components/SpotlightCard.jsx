import { useRef } from 'react';

/**
 * Elevated glass-slate surface card with pointer-tracked directional sheen.
 * Mutates CSS custom properties directly on DOM node to avoid React re-renders.
 */
export function SpotlightCard({
  as: Tag = 'div',
  children,
  className = '',
  hoverLift = false,
  ...rest
}) {
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <Tag
      ref={ref}
      onMouseMove={handleMouseMove}
      className={`surface-glass surface-spotlight rounded-sm transition-colors duration-200 hover:border-[var(--color-border-strong)] ${
        hoverLift ? 'hover:-translate-y-0.5' : ''
      } ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
