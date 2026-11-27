import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-128px)] max-w-[1200px] flex-col items-start justify-center px-6">
      <span className="font-mono text-[10px] text-[#3B82F6] tracking-widest uppercase">404</span>
      <h1 className="font-display mt-4 text-5xl font-bold text-[#F8FAFC]">Page not found</h1>
      <p className="mt-4 text-[#94A3B8] max-w-sm">
        This route doesn't exist. The page may have moved or the URL is incorrect.
      </p>
      <Link to="/" className="btn-primary mt-8">
        Back to home
      </Link>
    </div>
  );
}
