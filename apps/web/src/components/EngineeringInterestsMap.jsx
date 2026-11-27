import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { EASE_EDITORIAL } from '../animations/presets.js';
import { ENGINEERING_MAP_DOMAINS } from '../data/projects.js';

const NODE_POSITIONS = {
  ai: { x: 96, y: 60 },
  security: { x: 264, y: 60 },
  backend: { x: 96, y: 180 },
  frontend: { x: 264, y: 180 },
};

/**
 * Clean, restrained interactive Architecture Map:
 * pairs a technical 4-node schematic illustration with accessible selection
 * displaying one domain explanation, stack, and project link at a time.
 */
export function EngineeringInterestsMap() {
  const [selectedId, setSelectedId] = useState(ENGINEERING_MAP_DOMAINS[0].id);
  const active =
    ENGINEERING_MAP_DOMAINS.find((d) => d.id === selectedId) || ENGINEERING_MAP_DOMAINS[0];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[360px_1fr] lg:items-start">
      {/* Left: Restrained technical node illustration + selector buttons */}
      <div className="space-y-4">
        <div className="rounded-[2px] border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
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
            <line
              x1={NODE_POSITIONS[active.id].x}
              y1={NODE_POSITIONS[active.id].y}
              x2="180"
              y2="120"
              stroke="var(--color-accent)"
              strokeWidth="1.5"
            />
            <circle cx="180" cy="120" r="4" fill="var(--color-surface)" stroke="var(--color-accent)" strokeWidth="1.5" />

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
                  aria-label={`Inspect ${domain.title}`}
                  className="cursor-pointer outline-none"
                >
                  <rect
                    x="-76"
                    y="-22"
                    width="152"
                    height="44"
                    rx="2"
                    fill={isSelected ? 'var(--color-accent-soft)' : 'var(--color-surface)'}
                    stroke={isSelected ? 'var(--color-accent)' : 'var(--color-border-strong)'}
                    strokeWidth={isSelected ? 1.5 : 1}
                  />
                  <text
                    y="4"
                    textAnchor="middle"
                    fill={isSelected ? 'var(--color-accent)' : 'var(--color-text-primary)'}
                    fontSize="11"
                    fontFamily="DM Sans, sans-serif"
                    fontWeight="600"
                  >
                    {domain.title}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Accessible tablist synchronization for mobile/keyboard */}
        <div
          role="tablist"
          aria-label="Engineering architecture categories"
          className="grid grid-cols-2 gap-2"
        >
          {ENGINEERING_MAP_DOMAINS.map((domain) => {
            const isSelected = domain.id === active.id;
            return (
              <button
                key={domain.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(domain.id)}
                className={`rounded-[2px] border px-3 py-2 text-left font-body text-xs font-medium transition-colors ${
                  isSelected
                    ? 'border-accent bg-[var(--color-accent-soft)] text-heading'
                    : 'border-[var(--color-border)] bg-[var(--color-surface)] text-muted hover:text-heading'
                }`}
              >
                {domain.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Single selected category detail */}
      <motion.div
        key={active.id}
        role="tabpanel"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18, ease: EASE_EDITORIAL }}
        className="card rounded-[2px] p-6 sm:p-8"
      >
        <span className="label">Selected Focus</span>
        <h3 className="font-display mt-2 text-2xl font-semibold text-heading">
          {active.title}
        </h3>
        <p className="mt-3 max-w-[60ch] leading-relaxed text-body">
          {active.summary}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {active.tools.map((tool) => (
            <span key={tool} className="tag-mono">
              {tool}
            </span>
          ))}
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
    </div>
  );
}
