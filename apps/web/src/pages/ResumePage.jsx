import { ArrowRight, Download, ExternalLink, FileText, Github, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CERTIFICATIONS, HACKATHONS, LEADERSHIP, PERSON, SKILLS, SOCIAL } from '../data/projects.js';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { Reveal } from '../components/Reveal.jsx';
import { SpotlightCard } from '../components/SpotlightCard.jsx';
import { PortraitFrame } from '../components/PortraitFrame.jsx';

export function ResumePage() {
  usePageMeta({
    title: 'Resume',
    description:
      'Download Harshit Sharma’s resume PDF or inspect his verified Software Development Engineer experience, projects, leadership, and coursework.',
    path: '/resume',
  });

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-20">
      <Reveal className="mb-14 border-b border-[var(--color-border)] pb-10">
        <span className="label">Resume</span>
        <h1 className="type-page mt-3 text-heading">Curriculum Vitae</h1>
        <p className="mt-3 max-w-xl text-body">
          Updated CV covering Software Development Engineer experience, selected engineering systems,
          leadership, coursework, and verified credentials.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.25fr_0.75fr]">
        {/* Architectural Document Outline */}
        <Reveal>
          <SpotlightCard className="p-6 sm:p-10">
            <div className="flex flex-col justify-between gap-4 border-b border-[var(--color-border)] pb-6 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <PortraitFrame variant="avatar" />
                <div>
                  <h2 className="font-display text-xl font-bold text-heading">{PERSON.name}</h2>
                  <p className="font-mono text-xs text-accent">
                    Computer Science Engineering · Software Development · AI / ML
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-muted">{PERSON.location}</p>
                </div>
              </div>
              <span className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-deep)] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--color-emerald)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-emerald)]" />
                PDF Available
              </span>
            </div>

            <div className="mt-6 space-y-6">
              {/* Summary */}
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                  Summary
                </span>
                <p className="mt-2 text-sm leading-relaxed text-body">{PERSON.resumeSummary}</p>
              </div>

              {/* Experience & Leadership */}
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                  Experience &amp; Leadership
                </span>
                <div className="mt-2 space-y-2.5">
                  <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-deep)] p-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-display text-sm font-semibold text-heading">
                        {PERSON.internship.role} — {PERSON.internship.company}
                      </p>
                      <span className="font-mono text-[10px] text-[var(--color-emerald)]">
                        {PERSON.internship.mode} · {PERSON.internship.period}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      Selected for a remote software development internship; gaining practical exposure
                      to development workflows and project-based engineering work.
                    </p>
                  </div>

                  {LEADERSHIP.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-deep)] p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-display text-sm font-semibold text-heading">
                          {item.role} — {item.organization}
                        </p>
                        <span className="font-mono text-[10px] text-muted">{item.period}</span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted">{item.summary}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Selected Projects */}
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                  Selected Projects
                </span>
                <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-deep)] p-3.5">
                    <p className="font-display text-sm font-semibold text-heading">
                      Digital Rakshak
                    </p>
                    <p className="mt-1 font-mono text-[10px] text-muted">
                      FastAPI · Next.js 16 · PostgreSQL · Neo4j · Redis Streams
                    </p>
                    <Link
                      to="/projects/digital-rakshak"
                      className="link-arrow mt-2 inline-flex text-[11px]"
                    >
                      Case Study <ArrowRight size={11} />
                    </Link>
                  </div>
                  <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-deep)] p-3.5">
                    <p className="font-display text-sm font-semibold text-heading">GoalForge AI</p>
                    <p className="mt-1 font-mono text-[10px] text-muted">
                      Next.js 16 · FastAPI · PostgreSQL 16 · Gemini + Ollama
                    </p>
                    <Link
                      to="/projects/goalforge-ai"
                      className="link-arrow mt-2 inline-flex text-[11px]"
                    >
                      Project Overview <ArrowRight size={11} />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Technical Skills */}
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                  Technical Skills
                </span>
                <div className="mt-2 space-y-1.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-deep)] p-3.5">
                  {Object.entries(SKILLS).map(([group, list]) => (
                    <p key={group} className="font-mono text-[11px] leading-relaxed text-body">
                      <span className="text-heading">{group}:</span>{' '}
                      <span className="text-muted">{list.join(', ')}</span>
                    </p>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                  Education
                </span>
                <div className="mt-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-deep)] p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-display text-sm font-semibold text-heading">
                      {PERSON.degree}
                    </p>
                    <span className="font-mono text-[10px] text-muted">
                      {PERSON.educationPeriod}
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-[11px] text-muted">{PERSON.university}</p>
                  <p className="mt-2 font-mono text-[10px] leading-relaxed text-muted">
                    Coursework: {PERSON.coursework.join(' · ')}
                  </p>
                </div>
              </div>

              {/* Certifications & Hackathons summary */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                    Certifications &amp; Hackathons ({CERTIFICATIONS.length} certs ·{' '}
                    {HACKATHONS.length} recognitions)
                  </span>
                  <Link to="/experience" className="link-arrow text-[11px]">
                    Inspect Proofs <ArrowRight size={11} />
                  </Link>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {CERTIFICATIONS.map((cert) => (
                    <span
                      key={cert.id}
                      className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-deep)] px-2.5 py-1 font-mono text-[10px] text-muted"
                    >
                      {cert.issuer.split(' / ')[0]} —{' '}
                      {cert.id === 'internshala-ai-selection'
                        ? 'AI Internship Selection'
                        : cert.id === 'google-ai'
                          ? 'Google AI Professional'
                          : cert.id === 'nvidia-ml'
                            ? 'Fundamentals of ML'
                            : cert.id === 'ibm-python'
                              ? 'Python for Data Science & AI'
                              : cert.id === 'oracle-db'
                                ? 'Database Foundations'
                                : cert.id === 'packt-oop'
                                  ? 'Python for OOP'
                                  : cert.title}
                    </span>
                  ))}
                  <span className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-deep)] px-2.5 py-1 font-mono text-[10px] text-heading">
                    SEA Award 2026
                  </span>
                  <span className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-deep)] px-2.5 py-1 font-mono text-[10px] text-heading">
                    IIC 2.0 (Round 3) · IIC 3.0 · Xypher Top 15
                  </span>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Action Sidebar — kept compact so lg:sticky never exceeds 900px viewport */}
        <aside className="space-y-6 lg:sticky lg:top-24">
          <Reveal delay={0.08}>
            <SpotlightCard className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-deep)]">
                  <FileText size={19} className="text-accent" />
                </div>
                <span className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-deep)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted">
                  1 Page · PDF
                </span>
              </div>

              <h2 className="font-display mt-5 text-xl font-semibold text-heading">
                Harshit Sharma — Resume PDF
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-body">
                Download the formatted one-page PDF resume directly or open it in a new browser tab.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={PERSON.resumeUrl}
                  download="Harshit_Sharma_Resume.pdf"
                  className="btn-primary text-xs"
                >
                  <Download size={14} /> Download PDF
                </a>
                <a
                  href={PERSON.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost text-xs"
                >
                  <ExternalLink size={14} /> Open PDF
                </a>
              </div>

              <div className="mt-6 flex flex-wrap gap-4 border-t border-[var(--color-border)] pt-5">
                <a
                  href={SOCIAL.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-arrow text-xs"
                >
                  <Github size={13} /> GitHub
                </a>
                <a
                  href={SOCIAL.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-arrow text-xs"
                >
                  <Linkedin size={13} /> LinkedIn Profile
                </a>
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.12}>
            <SpotlightCard className="p-6">
              <span className="label">Verification &amp; Contact</span>
              <p className="mt-2.5 text-sm leading-relaxed text-body">
                Certificate scans and verification links are documented on the Experience page, or
                reach out directly at{' '}
                <a href={`mailto:${SOCIAL.email}`} className="text-accent hover:underline">
                  {SOCIAL.email}
                </a>
                .
              </p>
              <div className="mt-4 flex flex-wrap gap-4">
                <Link to="/experience" className="link-arrow text-xs">
                  Credentials &amp; Proofs <ArrowRight size={12} />
                </Link>
                <Link to="/contact" className="link-arrow text-xs">
                  Get in Touch <ArrowRight size={12} />
                </Link>
              </div>
            </SpotlightCard>
          </Reveal>
        </aside>
      </div>
    </div>
  );
}
