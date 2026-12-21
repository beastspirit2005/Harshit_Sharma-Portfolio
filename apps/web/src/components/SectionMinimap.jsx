import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { SPRING_SNAPPY } from '../animations/presets.js';

/**
 * Architectural fixed side minimap tracking the active section inside
 * long-form case studies (Digital Rakshak). Visible on xl+ screens.
 */
export function SectionMinimap({ sections = [] }) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? '');

  useEffect(() => {
    if (!sections.length) return;
    const observers = [];

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveId(id);
        },
        { rootMargin: '-28% 0px -60% 0px', threshold: 0.05 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [sections]);

  if (!sections.length) return null;

  return (
    <nav
      aria-label="Case study sections"
      className="fixed right-6 top-1/2 z-30 hidden -translate-y-1/2 xl:flex flex-col gap-1.5 rounded-2xl border border-[var(--color-border)] bg-header-glass p-2.5 shadow-[var(--shadow-card)]"
    >
      <span className="px-2 pb-1 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
        Outline
      </span>
      {sections.map(({ id, label }) => {
        const active = activeId === id;
        return (
          <a
            key={id}
            href={`#${id}`}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              setActiveId(id);
            }}
            className={`relative flex items-center gap-2 rounded-lg px-2.5 py-1.5 font-mono text-[10px] transition-colors ${
              active ? 'font-medium text-heading' : 'text-muted hover:text-heading'
            }`}
          >
            {active && (
              <motion.span
                layoutId="minimap-active"
                transition={SPRING_SNAPPY}
                className="absolute inset-0 -z-10 rounded-lg bg-[var(--color-accent-tint)]"
              />
            )}
            <span
              className={`h-1.5 w-1.5 rounded-full transition-colors ${
                active ? 'bg-[var(--color-accent)]' : 'bg-[var(--color-border-strong)]'
              }`}
            />
            <span className="whitespace-nowrap">{label}</span>
          </a>
        );
      })}
    </nav>
  );
}
