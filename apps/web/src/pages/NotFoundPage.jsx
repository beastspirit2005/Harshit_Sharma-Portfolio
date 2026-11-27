import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Reveal } from '../components/Reveal.jsx';

export function NotFoundPage() {
  return (
    <Reveal className="mx-auto flex min-h-[calc(100vh-140px)] max-w-[1200px] flex-col items-start justify-center px-6">
      <span className="label">404 · Route Missing</span>
      <h1 className="font-display mt-4 text-5xl font-bold text-heading">Page not found</h1>
      <p className="mt-4 max-w-md text-body">
        The route you requested doesn&apos;t exist or may have moved. You can return home or press{' '}
        <kbd className="rounded-sm border border-[var(--color-border)] px-1.5 py-0.5 font-mono text-xs text-heading">
          ⌘K
        </kbd>{' '}
        to jump directly to any page.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/" className="btn-primary text-xs">
          <ArrowLeft size={14} /> Back to home
        </Link>
        <Link to="/projects" className="btn-ghost text-xs">
          Explore projects
        </Link>
      </div>
    </Reveal>
  );
}
