import { Download, FileText, Github, Linkedin } from 'lucide-react';
import { PERSON, SOCIAL } from '../data/projects.js';
import { Reveal } from '../components/Reveal.jsx';
import { SpotlightCard } from '../components/SpotlightCard.jsx';
import { PortraitFrame } from '../components/PortraitFrame.jsx';

export function ResumePage() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-20">
      {/* Page header */}
      <Reveal className="mb-14 border-b border-[var(--color-border)] pb-10">
        <span className="label">Resume</span>
        <h1 className="font-display mt-3 text-5xl font-bold tracking-tight text-heading">
          Curriculum Vitae
        </h1>
        <p className="mt-3 max-w-xl text-body">
          A verified PDF resume is being prepared. Profile links and a structural document
          outline are available below.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        {/* Architectural Document Blueprint Preview */}
        <Reveal>
          <SpotlightCard className="relative overflow-hidden p-6 sm:p-10">
            {/* Blueprint document header */}
            <div className="flex flex-col justify-between gap-4 border-b border-[var(--color-border)] pb-6 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <PortraitFrame variant="avatar" />
                <div>
                  <h2 className="font-display text-xl font-bold text-heading">{PERSON.name}</h2>
                  <p className="font-mono text-xs text-accent">
                    Software Engineer · AI · Security
                  </p>
                </div>
              </div>
              <span className="w-fit rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-deep)] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-muted">
                PDF Pending
              </span>
            </div>

            {/* Verified outline preview blocks */}
            <div className="mt-6 space-y-6 opacity-80">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                  Experience
                </span>
                <div className="mt-2 rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-deep)] p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-display text-sm font-semibold text-heading">
                      {PERSON.internship.role} — {PERSON.internship.company}
                    </p>
                    <span className="font-mono text-[10px] text-accent">
                      {PERSON.internship.period}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                  Education
                </span>
                <div className="mt-2 rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-deep)] p-3.5">
                  <p className="font-display text-sm font-semibold text-heading">{PERSON.degree}</p>
                  <p className="font-mono text-[11px] text-muted">{PERSON.university}</p>
                </div>
              </div>

              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                  Selected Projects
                </span>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <div className="rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-deep)] p-3">
                    <p className="font-display text-sm font-semibold text-heading">
                      Digital Rakshak
                    </p>
                    <p className="font-mono text-[10px] text-muted">
                      Next.js 16 · FastAPI · Neo4j · ONNX
                    </p>
                  </div>
                  <div className="rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-deep)] p-3">
                    <p className="font-display text-sm font-semibold text-heading">GoalForge AI</p>
                    <p className="font-mono text-[10px] text-muted">
                      Next.js 16 · FastAPI · Gemini + Ollama
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Action & status sidebar */}
        <Reveal delay={0.08}>
          <SpotlightCard className="p-6 sm:p-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-deep)]">
              <FileText size={19} className="text-accent" />
            </div>

            <h2 className="font-display mt-5 text-xl font-semibold text-heading">
              Resume PDF coming soon
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-body">
              Rather than linking a placeholder file, the PDF download activates as soon as the
              finalized resume document is added. Meanwhile, you can inspect my code and profiles:
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={SOCIAL.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-xs"
              >
                <Github size={14} /> GitHub
              </a>
              <a
                href={SOCIAL.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost text-xs"
              >
                <Linkedin size={14} /> LinkedIn Profile
              </a>
            </div>

            <div className="mt-7 border-t border-[var(--color-border)] pt-5 opacity-55">
              <button
                type="button"
                disabled
                aria-label="PDF download not yet available"
                className="inline-flex cursor-not-allowed items-center gap-2 rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-deep)] px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-muted"
              >
                <Download size={14} /> Download PDF — Coming Soon
              </button>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </div>
  );
}
