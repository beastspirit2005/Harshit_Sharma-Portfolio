import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  CAPABILITY_LEVELS,
  MINDSET_STEPS,
  PERSON,
  SKILLS,
  SOCIAL,
} from '../data/projects.js';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { Reveal } from '../components/Reveal.jsx';
import { PortraitFrame } from '../components/PortraitFrame.jsx';

export function AboutPage() {
  usePageMeta({
    title: 'About',
    description:
      'About Harshit Sharma — Computer Science student at Manipal University Jaipur and Software Development Engineer Intern at HKRM.Labs.',
    path: '/about',
  });

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-20">
      {/* Page header */}
      <Reveal className="mb-14 border-b border-[var(--color-border)] pb-10">
        <span className="label">About</span>
        <h1 className="type-page mt-3">
          Harshit Sharma
        </h1>
        <p className="mt-3 max-w-[55ch] text-lg text-muted">
          Software Engineer · AI Systems · Security &amp; Backend Reliability
        </p>
      </Reveal>

      {/* Two-column editorial layout */}
      <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-[2fr_1fr] lg:gap-16">
        <div className="min-w-0 space-y-16">
          {/* Concise introduction */}
          <Reveal>
            <h2 className="type-section mb-4">Who I am</h2>
            <p className="max-w-[65ch] leading-relaxed text-body">
              I&apos;m a Computer Science undergraduate at{' '}
              <strong className="font-semibold text-heading">{PERSON.university}</strong> and
              currently a{' '}
              <strong className="font-semibold text-heading">
                {PERSON.internship.role} at {PERSON.internship.company}
              </strong>
              . I build systems where AI reasoning meets backend durability and application
              security.
            </p>
          </Reveal>

          {/* What I enjoy building */}
          <Reveal>
            <h2 className="font-display mb-4 text-2xl font-semibold text-heading">
              What I enjoy building
            </h2>
            <p className="leading-relaxed text-body">
              Workflows that move cleanly from raw model outputs or unstructured user reports to
              deterministic, auditable APIs—whether scoring transaction fraud signals, chaining
              immutable incident states, or coordinating hybrid cloud/local inference.
            </p>
          </Reveal>

          {/* Technical interests */}
          <Reveal>
            <h2 className="font-display mb-5 text-2xl font-semibold text-heading">
              Technical interests
            </h2>
            <ul className="space-y-3 border-l border-[var(--color-border)] pl-5 text-sm leading-relaxed text-body">
              <li>Multi-agent evaluation flows &amp; hybrid Gemini / Ollama / ONNX pipelines</li>
              <li>Durable backend delivery (Transactional Outbox, backoff retries, idempotency)</li>
              <li>Cryptographic tamper-evidence (SHA-256 hash chains &amp; HMAC checkpoints)</li>
              <li>Graph-backed relationship analysis using Neo4j &amp; PostgreSQL</li>
            </ul>
          </Reveal>

          {/* Engineering philosophy — clean editorial vertical sequence */}
          <Reveal>
            <span className="label">Engineering Philosophy</span>
            <h2 className="type-section mt-2 mb-6">
              Understand. Build. Break. Improve.
            </h2>

            <ol className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {MINDSET_STEPS.map((item) => (
                <li key={item.step} className="py-7">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-accent">{item.step} —</span>
                    <h3 className="font-display text-lg font-semibold tracking-tight text-heading">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 max-w-[60ch] pl-10 text-sm leading-relaxed text-body">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ol>

            <p className="mt-5 text-xs italic text-muted">
              Curious by default. Disciplined by choice.
            </p>
          </Reveal>

          {/* Level 1 & Level 2 Capabilities linked to verified project evidence */}
          <Reveal>
            <span className="label">Capabilities</span>
            <h2 className="font-display mt-2 mb-6 text-2xl font-semibold text-heading">
              Capabilities linked to real systems
            </h2>

            <div className="space-y-8">
              {CAPABILITY_LEVELS.map((cap) => (
                <div
                  key={cap.id}
                  className="border-t border-[var(--color-border)] pt-5"
                >
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                    <h3 className="font-display text-lg font-semibold text-heading">{cap.title}</h3>
                    <Link to={cap.evidenceTo} className="link-arrow text-xs">
                      {cap.evidenceLabel} <ArrowRight size={12} />
                    </Link>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{cap.description}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {cap.tools.map((tool) => (
                      <span key={tool} className="tag-mono">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Complete tool inventory by layer */}
          <Reveal>
            <h2 className="font-display mb-5 text-xl font-semibold text-heading">
              Tools &amp; Languages
            </h2>
            <div className="space-y-5 border-t border-[var(--color-border)] pt-5">
              {Object.entries(SKILLS).map(([group, list]) => (
                <div
                  key={group}
                  className="grid grid-cols-1 gap-2 sm:grid-cols-[140px_1fr] sm:items-baseline"
                >
                  <span className="font-mono text-xs uppercase tracking-wider text-muted">
                    {group}
                  </span>
                  <p className="font-mono text-xs leading-relaxed text-body">
                    {list.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Restraint editorial sidebar */}
        <aside className="space-y-6 lg:sticky lg:top-24">
          <Reveal direction="left">
            <PortraitFrame variant="card" subtitle={PERSON.university} status="HKRM.Labs" />
          </Reveal>

          <div className="divide-y divide-[var(--color-border)] rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] px-5 shadow-[var(--shadow-card)]">
            <div className="py-4">
              <span className="label">Education</span>
              <p className="mt-2 font-display text-sm font-semibold text-heading">
                {PERSON.degree}
              </p>
              <p className="mt-0.5 text-xs text-muted">{PERSON.university}</p>
            </div>

            <div className="py-4">
              <span className="label">Current Role</span>
              <p className="mt-2 font-display text-sm font-semibold text-heading">
                {PERSON.internship.role}
              </p>
              <p className="mt-0.5 text-xs text-muted">
                {PERSON.internship.company} · {PERSON.internship.period}
              </p>
            </div>

            <div className="py-4">
              <span className="label">Direct</span>
              <div className="mt-2 space-y-2 text-xs">
                <a
                  href={`mailto:${SOCIAL.email}`}
                  className="block break-all text-body hover:text-accent"
                >
                  {SOCIAL.email}
                </a>
                <a
                  href={SOCIAL.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-body hover:text-accent"
                >
                  github.com/beastspirit2005
                </a>
                <a
                  href={SOCIAL.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-body hover:text-accent"
                >
                  LinkedIn Profile <ArrowRight size={11} />
                </a>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Colophon / How This Site Is Built (braydoncoyer.dev & rauno.me inspired) */}
      <Reveal className="mt-20 border-t border-[var(--color-border)] pt-14">
        <div className="mb-6">
          <span className="label">Colophon</span>
          <h2 className="type-section mt-2 text-heading">How this site is built</h2>
          <p className="mt-2 max-w-xl text-sm text-muted">
            Typography, runtime architecture, and built-in keyboard utilities powering this
            light-theme portfolio.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* Typography */}
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-card)]">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
              Typography
            </span>
            <div className="mt-3 space-y-2.5">
              <div>
                <p className="font-display text-lg font-bold text-heading">Plus Jakarta Sans</p>
                <p className="font-mono text-[10px] text-muted">Headings &amp; Display</p>
              </div>
              <div>
                <p className="font-serif-editorial text-xl text-accent">Instrument Serif Italic</p>
                <p className="font-mono text-[10px] text-muted">Editorial Emphasis</p>
              </div>
              <div>
                <p className="font-mono text-xs text-heading">IBM Plex Mono · DM Sans</p>
                <p className="font-mono text-[10px] text-muted">Metadata &amp; Reading Copy</p>
              </div>
            </div>
          </div>

          {/* Stack */}
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-card)]">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
              Stack &amp; Hosting
            </span>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {['React 19', 'Vite 6', 'Tailwind CSS v4', 'Motion', 'Express API', 'Vercel'].map(
                (item) => (
                  <span key={item} className="tag-mono">
                    {item}
                  </span>
                )
              )}
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted">
              Warm editorial light tokens (`#FAF9F6` canvas, `#4F46E5` indigo accent) with
              GPU-composited transitions and full `prefers-reduced-motion` support.
            </p>
          </div>

          {/* Shortcuts */}
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-card)]">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
              Keyboard Utilities
            </span>
            <ul className="mt-3 space-y-2.5 text-xs">
              <li className="flex items-center justify-between gap-2">
                <span className="text-body">Command Palette</span>
                <kbd className="rounded-md border border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)] px-2 py-0.5 font-mono text-[10px] text-heading">
                  Ctrl + K
                </kbd>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span className="text-body">Interactive Terminal</span>
                <kbd className="rounded-md border border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)] px-2 py-0.5 font-mono text-[10px] text-heading">
                  Ctrl + J
                </kbd>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span className="text-body">Close Overlay</span>
                <kbd className="rounded-md border border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)] px-2 py-0.5 font-mono text-[10px] text-heading">
                  ESC
                </kbd>
              </li>
            </ul>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
