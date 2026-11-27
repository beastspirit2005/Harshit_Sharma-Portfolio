import { Download, FileText } from 'lucide-react';

export function ResumePage() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-20">
      {/* Page header */}
      <div className="mb-14 border-b border-[#263244] pb-10">
        <span className="label">Resume</span>
        <h1 className="font-display mt-3 text-5xl font-bold tracking-tight text-[#F8FAFC]">
          Curriculum Vitae
        </h1>
      </div>

      {/* Coming-soon state — honest, no fake PDF */}
      <div className="max-w-2xl">
        <div className="card p-10 flex flex-col items-start gap-6">
          <div className="w-12 h-12 border border-[#263244] flex items-center justify-center">
            <FileText size={20} className="text-[#3B82F6]" />
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">Resume coming soon</h2>
            <p className="mt-2 text-[#94A3B8] leading-relaxed max-w-md">
              A downloadable PDF resume will be available here once it has been finalised. 
              In the meantime, the best way to see my work is through my projects and GitHub.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="https://github.com/beastspirit2005"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              View GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/harshit-sharma-200624280/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              LinkedIn Profile
            </a>
          </div>

          {/* Placeholder download button (disabled) */}
          <div className="w-full border-t border-[#263244] pt-6 opacity-40 cursor-not-allowed select-none">
            <button
              type="button"
              disabled
              className="inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-[#94A3B8]"
              aria-label="Download not yet available"
            >
              <Download size={14} />
              Download PDF — not yet available
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
