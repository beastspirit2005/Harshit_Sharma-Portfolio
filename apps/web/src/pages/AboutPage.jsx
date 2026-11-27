import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Code2, Container, Cpu, Layout, Server } from 'lucide-react';
import { EASE_EDITORIAL } from '../animations/presets.js';
import { MINDSET_STEPS, PERSON, SKILLS, SOCIAL } from '../data/projects.js';
import { Reveal } from '../components/Reveal.jsx';
import { SpotlightCard } from '../components/SpotlightCard.jsx';
import { PortraitFrame } from '../components/PortraitFrame.jsx';

const SKILL_ICONS = {
  Languages: Code2,
  'AI / ML': Cpu,
  Backend: Server,
  Frontend: Layout,
  Infrastructure: Container,
};

export function AboutPage() {
  const [activeStep, setActiveStep] = useState(0);
  const currentStep = MINDSET_STEPS[activeStep];

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-20">
      {/* Page header */}
      <Reveal className="mb-14 border-b border-[var(--color-border)] pb-10">
        <span className="label">About</span>
        <h1 className="font-display mt-3 text-5xl font-bold tracking-tight text-heading">
          Harshit Sharma
        </h1>
        <p className="mt-3 max-w-xl text-lg text-muted">
          AI Systems Builder · Computer Science Student · Engineering Intern
        </p>
      </Reveal>

      {/* Two-column editorial layout */}
      <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-[2fr_1fr] lg:gap-16">
        {/* Main editorial column */}
        <div className="space-y-14 min-w-0">
          <Reveal>
            <h2 className="font-display mb-4 text-2xl font-semibold text-heading">Who I am</h2>
            <p className="leading-relaxed text-body">
              I&apos;m a Computer Science student at{' '}
              <strong className="font-semibold text-heading">Manipal University Jaipur</strong>,
              currently interning as a Software Development Engineer at{' '}
              <strong className="font-semibold text-heading">HKRM.Labs</strong>. I build systems
              at the intersection of AI, security, and backend engineering—from fraud detection
              engines to multi-agent orchestrators.
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <h2 className="font-display mb-4 text-2xl font-semibold text-heading">
              What I enjoy building
            </h2>
            <div className="space-y-3 leading-relaxed text-body">
              <p>
                Systems that sit at the boundary between intelligence and production reliability.
                I&apos;m drawn to problems requiring structured reasoning under uncertainty—fraud
                detection, threat intelligence, workforce telemetry—and translating research
                pipelines into clean, observable APIs.
              </p>
              <p>
                I write Python for heavy systems work (FastAPI, PyTorch, ONNX) and TypeScript /
                React for responsive product interfaces. I care about the complete lifecycle from
                a model artifact to a resilient cloud deployment.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="font-display mb-4 text-2xl font-semibold text-heading">
              Technical interests
            </h2>
            <SpotlightCard className="p-6">
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  'Multi-agent AI orchestration and RAG systems',
                  'Backend reliability (Transactional Outbox, Saga patterns)',
                  'Adversarial ML and cybersecurity intelligence',
                  'Graph databases for ring & fraud topology (Neo4j)',
                  'ONNX edge inference & local/cloud AI routing',
                  'Cryptographic hash chains for data custody',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-body">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>

          {/* Interactive Engineering Philosophy Loop */}
          <Reveal delay={0.1}>
            <h2 className="font-display mb-5 text-2xl font-semibold text-heading">
              Engineering philosophy
            </h2>

            <SpotlightCard className="p-6">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {MINDSET_STEPS.map((item, idx) => {
                  const active = idx === activeStep;
                  return (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      className={`rounded-sm border px-3 py-2.5 text-left transition-colors ${
                        active
                          ? 'border-accent bg-[var(--color-accent-soft)]'
                          : 'border-[var(--color-border)] bg-[var(--color-bg-deep)] hover:border-[var(--color-border-strong)]'
                      }`}
                    >
                      <span className="font-mono text-[10px] text-accent">{item.step}</span>
                      <p className="mt-0.5 font-display text-xs font-semibold text-heading">
                        {item.title}
                      </p>
                    </button>
                  );
                })}
              </div>

              <motion.div
                key={currentStep.step}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, ease: EASE_EDITORIAL }}
                className="mt-4 rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-deep)] p-4"
              >
                <p className="font-mono text-xs text-accent">
                  {currentStep.step} · {currentStep.title}
                </p>
                <p className="mt-1.5 text-sm text-body">{currentStep.detail}</p>
              </motion.div>

              <p className="mt-4 text-xs italic text-muted">
                Curious by default. Disciplined by choice.
              </p>
            </SpotlightCard>
          </Reveal>

          {/* Categorized Technical Skills */}
          <Reveal delay={0.12}>
            <h2 className="font-display mb-6 text-2xl font-semibold text-heading">
              Technical stack breakdown
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {Object.entries(SKILLS).map(([category, items]) => {
                const Icon = SKILL_ICONS[category] || Code2;
                return (
                  <SpotlightCard key={category} className="p-5">
                    <div className="flex items-center gap-2.5">
                      <Icon size={15} className="text-accent" />
                      <span className="label">{category}</span>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-deep)] px-2.5 py-1 font-mono text-[11px] text-body transition-colors hover:border-accent"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Sticky sidebar anchored with studio portrait */}
        <aside className="space-y-6 lg:sticky lg:top-24">
          <Reveal direction="left">
            <PortraitFrame variant="card" subtitle={PERSON.university} status="HKRM.Labs" />
          </Reveal>

          <Reveal delay={0.05} direction="left">
            <SpotlightCard className="p-5">
              <span className="label">Education</span>
              <div className="mt-3">
                <p className="font-display font-semibold text-heading">{PERSON.degree}</p>
                <p className="mt-1 text-sm text-muted">{PERSON.university}</p>
                <p className="mt-2 font-mono text-[11px] text-accent">In Progress</p>
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.08} direction="left">
            <SpotlightCard className="p-5">
              <span className="label">Currently</span>
              <div className="mt-3">
                <p className="font-display font-semibold text-heading">
                  {PERSON.internship.role}
                </p>
                <p className="mt-1 text-sm text-muted">{PERSON.internship.company}</p>
                <span className="mt-2.5 inline-flex items-center gap-1.5 rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-deep)] px-2.5 py-0.5 font-mono text-[10px] text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                  {PERSON.internship.period}
                </span>
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.1} direction="left">
            <SpotlightCard className="p-5">
              <span className="label">Connect</span>
              <div className="mt-3 space-y-2.5">
                <a
                  href={`mailto:${SOCIAL.email}`}
                  className="block break-all text-sm text-body transition-colors hover:text-accent"
                >
                  {SOCIAL.email}
                </a>
                <a
                  href={SOCIAL.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-sm text-body transition-colors hover:text-accent"
                >
                  github.com/beastspirit2005
                </a>
                <a
                  href={SOCIAL.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-body transition-colors hover:text-accent"
                >
                  LinkedIn Profile <ArrowRight size={12} />
                </a>
              </div>
            </SpotlightCard>
          </Reveal>
        </aside>
      </div>
    </div>
  );
}
