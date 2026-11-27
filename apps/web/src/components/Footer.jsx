import { Link } from 'react-router-dom';
import { SOCIAL } from '../data/projects.js';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-[var(--color-border)] bg-canvas-deep">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 py-8 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-muted">
            © {year} Harshit Sharma
          </span>
          <span className="hidden sm:inline font-mono text-[10px] text-muted/60">
            · Engineered with React + Express on Vercel Services
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <Link
            to="/projects/digital-rakshak"
            className="font-mono text-xs text-muted transition-colors duration-150 hover:text-accent"
          >
            Case Study
          </Link>
          <a
            href={SOCIAL.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-muted transition-colors duration-150 hover:text-heading"
            aria-label="GitHub profile"
          >
            GitHub
          </a>
          <a
            href={SOCIAL.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-muted transition-colors duration-150 hover:text-heading"
            aria-label="LinkedIn profile"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${SOCIAL.email}`}
            className="font-mono text-xs text-muted transition-colors duration-150 hover:text-heading"
            aria-label="Send email"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
