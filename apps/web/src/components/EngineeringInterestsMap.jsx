import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { EASE_EDITORIAL, SPRING_SNAPPY } from '../animations/presets.js';
import { ENGINEERING_MAP_DOMAINS } from '../data/projects.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

const NODE_POSITIONS = {
  ai: { x: 96, y: 60 },
  security: { x: 264, y: 60 },
  backend: { x: 96, y: 180 },
  frontend: { x: 264, y: 180 },
};

/**
 * Clean, restrained interactive Architecture Map:
 * pairs a technical 4-node schematic with a sliding active indicator,
 * smooth exit/enter panel transitions, staggered tech tags, and full keyboard nav.
 */
export function EngineeringInterestsMap() {
  const [selectedId, setSelectedId] = useState(ENGINEERING_MAP_DOMAINS[0].id);
  const tabRefs = useRef([]);
  const reduced = useReducedMotion();

  const active =
    ENGINEERING_MAP_DOMAINS.find((d) => d.id === selectedId) || ENGINEERING_MAP_DOMAINS[0];

  const handleTabKeyDown = (e, idx) => {
    const count = ENGINEERING_MAP_DOMAINS.length;
    let nextIdx = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      nextIdx = (idx + 1) % count;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      nextIdx = (idx - 1 + count) % count;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = count - 1;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      setSelectedId(ENGINEERING_MAP_DOMAINS[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[360px_1fr] lg:items-start">
      {/* Left: Restrained technical node illustration + selector buttons */}
      <div className="space-y-4">
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)]">
          <svg
            viewBox="0 0 360 240"
            className="w-full"
            role="img"
            aria-label="Technical architecture map connecting four engineering domains"
          >
            {/* Connecting bus traces */}
            <line x1="96" y1="60" x2="264" y2="60" stroke="var(--color-border)" strokeWidth="1.25" />
            <line x1="96" y1="180" x2="264" y2="180" stroke="var(--color-border)" strokeWidth="1.25" />
            <line x1="96" y1="60" x2="96" y2="180" stroke="var(--color-border)" strokeWidth="1.25" />
            <line x1="264" y1="60" x2="264" y2="180" stroke="var(--color-border)" strokeWidth="1.25" />

            {/* Highlighted active link to center junction */}
            <motion.line
              key={active.id}
              x1={NODE_POSITIONS[active.id].x}
              y1={NODE_POSITIONS[active.id].y}
              x2="180"
              y2="120"
              stroke="var(--color-accent)"
              strokeWidth="1.5"
              initial={reduced ? false : { opacity: 0.25 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
            />
            <circle
              cx="180"
              cy="120"
              r="4"
              fill="var(--color-surface)"
              stroke="var(--color-accent)"
              strokeWidth="1.5"
            />

            {/* Interactive SVG nodes */}
            {ENGINEERING_MAP_DOMAINS.map((domain) => {
              const pos = NODE_POSITIONS[domain.id];
              const isSelected = domain.id === active.id;
              return (
                <g
                  key={domain.id}
                  transform={`translate(${pos.x}, ${pos.y})`}
                  onClick={() => setSelectedId(domain.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(domain.id);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  aria-label={`Inspect ${domain.title}`}
                  className="cursor-pointer outline-none touch-manipulation"
                >
                  <rect
                    x="-76"
                    y="-22"
                    width="152"
                    height="44"
                    rx="8"
                    fill={isSelected ? 'var(--color-accent-soft)' : 'var(--color-surface)'}
                    stroke={isSelected ? 'var(--color-accent)' : 'var(--color-border-strong)'}
                    strokeWidth={isSelected ? 1.5 : 1}
                    className="transition-colors duration-150"
                  />
                  <text
                    y="4"
                    textAnchor="middle"
                    fill={isSelected ? 'var(--color-accent)' : 'var(--color-text-primary)'}
                    fontSize="11"
                    fontFamily="DM Sans, sans-serif"
                    fontWeight="600"
                    className="transition-colors duration-150"
                  >
                    {domain.title}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Accessible tablist with sliding active indicator for touch & keyboard */}
        <div
          role="tablist"
          aria-label="Engineering architecture categories"
          className="grid grid-cols-2 gap-2"
        >
          {ENGINEERING_MAP_DOMAINS.map((domain, idx) => {
            const isSelected = domain.id === active.id;
            return (
              <button
                key={domain.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`interest-tab-${domain.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`interest-panel-${domain.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setSelectedId(domain.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`relative min-h-[44px] overflow-hidden rounded-xl border px-3 py-2.5 text-left font-body text-xs font-medium transition-colors duration-150 touch-manipulation ${
                  isSelected
                    ? 'border-[var(--color-accent)] text-heading shadow-sm'
                    : 'border-[var(--color-border)] bg-[var(--color-surface)] text-muted hover:border-[var(--color-border-strong)] hover:text-heading'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId={reduced ? undefined : 'interest-tab-indicator'}
                    transition={SPRING_SNAPPY}
                    aria-hidden="true"
                    className="absolute inset-0 bg-[var(--color-accent-soft)]"
                  />
                )}
                <span className="relative z-10 flex items-center justify-between gap-2">
                  <span>{domain.title}</span>
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]"
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Stable-height detail container with exit/enter crossfade and staggered tags */}
      <div className="card flex min-h-[280px] flex-col justify-between rounded-2xl p-6 sm:min-h-[292px] sm:p-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            id={`interest-panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`interest-tab-${active.id}`}
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: reduced ? 0 : 0.22, ease: EASE_EDITORIAL }}
            className="flex flex-1 flex-col justify-between"
          >
            <div>
              <span className="label">Selected Focus</span>
              <h3 className="font-display mt-2 text-2xl font-semibold text-heading">
                {active.title}
              </h3>
              <p className="mt-3 max-w-[60ch] leading-relaxed text-body">
                {active.summary}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {active.tools.map((tool, idx) => (
                  <motion.span
                    key={tool}
                    initial={reduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: reduced ? 0 : 0.22,
                      delay: reduced ? 0 : 0.05 + idx * 0.04,
                      ease: EASE_EDITORIAL,
                    }}
                    className="tag-mono"
                  >
                    {tool}
                  </motion.span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-col justify-between gap-3 border-t border-[var(--color-border)] pt-5 sm:flex-row sm:items-center">
              <span className="font-mono text-xs text-muted">
                Implemented in <strong className="font-medium text-heading">{active.projectName}</strong>
              </span>
              <Link to={active.projectLink} className="link-arrow text-xs">
                {active.projectLinkLabel} <ArrowRight size={13} />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
