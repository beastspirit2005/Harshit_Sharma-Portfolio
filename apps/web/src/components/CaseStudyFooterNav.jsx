import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/projects.js';
import { SpotlightCard } from './SpotlightCard.jsx';

/**
 * Shared editorial cross-navigation footer card linking seamlessly between
 * Digital Rakshak and GoalForge AI case study pages.
 */
export function CaseStudyFooterNav({ currentId }) {
  const next = PROJECTS.find((p) => p.id !== currentId);
  if (!next) return null;

  const targetHref = next.caseStudy || `/projects/${next.id}`;
  const ctaLabel =
    next.id === 'digital-rakshak' ? 'Read Engineering Case Study' : 'View Gallery & Specs';

  return (
    <div className="mt-16 border-t border-[var(--color-border)] pt-12">
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="label">Continue Reading</span>
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted transition-colors hover:text-heading"
        >
          <ArrowLeft size={12} /> All Projects
        </Link>
      </div>

      <Link to={targetHref} className="group block">
        <SpotlightCard hoverLift className="p-4 sm:p-6">
          <div className="grid grid-cols-1 items-center gap-5 sm:grid-cols-[220px_1fr] sm:gap-7">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)]">
              <img
                src={next.previewImage}
                alt={next.title}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
              />
            </div>

            <div className="min-w-0">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                Next Project · {next.category}
              </span>
              <h3 className="font-display mt-1.5 text-xl font-bold tracking-tight text-heading sm:text-2xl">
                {next.title}
              </h3>
              <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-body">
                {next.tagline}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 font-body text-xs font-semibold text-accent transition-transform duration-200 group-hover:translate-x-1">
                {ctaLabel} <ArrowRight size={13} />
              </span>
            </div>
          </div>
        </SpotlightCard>
      </Link>
    </div>
  );
}
