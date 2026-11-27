import { Download, FileText, Github, Linkedin } from 'lucide-react';
import { PERSON, SOCIAL, CERTIFICATIONS } from '../data/projects.js';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { Reveal } from '../components/Reveal.jsx';
import { SpotlightCard } from '../components/SpotlightCard.jsx';
import { PortraitFrame } from '../components/PortraitFrame.jsx';

export function ResumePage() {
  usePageMeta({
    title: 'Resume',
    description:
      'Resume status, verified profile summary, and direct GitHub / LinkedIn links for Harshit Sharma.',
    path: '/resume',
  });

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-20">
      <Reveal className="mb-14 border-b border-[var(--color-border)] pb-10">
        <span className="label">Resume</span>
        <h1 className="type-page mt-3 text-heading">
          Curriculum Vitae
        </h1>
        <p className="mt-3 max-w-xl text-body">
          A verified PDF resume will be linked here once finalized—profile links and structural
          overview are below.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        {/* Architectural Document Outline */}
        <Reveal>
          <SpotlightCard className="p-6 sm:p-10">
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
              <span className="w-fit rounded-[2px] border border-[var(--color-border)] bg-[var(--color-bg-deep)] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-muted">
                PDF Pending
              </span>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                  Experience
                </span>
                <div className="mt-2 rounded-[2px] border border-[var(--color-border)] bg-[var(--color-bg-deep)] p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-display text-sm font-semibold text-heading">
                      {PERSON.internship.role} — {PERSON.internship.company}
                    </p>
                    <span className="font-mono text-[10px] text-[var(--color-emerald)]">
                      {PERSON.internship.period}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                  Education
                </span>
                <div className="mt-2 rounded-[2px] border border-[var(--color-border)] bg-[var(--color-bg-deep)] p-3.5">
                  <p className="font-display text-sm font-semibold text-heading">{PERSON.degree}</p>
                  <p className="font-mono text-[11px] text-muted">{PERSON.university}</p>
                </div>
              </div>

              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                  Projects
                </span>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <div className="rounded-[2px] border border-[var(--color-border)] bg-[var(--color-bg-deep)] p-3">
                    <p className="font-display text-sm font-semibold text-heading">
                      Digital Rakshak
                    </p>
                    <p className="font-mono text-[10px] text-muted">
                      FastAPI · Next.js 16 · Neo4j · FinGuard
                    </p>
                  </div>
                  <div className="rounded-[2px] border border-[var(--color-border)] bg-[var(--color-bg-deep)] p-3">
                    <p className="font-display text-sm font-semibold text-heading">GoalForge AI</p>
                    <p className="font-mono text-[10px] text-muted">
                      Next.js 16 · FastAPI · Gemini + Ollama
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                  Certifications
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {CERTIFICATIONS.slice(0, 3).map((cert) => (
                    <span
                      key={cert.id}
                      className="rounded-[2px] border border-[var(--color-border)] bg-[var(--color-bg-deep)] px-2.5 py-1 font-mono text-[10px] text-muted"
                    >
                      {cert.issuer.split(' / ')[0]}
                      {' — '}
                      {cert.id === 'google-ai' ? 'Google AI Professional' :
                       cert.id === 'nvidia-ml' ? 'Fundamentals of ML' :
                       cert.id === 'ibm-python' ? 'Python for Data Science & AI' :
                       cert.title}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Action Card */}
        <Reveal delay={0.08}>
          <SpotlightCard className="p-6 sm:p-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-[2px] border border-[var(--color-border)] bg-[var(--color-bg-deep)]">
              <FileText size={19} className="text-accent" />
            </div>

            <h2 className="font-display mt-5 text-xl font-semibold text-heading">
              Resume PDF coming soon
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-body">
              Rather than linking a fabricated sample PDF, the download button unlocks once my
              finalized resume PDF is uploaded. You can review my work via GitHub or LinkedIn:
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

            <div className="mt-7 border-t border-[var(--color-border)] pt-5">
              <button
                type="button"
                disabled
                className="inline-flex cursor-not-allowed items-center gap-2 rounded-[2px] border border-[var(--color-border-strong)] bg-[var(--color-bg-deep)] px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-body opacity-80"
              >
                <Download size={14} className="text-muted" /> Download PDF — Coming Soon
              </button>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </div>
  );
}
