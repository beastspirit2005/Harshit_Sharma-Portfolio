/**
 * Restrained Neo-Swiss surface panel using subtle 1px hairline border elevation.
 * Keeps component API compatibility while eliminating decorative glow effects.
 */
export function SpotlightCard({
  as: Tag = 'div',
  children,
  className = '',
  hoverLift = false,
  ...rest
}) {
  return (
    <Tag
      className={`card rounded-[2px] hover:border-[var(--color-border-strong)] ${
        hoverLift ? 'hover:-translate-y-0.5' : ''
      } ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
