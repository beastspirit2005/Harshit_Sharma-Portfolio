/** Subtle fixed architectural Swiss coordinate grid backdrop fading softly toward edges. */
export function Backdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="bg-arch-grid absolute inset-0"
        style={{
          maskImage:
            'radial-gradient(ellipse 80% 70% at 50% 25%, #000 15%, transparent 85%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 70% at 50% 25%, #000 15%, transparent 85%)',
        }}
      />
    </div>
  );
}
