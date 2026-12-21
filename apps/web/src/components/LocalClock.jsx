import { useEffect, useState } from 'react';

function formatIST(date) {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(date);
}

/** Calm live local presence clock (Jaipur, IN · IST) using tabular numerals. */
export function LocalClock({ className = '' }) {
  const [time, setTime] = useState(() =>
    typeof window !== 'undefined' ? formatIST(new Date()) : ''
  );

  useEffect(() => {
    const update = () => setTime(formatIST(new Date()));
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);

  if (!time) return null;

  return (
    <span className={`inline-flex items-center gap-1.5 font-mono text-[11px] tabular-nums text-muted ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-emerald)]" aria-hidden="true" />
      <span>Jaipur, IN · {time} IST</span>
    </span>
  );
}
