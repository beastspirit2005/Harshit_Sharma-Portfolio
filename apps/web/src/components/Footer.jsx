import { Link } from 'react-router-dom';
import { SOCIAL } from '../data/projects.js';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-[var(--color-border)] bg-canvas-deep">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 py-8 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-xs text-heading">Harshit Sharma © {year}</p>
          <a
            href={`mailto:${SOCIAL.email}`}
            className="mt-1 inline-block font-mono text-xs text-accent transition-colors hover:text-[var(--color-accent-hover)]"
          >
            {SOCIAL.email}
          </a>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-6">
          <Link
            to="/projects/digital-rakshak"
            className="font-body text-xs font-medium text-muted transition-colors hover:text-heading"
          >
            Case Study
          </Link>
          <a
            href={SOCIAL.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-xs font-medium text-muted transition-colors hover:text-heading"
          >
            GitHub
          </a>
          <a
            href={SOCIAL.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-xs font-medium text-muted transition-colors hover:text-heading"
          >
            LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  );
}
