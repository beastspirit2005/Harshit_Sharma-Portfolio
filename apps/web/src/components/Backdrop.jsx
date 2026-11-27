/** Fixed atmospheric depth backdrop: soft top horizon wash + masked coordinate grid. */
export function Backdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Top atmospheric horizon glow */}
      <div className="horizon-glow absolute inset-0" />

      {/* Masked architectural grid */}
      <div
        className="bg-arch-grid absolute inset-0 opacity-90"
        style={{
          maskImage:
            'radial-gradient(ellipse 85% 75% at 50% 25%, #000 20%, transparent 85%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 75% at 50% 25%, #000 20%, transparent 85%)',
        }}
      />
    </div>
  );
}
