import { SOCIAL } from '../data/projects.js';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#263244] bg-[#090D14]">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 py-8 sm:flex-row sm:items-center">
        <span className="font-mono text-xs text-[#94A3B8]">
          © {year} Harshit Sharma
        </span>

        <div className="flex gap-6">
          <a
            href={SOCIAL.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-[#94A3B8] hover:text-[#F8FAFC] transition-colors duration-150"
            aria-label="GitHub profile"
          >
            GitHub
          </a>
          <a
            href={SOCIAL.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-[#94A3B8] hover:text-[#F8FAFC] transition-colors duration-150"
            aria-label="LinkedIn profile"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${SOCIAL.email}`}
            className="font-mono text-xs text-[#94A3B8] hover:text-[#F8FAFC] transition-colors duration-150"
            aria-label="Send email"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
