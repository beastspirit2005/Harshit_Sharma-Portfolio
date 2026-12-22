import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Download, ExternalLink, FileText, Github, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SPRING_SNAPPY } from '../animations/presets.js';
import { CERTIFICATIONS, HACKATHONS, LEADERSHIP, PERSON, SKILLS, SOCIAL } from '../data/projects.js';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import { Reveal } from '../components/Reveal.jsx';
import { SpotlightCard } from '../components/SpotlightCard.jsx';
import { PortraitFrame } from '../components/PortraitFrame.jsx';

const FOCUS_FILTERS = ['All', 'AI & ML', 'Backend', 'Security', 'Frontend'];

const CERT_LABELS = {
  'internshala-ai-selection': 'AI Internship Selection',
  'google-ai': 'Google AI Professional',
  'nvidia-ml': 'Fundamentals of ML',
  'ibm-python': 'Python for Data Science & AI',
  'oracle-db': 'Database Foundations',
  'packt-oop': 'Python for OOP',
};

const CERT_TAGS = {
  'internshala-ai-selection': ['AI & ML'],
  'google-ai': ['AI & ML'],
  'nvidia-ml': ['AI & ML'],
  'ibm-python': ['AI & ML', 'Backend'],
  'oracle-db': ['Backend'],
  'packt-oop': ['Backend'],
};

const SKILL_GROUP_TAGS = {
  Languages: ['AI & ML', 'Backend', 'Frontend'],
  'AI / ML': ['AI & ML'],
  'Backend & Data': ['Backend', 'Security'],
  Frontend: ['Frontend'],
  'Security & Integrity': ['Security'],
  'Tools & Infra': ['Backend', 'Frontend'],
};

function matchesFocus(active, tags) {
  return active === 'All' || tags.includes(active);
}

export function ResumePage() {
  usePageMeta({
    title: 'Resume',
    description:
      'Download Harshit Sharma’s resume PDF or inspect his verified Software Development Engineer experience, projects, leadership, and coursework.',
    path: '/resume',
  });

  const [focus, setFocus] = useState('All');
  const reduced = useReducedMotion();

  const drMatches = matchesFocus(focus, ['AI & ML', 'Backend', 'Security', 'Frontend']);
  const gfMatches = matchesFocus(focus, ['AI & ML', 'Backend', 'Frontend']);
  const internMatches = matchesFocus(focus, ['Backend', 'Frontend', 'AI & ML']);
  const ieeeMatches = focus === 'All';

  const itemStateClass = (matched) =>
    focus === 'All'
      ? ''
      : matched
        ? 'border-[var(--color-accent)]/50 bg-[var(--color-accent-tint)]/35 ring-1 ring-[var(--color-accent)]/15'
        : 'opacity-40';

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-20">
      <Reveal className="mb-10 border-b border-[var(--color-border)] pb-10">
        <span className="label">Resume</span>
        <h1 className="type-page mt-3 text-heading">Curriculum Vitae</h1>
        <p className="mt-3 max-w-xl text-body">
          Updated CV covering Software Development Engineer experience, selected engineering systems,
          leadership, coursework, and verified credentials.
        </p>

        {/* Interactive Focus-Area Filter Bar */}
        <div className="mt-7 flex flex-wrap items-center gap-2">
          <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            Highlight focus:
          </span>
          {FOCUS_FILTERS.map((tag) => {
            const active = focus === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setFocus(tag)}
                aria-pressed={active}
                className={`relative rounded-full border px-3.5 py-1.5 font-mono text-[11px] transition-colors ${
                  active
                    ? 'border-[var(--color-accent)] font-medium text-accent'
                    : 'border-[var(--color-border)] bg-[var(--color-surface)] text-muted hover:border-[var(--color-border-strong)] hover:text-heading'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={reduced ? undefined : 'resume-focus-pill'}
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 -z-10 rounded-full bg-[var(--color-accent-tint)]"
                  />
                )}
                {tag}
              </button>
            );
          })}
        </div>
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
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--color-emerald)]">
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
                  <div
                    className={`rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-deep)] p-3.5 transition-all duration-200 ${itemStateClass(internMatches)}`}
                  >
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
                      className={`rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-deep)] p-3.5 transition-all duration-200 ${itemStateClass(ieeeMatches)}`}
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
                  <div
                    className={`rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-deep)] p-3.5 transition-all duration-200 ${itemStateClass(drMatches)}`}
                  >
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
                  <div
                    className={`rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-deep)] p-3.5 transition-all duration-200 ${itemStateClass(gfMatches)}`}
                  >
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
                  {Object.entries(SKILLS).map(([group, list]) => {
                    const matched = matchesFocus(focus, SKILL_GROUP_TAGS[group] || ['Backend']);
                    return (
                      <p
                        key={group}
                        className={`font-mono text-[11px] leading-relaxed transition-opacity duration-200 ${
                          matched ? 'opacity-100' : 'opacity-35'
                        }`}
                      >
                        <span className={matched && focus !== 'All' ? 'font-semibold text-accent' : 'text-heading'}>
                          {group}:
                        </span>{' '}
                        <span className="text-muted">{list.join(', ')}</span>
                      </p>
                    );
                  })}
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
                  {CERTIFICATIONS.map((cert) => {
                    const matched = matchesFocus(focus, CERT_TAGS[cert.id] || ['AI & ML']);
                    return (
                      <span
                        key={cert.id}
                        className={`rounded-full border px-2.5 py-1 font-mono text-[10px] transition-all duration-200 ${
                          focus !== 'All' && matched
                            ? 'border-[var(--color-accent)]/50 bg-[var(--color-accent-tint)] text-accent'
                            : focus !== 'All'
                              ? 'border-[var(--color-border)] bg-[var(--color-bg-deep)] text-muted opacity-35'
                              : 'border-[var(--color-border)] bg-[var(--color-bg-deep)] text-muted'
                        }`}
                      >
                        {cert.issuer.split(' / ')[0]} — {CERT_LABELS[cert.id] || cert.title}
                      </span>
                    );
                  })}
                  <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-bg-deep)] px-2.5 py-1 font-mono text-[10px] text-heading">
                    SEA Award 2026
                  </span>
                  <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-bg-deep)] px-2.5 py-1 font-mono text-[10px] text-heading">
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
                <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-bg-deep)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted">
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
