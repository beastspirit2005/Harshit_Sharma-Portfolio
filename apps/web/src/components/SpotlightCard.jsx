import { useCallback } from 'react';

/**
 * Warm editorial surface card with layered elevation and a subtle
 * cursor-tracking light spotlight updated directly via CSS variables
 * (zero React re-renders on pointer move).
 */
export function SpotlightCard({
  as: Tag = 'div',
  children,
  className = '',
  hoverLift = false,
  ...rest
}) {
  const handlePointerMove = useCallback((e) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  }, []);

  return (
    <Tag
      onPointerMove={handlePointerMove}
      className={`card spotlight-card overflow-hidden hover:border-[var(--color-border-strong)] hover:shadow-[var(--shadow-card-hover)] ${
        hoverLift ? 'hover:-translate-y-1' : ''
      } ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
