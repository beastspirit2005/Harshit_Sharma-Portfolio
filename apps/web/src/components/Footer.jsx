import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { EASE_EDITORIAL } from '../animations/presets.js';
import { SOCIAL } from '../data/projects.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

export function Footer() {
  const year = new Date().getFullYear();
  const reduced = useReducedMotion();

  return (
    <footer className="relative z-10 border-t border-[var(--color-border)] bg-canvas-deep">
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0 }}
        transition={{ duration: reduced ? 0 : 0.34, ease: EASE_EDITORIAL }}
      >
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 py-8 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-xs text-heading">Harshit Sharma © {year}</p>
            <a
              href={`mailto:${SOCIAL.email}`}
              className="touch-target mt-1 inline-block font-mono text-xs text-accent transition-colors duration-150 hover:text-[var(--color-accent-hover)]"
            >
              {SOCIAL.email}
            </a>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-6">
            <Link
              to="/projects/digital-rakshak"
              className="touch-target font-body text-xs font-medium text-muted transition-colors duration-150 hover:text-heading"
            >
              Case Study
            </Link>
            <a
              href={SOCIAL.github}
              target="_blank"
              rel="noopener noreferrer"
              className="touch-target font-body text-xs font-medium text-muted transition-colors duration-150 hover:text-heading"
            >
              GitHub
            </a>
            <a
              href={SOCIAL.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="touch-target font-body text-xs font-medium text-muted transition-colors duration-150 hover:text-heading"
            >
              LinkedIn
            </a>
          </nav>
        </div>
      </motion.div>
    </footer>
  );
}
