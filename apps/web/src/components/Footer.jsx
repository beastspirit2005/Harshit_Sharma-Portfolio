import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Terminal } from 'lucide-react';
import { EASE_EDITORIAL } from '../animations/presets.js';
import { SOCIAL } from '../data/projects.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import { LocalClock } from './LocalClock.jsx';

export function Footer({ onOpenTerminal }) {
  const year = new Date().getFullYear();
  const reduced = useReducedMotion();

  return (
    <footer className="relative z-10 border-t border-[var(--color-border)] bg-[var(--color-background-alt)]/70">
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0 }}
        transition={{ duration: reduced ? 0 : 0.34, ease: EASE_EDITORIAL }}
      >
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <Link
                to="/"
                className="font-display text-base font-extrabold tracking-[-0.04em] text-heading"
              >
                H<span className="text-accent">.</span>
              </Link>
              <span className="font-mono text-xs text-muted">
                Harshit Sharma © {year}
              </span>
              <LocalClock />
            </div>
            <a
              href={`mailto:${SOCIAL.email}`}
              className="touch-target inline-block font-mono text-xs text-accent transition-colors duration-150 hover:text-[var(--color-accent-hover)]"
            >
              {SOCIAL.email}
            </a>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-5">
            <Link
              to="/projects"
              className="touch-target font-body text-xs font-medium text-muted transition-colors hover:text-heading"
            >
              Projects
            </Link>
            <Link
              to="/experience"
              className="touch-target font-body text-xs font-medium text-muted transition-colors hover:text-heading"
            >
              Experience
            </Link>
            <Link
              to="/resume"
              className="touch-target font-body text-xs font-medium text-muted transition-colors hover:text-heading"
            >
              Resume
            </Link>
            <a
              href={SOCIAL.github}
              target="_blank"
              rel="noopener noreferrer"
              className="touch-target font-body text-xs font-medium text-muted transition-colors hover:text-heading"
            >
              GitHub
            </a>
            <a
              href={SOCIAL.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="touch-target font-body text-xs font-medium text-muted transition-colors hover:text-heading"
            >
              LinkedIn
            </a>
            {onOpenTerminal && (
              <button
                type="button"
                onClick={onOpenTerminal}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1 font-mono text-[11px] text-muted transition-colors hover:border-[var(--color-accent)] hover:text-accent"
              >
                <Terminal size={11} /> CLI
              </button>
            )}
          </nav>
        </div>
      </motion.div>
    </footer>
  );
}
