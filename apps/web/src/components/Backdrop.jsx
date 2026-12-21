/** Soft warm ambient editorial backdrop with radial light washes & faint grid texture. */
export function Backdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Top-left soft indigo ambient wash */}
      <div
        className="absolute -left-24 -top-28 h-[520px] w-[520px] rounded-full opacity-55 blur-[110px]"
        style={{ background: 'radial-gradient(circle, #E0E7FF 0%, transparent 72%)' }}
      />
      {/* Top-right warm amber paper wash */}
      <div
        className="absolute -right-24 -top-16 h-[460px] w-[460px] rounded-full opacity-50 blur-[110px]"
        style={{ background: 'radial-gradient(circle, #FEF3C7 0%, transparent 70%)' }}
      />
      {/* Lower-mid whisper wash for scroll depth */}
      <div
        className="absolute left-1/3 top-[55%] h-[420px] w-[620px] rounded-full opacity-35 blur-[120px]"
        style={{ background: 'radial-gradient(circle, #EEF2FF 0%, transparent 72%)' }}
      />
      {/* Ultra-faint architectural coordinate grid fading smoothly at edges */}
      <div
        className="bg-arch-grid absolute inset-0 opacity-75"
        style={{
          maskImage:
            'radial-gradient(ellipse 78% 64% at 50% 22%, #000 10%, transparent 82%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 78% 64% at 50% 22%, #000 10%, transparent 82%)',
        }}
      />
    </div>
  );
}
