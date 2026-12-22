import { useEffect, useState } from 'react';
import { ExternalLink, GitBranch, Github, Star } from 'lucide-react';
import { PROJECTS, SOCIAL } from '../data/projects.js';
import { SpotlightCard } from './SpotlightCard.jsx';

const API_BASE = import.meta.env.VITE_API_URL || '';

function formatShortDate(iso) {
  if (!iso) return 'Recent';
  try {
    return new Intl.DateTimeFormat('en-IN', {
      month: 'short',
      day: 'numeric',
    }).format(new Date(iso));
  } catch {
    return 'Recent';
  }
}

/**
 * Compact light-theme GitHub proof bar backed by cached GET /api/github.
 * Falls back cleanly to verified static repository metadata from projects.js
 * when offline or running without the API server — zero broken states or layout shift.
 */
export function GitHubPulse() {
  const [pulse, setPulse] = useState(null);

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE}/api/github`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.available) setPulse(data);
      })
      .catch(() => {
        // silent fallback to verified static metadata
      });
    return () => {
      active = false;
    };
  }, []);

  const totalStarsFallback = PROJECTS.reduce(
    (sum, p) => sum + Number(p.repoMeta?.stars || 0),
    0
  );

  const isLive = Boolean(pulse?.available);
  const stars = isLive ? pulse.totalStars : totalStarsFallback;
  const languages = isLive && pulse.topLanguages?.length
    ? pulse.topLanguages.map((l) => l.name)
    : ['Python', 'TypeScript', 'JavaScript'];

  return (
    <SpotlightCard className="mt-6 p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
        {/* Identity & live indicator */}
        <div className="flex items-start gap-3.5 sm:items-center">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)] text-heading">
            <Github size={18} />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-display text-sm font-bold text-heading">
                github.com/beastspirit2005
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-2.5 py-0.5 font-mono text-[10px] text-muted">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isLive ? 'bg-[var(--color-emerald)]' : 'bg-[var(--color-accent)]'
                  }`}
                />
                {isLive ? 'Live API' : 'Verified repos'}
              </span>
            </div>
            <p className="mt-0.5 font-mono text-[11px] text-muted">
              {isLive && pulse.latestRepo ? (
                <>
                  Latest push: <span className="text-heading">{pulse.latestRepo.name}</span> ·{' '}
                  {formatShortDate(pulse.latestRepo.pushedAt)}
                </>
              ) : (
                <>
                  Flagship repos: <span className="text-heading">Digital-Rakshak</span> (276) ·{' '}
                  <span className="text-heading">GoalForge_Ai-</span> (219)
                </>
              )}
            </p>
          </div>
        </div>

        {/* Right metrics + languages + profile link */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
          <div className="flex items-center gap-4 font-mono text-[11px] text-muted">
            {isLive && (
              <span className="inline-flex items-center gap-1.5">
                <GitBranch size={13} className="text-accent" />
                <strong className="text-heading">{pulse.publicRepos}</strong> repos
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Star size={13} className="text-accent" />
              <strong className="text-heading">{stars}</strong> stars
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {languages.slice(0, 3).map((lang) => (
              <span key={lang} className="tag-mono">
                {lang}
              </span>
            ))}
          </div>

          <a
            href={SOCIAL.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link-arrow text-xs"
          >
            GitHub <ExternalLink size={12} />
          </a>
        </div>
      </div>
    </SpotlightCard>
  );
}
