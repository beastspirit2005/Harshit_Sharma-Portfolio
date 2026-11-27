import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  Copy,
  Cpu,
  Github,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Server,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { EASE_EDITORIAL } from '../animations/presets.js';
import {
  CAPABILITY_DOMAINS,
  MINDSET_STEPS,
  PERSON,
  PROJECTS,
  SOCIAL,
} from '../data/projects.js';
import { Reveal, StaggerGroup, StaggerItem } from '../components/Reveal.jsx';
import { SpotlightCard } from '../components/SpotlightCard.jsx';
import { HeroSchematic } from '../components/HeroSchematic.jsx';
import { PortraitFrame } from '../components/PortraitFrame.jsx';
import { BrowserFrame } from '../components/BrowserFrame.jsx';
import { Lightbox } from '../components/Lightbox.jsx';

const DOMAIN_ICONS = {
  'ai-ml': Cpu,
  backend: Server,
  security: ShieldCheck,
  frontend: Layers,
};

function SocialRow() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard?.writeText(SOCIAL.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="flex flex-wrap items-center gap-4">
      <a
        href={SOCIAL.github}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-sm border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-xs text-body transition-colors hover:border-accent hover:text-heading"
        aria-label="GitHub"
      >
        <Github size={14} /> GitHub
      </a>
      <a
        href={SOCIAL.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-sm border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-xs text-body transition-colors hover:border-accent hover:text-heading"
        aria-label="LinkedIn"
      >
        <Linkedin size={14} /> LinkedIn
      </a>
      <button
        type="button"
        onClick={copyEmail}
        className="inline-flex items-center gap-2 rounded-sm border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 font-mono text-[11px] text-body transition-colors hover:border-accent hover:text-heading"
        aria-label="Copy email address"
      >
        {copied ? (
          <>
            <Check size={13} className="text-[#10B981]" /> Copied email
          </>
        ) : (
          <>
            <Copy size={13} className="text-accent" /> {SOCIAL.email}
          </>
        )}
      </button>
      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
        <MapPin size={12} className="text-accent" />
        Jaipur · India
      </span>
    </div>
  );
}

export function HomePage() {
  const featured = PROJECTS.find((p) => p.featured);
  const secondary = PROJECTS.find((p) => !p.featured);
  const [lightboxState, setLightboxState] = useState({ items: [], index: null });

  const openPreview = (items, index = 0) => setLightboxState({ items, index });

  return (
    <>
      {/* ══ 1. HERO ═══════════════════════════════════════════════════════ */}
      <section className="relative flex min-h-[calc(100vh-64px)] items-center py-14 sm:py-20">
        <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          {/* Left column — kinetic staggered typography */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
              className="mb-5 inline-flex items-center gap-2.5 rounded-sm border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5"
            >
              <span className="relative flex h-2 w-2">
                <span className="pulse-dot absolute inline-flex h-full w-full rounded-full bg-[#10B981]" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-body">
                SOFTWARE ENGINEER · AI · SECURITY
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_EDITORIAL }}
              className="font-display text-5xl font-bold leading-[1.04] tracking-tight text-heading sm:text-6xl lg:text-[4.25rem]"
            >
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-[#3B82F6] via-[#60A5FA] to-[#38BDF8] bg-clip-text text-transparent">
                Harshit.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: EASE_EDITORIAL }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-body"
            >
              {PERSON.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: EASE_EDITORIAL }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Link to="/projects" className="btn-primary">
                Explore my work <ArrowRight size={16} />
              </Link>
              <Link to="/projects/digital-rakshak" className="btn-ghost">
                <Terminal size={15} className="text-accent" /> Digital Rakshak Case Study
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.34 }}
              className="mt-10"
            >
              <SocialRow />
            </motion.div>
          </div>

          {/* Right column — interactive engineering architecture schematic */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: EASE_EDITORIAL }}
          >
            <HeroSchematic />
          </motion.div>
        </div>
      </section>

      <div className="hairline-gradient" />

      {/* ══ 2. ABOUT INTRO + PORTRAIT + MINDSET ═══════════════════════════ */}
      <section className="bg-alt py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[290px_1fr] lg:gap-16">
            {/* Editorial framed portrait */}
            <Reveal direction="right">
              <PortraitFrame
                variant="card"
                subtitle="B.Tech CSE · MUJ"
                status="HKRM.Labs"
              />
            </Reveal>

            {/* Intro copy + connected engineering loop */}
            <Reveal delay={0.08}>
              <span className="label">About & Engineering Identity</span>
              <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-heading sm:text-4xl">
                Turning complex AI & security ideas into resilient software.
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-body">
                I&apos;m a Computer Science student at{' '}
                <strong className="font-semibold text-heading">Manipal University Jaipur</strong>,
                currently working as a{' '}
                <strong className="font-semibold text-heading">
                  Software Development Engineer Intern at HKRM.Labs
                </strong>
                . My work spans multi-agent inference pipelines, cryptographic evidence engines,
                and clean full-stack product delivery.
              </p>

              {/* 4-step engineering mindset pipeline */}
              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {MINDSET_STEPS.map((item) => (
                  <SpotlightCard key={item.step} className="p-3.5">
                    <span className="font-mono text-[10px] text-accent">{item.step}</span>
                    <p className="mt-1 font-display text-sm font-semibold tracking-tight text-heading">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">{item.detail}</p>
                  </SpotlightCard>
                ))}
              </div>

              <div className="mt-7 flex items-center gap-6">
                <Link to="/about" className="link-arrow">
                  Full story & capabilities <ArrowRight size={14} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="hairline-gradient" />

      {/* ══ 3. SELECTED WORK (VISUAL ASYMMETRIC SHOWCASE) ═════════════════ */}
      <section className="py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <Reveal>
            <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="label">Selected Work</span>
                <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-heading sm:text-4xl">
                  Shipped systems & engineering case studies
                </h2>
              </div>
              <Link to="/projects" className="link-arrow">
                Explore all projects <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>

          <div className="space-y-8">
            {/* Featured 01: Digital Rakshak — asymmetric full-width showcase */}
            {featured && (
              <Reveal>
                <SpotlightCard hoverLift className="p-5 sm:p-8">
                  <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
                    <BrowserFrame
                      url="rakshak-backend.vercel.app"
                      src={featured.previewImage}
                      alt="Digital Rakshak Live Threat Command Panel"
                      badge="Live App"
                      onExpand={() => openPreview(featured.gallery, 0)}
                    />

                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="label">01 — Flagship Platform</span>
                        <span className="font-mono text-[10px] text-muted">
                          {featured.contributors} contributors
                        </span>
                      </div>

                      <h3 className="font-display mt-3 text-3xl font-bold tracking-tight text-heading">
                        {featured.title}
                      </h3>
                      <p className="mt-2 text-sm font-medium text-accent">{featured.tagline}</p>
                      <p className="mt-4 text-sm leading-relaxed text-body">
                        {featured.description}
                      </p>

                      <ul className="mt-5 space-y-2">
                        {featured.highlights.slice(0, 3).map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-body"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {featured.stack.slice(0, 6).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-deep)] px-2 py-0.5 font-mono text-[10px] text-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-7 flex flex-wrap items-center gap-3">
                        <Link to={featured.caseStudy} className="btn-primary text-xs">
                          Read Engineering Case Study <ArrowRight size={14} />
                        </Link>
                        <a
                          href={featured.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-ghost text-xs"
                        >
                          Live Site ↗
                        </a>
                        <a
                          href={featured.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-arrow ml-1 text-xs"
                        >
                          <Github size={13} /> Repo
                        </a>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            )}

            {/* Secondary 02: GoalForge AI — compact crisp browser showcase */}
            {secondary && (
              <Reveal delay={0.08}>
                <SpotlightCard hoverLift className="p-5 sm:p-8">
                  <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
                    <div className="order-2 lg:order-1">
                      <div className="flex items-center justify-between gap-3">
                        <span className="label">02 — Solo Full-Stack Build</span>
                        <span className="font-mono text-[10px] text-muted">
                          Hybrid Cloud + Local AI
                        </span>
                      </div>

                      <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-heading sm:text-3xl">
                        {secondary.title}
                      </h3>
                      <p className="mt-2 text-sm font-medium text-accent">{secondary.tagline}</p>
                      <p className="mt-4 text-sm leading-relaxed text-body">
                        {secondary.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {secondary.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-deep)] px-2 py-0.5 font-mono text-[10px] text-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-7 flex flex-wrap items-center gap-3">
                        <Link to="/projects#goalforge-ai" className="btn-primary text-xs">
                          Explore Gallery & Specs <ArrowRight size={14} />
                        </Link>
                        <a
                          href={secondary.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-ghost text-xs"
                        >
                          Live Demo ↗
                        </a>
                        <a
                          href={secondary.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-arrow ml-1 text-xs"
                        >
                          <Github size={13} /> Repo
                        </a>
                      </div>
                    </div>

                    <div className="order-1 lg:order-2">
                      <BrowserFrame
                        url="goal-forge-ai-lake.vercel.app"
                        src={secondary.previewImage}
                        alt="GoalForge AI Landing & Risk Dashboard"
                        badge="5 Screens"
                        onExpand={() => openPreview(secondary.gallery, 0)}
                      />
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      <div className="hairline-gradient" />

      {/* ══ 4. TECHNICAL CAPABILITIES BENTO GRID ══════════════════════════ */}
      <section className="bg-alt py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <Reveal>
            <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="label">Capabilities</span>
                <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-heading">
                  Core engineering stack
                </h2>
              </div>
              <Link to="/about" className="link-arrow">
                Complete technical matrix <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {CAPABILITY_DOMAINS.map((domain) => {
              const Icon = DOMAIN_ICONS[domain.id] || Cpu;
              return (
                <StaggerItem key={domain.id}>
                  <SpotlightCard hoverLift className="flex h-full flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-deep)] text-accent">
                            <Icon size={17} />
                          </span>
                          <h3 className="font-display text-lg font-semibold text-heading">
                            {domain.title}
                          </h3>
                        </div>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-muted">{domain.summary}</p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {domain.items.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-deep)] px-2.5 py-1 font-mono text-[11px] text-body transition-colors hover:border-accent"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <p className="mt-5 border-t border-[var(--color-border)] pt-3 font-mono text-[10px] text-accent">
                      Applied in: {domain.projectRef}
                    </p>
                  </SpotlightCard>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      <div className="hairline-gradient" />

      {/* ══ 5. EXPERIENCE & CURRENTLY EXPLORING ═══════════════════════════ */}
      <section className="py-24">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-6 lg:grid-cols-2">
          {/* Experience teaser */}
          <Reveal>
            <span className="label">Experience</span>
            <h2 className="font-display mt-2 text-2xl font-semibold text-heading">
              Current & Academic Timeline
            </h2>

            <div className="mt-6 space-y-4">
              <SpotlightCard className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-display font-semibold text-heading">
                      {PERSON.internship.role}
                    </p>
                    <p className="mt-0.5 text-sm text-muted">{PERSON.internship.company}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-deep)] px-2.5 py-1 font-mono text-[10px] text-accent">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                    {PERSON.internship.period}
                  </span>
                </div>
              </SpotlightCard>

              <SpotlightCard className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-display font-semibold text-heading">{PERSON.degree}</p>
                    <p className="mt-0.5 text-sm text-muted">{PERSON.university}</p>
                  </div>
                  <span className="font-mono text-[10px] text-muted">In Progress</span>
                </div>
              </SpotlightCard>
            </div>

            <Link to="/experience" className="link-arrow mt-6 inline-flex">
              View timeline <ArrowRight size={14} />
            </Link>
          </Reveal>

          {/* Currently exploring log */}
          <Reveal delay={0.1}>
            <span className="label">Currently Exploring</span>
            <h2 className="font-display mt-2 text-2xl font-semibold text-heading">
              Active technical focus
            </h2>

            <SpotlightCard className="mt-6 p-6">
              <ul className="space-y-4">
                {[
                  {
                    tag: 'AI / ML',
                    text: 'Multi-task DistilBERT ONNX inference & ensemble consensus gating',
                  },
                  {
                    tag: 'RELIABILITY',
                    text: 'Transactional Outbox durability & idempotent webhook settlement',
                  },
                  {
                    tag: 'SECURITY',
                    text: 'Cryptographic hash chaining & verifiable audit records',
                  },
                  {
                    tag: 'INFRA',
                    text: 'Polyglot Vercel Services monorepo architectures (React + Express / FastAPI)',
                  },
                ].map((entry) => (
                  <li key={entry.tag} className="flex items-start gap-3">
                    <span className="mt-0.5 shrink-0 rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-deep)] px-2 py-0.5 font-mono text-[9px] text-accent">
                      {entry.tag}
                    </span>
                    <span className="text-sm leading-relaxed text-body">{entry.text}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>

      <div className="hairline-gradient" />

      {/* ══ 6. CONTACT INVITATION ═════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-alt py-24">
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-56"
          style={{
            background:
              'radial-gradient(ellipse 60% 90% at 50% 100%, var(--color-horizon-1), transparent 75%)',
          }}
          aria-hidden="true"
        />

        <Reveal className="relative mx-auto max-w-[1200px] px-6 text-center">
          <span className="label">Next Step</span>
          <h2 className="font-display mt-4 text-4xl font-bold leading-tight tracking-tight text-heading sm:text-5xl">
            Let&apos;s build something
            <br />
            worth engineering.
          </h2>
          <p className="mx-auto mt-5 max-w-md text-body">
            Open to software engineering internships, AI systems work, and technical collaborations.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link to="/contact" className="btn-primary">
              Get in touch <ArrowRight size={16} />
            </Link>
            <a href={`mailto:${SOCIAL.email}`} className="btn-ghost">
              <Mail size={15} className="text-accent" /> {SOCIAL.email}
            </a>
          </div>
        </Reveal>
      </section>

      <Lightbox
        items={lightboxState.items}
        activeIndex={lightboxState.index}
        onClose={() => setLightboxState({ items: [], index: null })}
        onNavigate={(idx) => setLightboxState((prev) => ({ ...prev, index: idx }))}
      />
    </>
  );
}
