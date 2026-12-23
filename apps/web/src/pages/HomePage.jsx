import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import {
  ArrowRight,
  Award,
  Check,
  Code2,
  Copy,
  Database,
  FileText,
  Github,
  Linkedin,
  Mail,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { EASE_EDITORIAL, HERO_TIMING, VIEWPORT_DEFAULT } from '../animations/presets.js';
import {
  CAPABILITY_LEVELS,
  CERTIFICATIONS,
  EXPLORING_THEMES,
  HACKATHONS,
  MINDSET_STEPS,
  PERSON,
  PROJECTS,
  SOCIAL,
} from '../data/projects.js';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import { useIntroReady } from '../App.jsx';
import { Reveal, StaggerGroup, StaggerItem } from '../components/Reveal.jsx';
import { SpotlightCard } from '../components/SpotlightCard.jsx';
import { EngineeringInterestsMap } from '../components/EngineeringInterestsMap.jsx';
import { FraudLifecycleStrip } from '../components/FraudLifecycleStrip.jsx';
import { BrowserFrame } from '../components/BrowserFrame.jsx';
import { Lightbox } from '../components/Lightbox.jsx';
import { MaskedText } from '../components/motion/MaskedText.jsx';
import { MagneticButton } from '../components/motion/MagneticButton.jsx';
import { CountUp } from '../components/motion/CountUp.jsx';
import { MarqueeStrip } from '../components/motion/MarqueeStrip.jsx';
import { GitHubPulse } from '../components/GitHubPulse.jsx';

const MARQUEE_ITEMS = [
  'Google AI Professional',
  'NVIDIA Fundamentals of ML',
  'IBM Python for Data Science',
  'Oracle Academy Database',
  'She Can Foundation · Internshala',
  'FastAPI',
  'Next.js 16',
  'PostgreSQL',
  'Neo4j',
  'Redis Streams',
  'Gemini & Ollama',
];

const CAP_ICONS = [Sparkles, ShieldCheck, Database, Code2];

export function HomePage() {
  usePageMeta({
    title: '',
    description:
      'Harshit Sharma — Software Engineer building practical software solutions at the intersection of AI, security, and engineering.',
    path: '/',
  });

  const featured = PROJECTS.find((p) => p.featured);
  const secondary = PROJECTS.find((p) => !p.featured);
  const [copied, setCopied] = useState(false);
  const [lightboxState, setLightboxState] = useState({ items: [], index: null });
  const reduced = useReducedMotion();
  const introReady = useIntroReady();

  /* Subtle scroll-linked parallax for Hero visual card */
  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const portraitY = useTransform(heroScroll, [0, 1], reduced ? [0, 0] : [0, 36]);
  const chipTopY = useTransform(heroScroll, [0, 1], reduced ? [0, 0] : [0, -18]);
  const chipBotY = useTransform(heroScroll, [0, 1], reduced ? [0, 0] : [0, 20]);

  const copyEmail = async () => {
    await navigator.clipboard?.writeText(SOCIAL.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <>
      {/* ══ 1. PROOF-LED EDITORIAL HERO ═══════════════════════════════════ */}
      <section ref={heroRef} className="relative py-12 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            {/* Left column — Identity, editorial display headline & CTAs */}
            <div>
              {/* Status pill */}
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{
                  duration: HERO_TIMING.eyebrowDuration,
                  delay: HERO_TIMING.eyebrowDelay,
                  ease: EASE_EDITORIAL,
                }}
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-1.5 font-mono text-[11px] font-medium text-heading shadow-[0_2px_10px_-4px_rgba(17,24,39,0.08)]">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="pulse-dot absolute inline-flex h-full w-full rounded-full bg-[var(--color-emerald)]" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-emerald)]" />
                  </span>
                  <span>SDE Intern @ {PERSON.internship.company} · Open to SWE &amp; AI Roles</span>
                </span>
              </motion.div>

              <h1 className="type-hero mt-6">
                <MaskedText ready={introReady} delay={HERO_TIMING.headlineDelay}>
                  Hi, I&apos;m Harshit.
                </MaskedText>
                <MaskedText ready={introReady} delay={HERO_TIMING.headlineDelay + 0.08}>
                  I build{' '}
                  <span className="font-serif-editorial font-normal text-accent">
                    reliable
                  </span>{' '}
                  AI systems.
                </MaskedText>
              </h1>

              <motion.p
                initial={reduced ? false : { opacity: 0, y: 12 }}
                animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{
                  duration: HERO_TIMING.bodyDuration,
                  delay: HERO_TIMING.bodyDelay,
                  ease: EASE_EDITORIAL,
                }}
                className="mt-6 max-w-[52ch] text-base leading-relaxed text-body sm:text-lg"
              >
                Computer Science engineer focused on distributed APIs, structured AI orchestration,
                and tamper-evident security software — shipped end to end.
              </motion.p>

              {/* Tight magnetic CTA group */}
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{
                  duration: HERO_TIMING.ctaDuration,
                  delay: HERO_TIMING.ctaDelay,
                  ease: EASE_EDITORIAL,
                }}
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <MagneticButton>
                  <Link to="/projects" className="btn-primary">
                    Explore Projects <ArrowRight size={16} />
                  </Link>
                </MagneticButton>
                <MagneticButton strength={0.12}>
                  <Link to="/resume" className="btn-ghost">
                    <FileText size={15} /> Resume
                  </Link>
                </MagneticButton>
              </motion.div>

              {/* Quiet micro-bar */}
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 6 }}
                animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                transition={{
                  duration: HERO_TIMING.metaDuration,
                  delay: HERO_TIMING.metaDelay,
                  ease: EASE_EDITORIAL,
                }}
                className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--color-border)] pt-5"
              >
                <a
                  href={SOCIAL.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="touch-target inline-flex items-center gap-1.5 font-mono text-[11px] text-muted transition-colors hover:text-heading"
                >
                  <Github size={13} /> GitHub
                </a>
                <a
                  href={SOCIAL.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="touch-target inline-flex items-center gap-1.5 font-mono text-[11px] text-muted transition-colors hover:text-heading"
                >
                  <Linkedin size={13} /> LinkedIn
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="touch-target inline-flex items-center gap-1.5 font-mono text-[11px] text-muted transition-colors hover:text-accent"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <motion.span
                        key="copied"
                        initial={reduced ? false : { opacity: 0, y: 3 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduced ? undefined : { opacity: 0, y: -3 }}
                        transition={{ duration: reduced ? 0 : 0.16 }}
                        className="inline-flex items-center gap-1.5 text-[var(--color-emerald)]"
                      >
                        <Check size={12} /> Copied email
                      </motion.span>
                    ) : (
                      <motion.span
                        key="email"
                        initial={reduced ? false : { opacity: 0, y: 3 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduced ? undefined : { opacity: 0, y: -3 }}
                        transition={{ duration: reduced ? 0 : 0.16 }}
                        className="inline-flex items-center gap-1.5"
                      >
                        <Copy size={12} className="text-accent" /> {SOCIAL.email}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </motion.div>
            </div>

            {/* Right column — Framed portrait + floating proof chips with scroll parallax */}
            <motion.div
              initial={reduced ? false : { opacity: 0, scale: 0.96, y: 14 }}
              animate={introReady ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.62, delay: HERO_TIMING.visualDelay, ease: EASE_EDITORIAL }}
              className="relative mx-auto w-full max-w-[380px] lg:ml-auto lg:mr-0"
            >
              {/* Soft tilted tint backdrop card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 -rotate-2 rounded-[24px] bg-gradient-to-br from-[#EEF2FF] via-[#F7F6F2] to-[#FEF3C7]/60 border border-[var(--color-border)]"
              />

              <motion.div style={{ y: portraitY }} className="relative">
                <div className="overflow-hidden rounded-2xl border border-[var(--color-border-strong)] bg-[var(--color-surface)] p-2.5 shadow-[var(--shadow-card-hover)]">
                  <div className="aspect-[4/4.5] w-full overflow-hidden rounded-xl bg-[var(--color-surface-subtle)]">
                    <img
                      src="/assets/harshit-portrait.jpg"
                      alt="Harshit Sharma — Software Engineer"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between px-1 pb-1">
                    <div>
                      <p className="font-display text-sm font-bold text-heading">Harshit Sharma</p>
                      <p className="font-mono text-[10px] text-muted">{PERSON.university}</p>
                    </div>
                    <span className="rounded-full bg-[var(--color-accent-tint)] px-2.5 py-1 font-mono text-[10px] font-medium text-accent">
                      B.Tech CSE
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Floating Proof Chip 1 — top left */}
              <motion.div
                style={{ y: chipTopY }}
                initial={reduced ? false : { opacity: 0, x: -12 }}
                animate={introReady ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
                transition={{ duration: 0.5, delay: 0.36, ease: EASE_EDITORIAL }}
                className="hidden sm:flex items-center gap-2.5 rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface)]/95 px-3.5 py-2.5 shadow-[var(--shadow-pill)] backdrop-blur-md absolute -left-8 top-8"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-accent-tint)] text-accent">
                  <ShieldCheck size={16} />
                </span>
                <div>
                  <p className="font-display text-xs font-bold text-heading">Digital Rakshak</p>
                  <p className="font-mono text-[10px] text-muted">276 commits · Lead BE</p>
                </div>
              </motion.div>

              {/* Floating Proof Chip 2 — bottom right */}
              <motion.div
                style={{ y: chipBotY }}
                initial={reduced ? false : { opacity: 0, x: 12 }}
                animate={introReady ? { opacity: 1, x: 0 } : { opacity: 0, x: 12 }}
                transition={{ duration: 0.5, delay: 0.44, ease: EASE_EDITORIAL }}
                className="hidden sm:flex items-center gap-2.5 rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface)]/95 px-3.5 py-2.5 shadow-[var(--shadow-pill)] backdrop-blur-md absolute -right-6 bottom-16"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-[var(--color-emerald)]">
                  <Award size={16} />
                </span>
                <div>
                  <p className="font-display text-xs font-bold text-heading">
                    {CERTIFICATIONS.length} Verified Certs
                  </p>
                  <p className="font-mono text-[10px] text-muted">Google · NVIDIA · IBM</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══ 2. CREDENTIALS & STACK MARQUEE RIBBON ═════════════════════════ */}
      <section className="border-y border-[var(--color-border)] bg-[var(--color-surface-subtle)]/70 py-5">
        <div className="mx-auto max-w-[1200px] px-6">
          <MarqueeStrip
            items={MARQUEE_ITEMS}
            label="Verified credentials and core technologies"
          />
        </div>
      </section>

      {/* ══ 3. SELECTED WORK — BENTO SHOWCASE ═════════════════════════════ */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <Reveal className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="label">Selected Work</span>
              <h2 className="type-section mt-2 text-heading">
                Shipped engineering projects
              </h2>
            </div>
            <Link to="/projects" className="link-arrow">
              All project galleries &amp; specs <ArrowRight size={14} />
            </Link>
          </Reveal>

          <div className="space-y-6">
            {/* Digital Rakshak — Full-width flagship bento card */}
            {featured && (
              <Reveal>
                <SpotlightCard className="p-5 sm:p-8 lg:p-10">
                  <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
                    {/* Soft tinted presentation mat behind BrowserFrame */}
                    <div className="rounded-2xl bg-gradient-to-br from-[#EEF2FF] via-[#F7F6F2] to-[#E0E7FF]/60 p-3 sm:p-4 border border-[var(--color-border)]">
                      <BrowserFrame
                        url="rakshak-backend.vercel.app"
                        src={featured.previewImage}
                        alt="Digital Rakshak Landing Overview (Light Mode)"
                        badge="Live"
                        onExpand={() => setLightboxState({ items: featured.gallery, index: 0 })}
                      />
                    </div>

                    <StaggerGroup stagger={0.08} delay={0.04}>
                      <StaggerItem>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-[var(--color-accent-tint)] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-accent">
                            01 · Flagship Case Study
                          </span>
                          <span className="font-mono text-[11px] text-muted">
                            Team of {featured.contributors}
                          </span>
                        </div>
                        <h3 className="type-project mt-3 text-heading">
                          {featured.title}
                        </h3>
                      </StaggerItem>

                      {/* Animated verifiable metrics */}
                      <StaggerItem>
                        <div className="mt-4 grid grid-cols-2 gap-3">
                          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-3">
                            <p className="font-display text-2xl font-extrabold text-heading">
                              <CountUp to={276} />
                            </p>
                            <p className="font-mono text-[10px] text-muted">Lead BE/AI commits</p>
                          </div>
                          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-3">
                            <p className="font-display text-2xl font-extrabold text-heading">
                              <CountUp to={8} />
                            </p>
                            <p className="font-mono text-[10px] text-muted">Lifecycle states</p>
                          </div>
                        </div>
                      </StaggerItem>

                      <StaggerItem>
                        <p className="mt-4 text-sm font-medium leading-relaxed text-heading">
                          {featured.problemStatement}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-body">
                          {featured.homeSummary}
                        </p>
                      </StaggerItem>

                      <StaggerItem>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {featured.stack.slice(0, 6).map((tech) => (
                            <span key={tech} className="tag-mono">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </StaggerItem>

                      <StaggerItem>
                        <div className="mt-6 flex flex-wrap items-center gap-4">
                          <MagneticButton strength={0.12}>
                            <Link to={featured.caseStudy} className="btn-primary !py-2.5 text-xs">
                              Read Case Study <ArrowRight size={14} />
                            </Link>
                          </MagneticButton>
                          <a
                            href={featured.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="link-arrow text-xs"
                          >
                            Live ↗
                          </a>
                          <a
                            href={featured.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="touch-target inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-heading"
                          >
                            <Github size={13} /> Repo
                          </a>
                        </div>
                      </StaggerItem>
                    </StaggerGroup>
                  </div>

                  {/* Interactive clickable 8-stage state machine */}
                  <FraudLifecycleStrip />
                </SpotlightCard>
              </Reveal>
            )}

            {/* Asymmetric Bento Row: GoalForge AI (1.2fr) + Dark-Ink Snapshot (0.8fr) */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.25fr_0.75fr]">
              {secondary && (
                <Reveal delay={0.06} className="h-full">
                  <SpotlightCard className="flex h-full flex-col justify-between p-5 sm:p-7">
                    <div>
                      <div className="mb-5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-2.5">
                        <BrowserFrame
                          url="goal-forge-ai-lake.vercel.app"
                          src={secondary.previewImage}
                          alt="GoalForge AI Landing Overview"
                          onExpand={() => setLightboxState({ items: secondary.gallery, index: 0 })}
                        />
                      </div>

                      <span className="rounded-full bg-[var(--color-surface-subtle)] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-accent border border-[var(--color-border)]">
                        02 · Solo AI Platform
                      </span>
                      <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-heading">
                        {secondary.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-body">
                        {secondary.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {secondary.stack.slice(0, 5).map((tech) => (
                          <span key={tech} className="tag-mono">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[var(--color-border)] pt-5">
                      <Link to="/projects/goalforge-ai" className="btn-ghost !py-2 !px-3.5 text-xs">
                        Gallery &amp; Specs <ArrowRight size={13} />
                      </Link>
                      <a
                        href={secondary.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-arrow text-xs"
                      >
                        Live ↗
                      </a>
                      <a
                        href={secondary.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="touch-target inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-heading"
                      >
                        <Github size={13} /> Repo
                      </a>
                    </div>
                  </SpotlightCard>
                </Reveal>
              )}

              {/* Right column — Balanced 2-card light editorial bento stack */}
              <div className="flex h-full flex-col gap-5">
                {/* Card 1: Verifiable KPI Snapshot (2x2 + commit split bar) */}
                <Reveal delay={0.1}>
                  <SpotlightCard className="p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="label">Snapshot · 2026</span>
                      <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--color-emerald)]">
                        Verified
                      </span>
                    </div>
                    <h3 className="font-display mt-2.5 text-lg font-bold tracking-tight text-heading">
                      At a glance
                    </h3>

                    <div className="mt-4 grid grid-cols-2 gap-2.5">
                      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-3.5">
                        <p className="font-display text-2xl font-extrabold text-heading">
                          <CountUp to={495} />
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] text-muted">Project commits</p>
                      </div>
                      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-3.5">
                        <p className="font-display text-2xl font-extrabold text-heading">
                          <CountUp to={CERTIFICATIONS.length} />
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] text-muted">Certifications</p>
                      </div>
                      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-3.5">
                        <p className="font-display text-2xl font-extrabold text-heading">
                          <CountUp to={HACKATHONS.length} />
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] text-muted">Awards &amp; events</p>
                      </div>
                      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-3.5">
                        <p className="font-display text-2xl font-extrabold text-heading">
                          <CountUp to={PROJECTS.length} />
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] text-muted">Live platforms</p>
                      </div>
                    </div>

                    {/* Proportional split — real repo commit data */}
                    <div className="mt-4 space-y-1.5">
                      <div className="flex items-center justify-between font-mono text-[10px] text-muted">
                        <span>Digital Rakshak · 276</span>
                        <span>GoalForge AI · 219</span>
                      </div>
                      <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-[var(--color-border)]">
                        <span className="h-full bg-[var(--color-accent)]" style={{ width: '55.8%' }} />
                        <span className="h-full bg-indigo-300" style={{ width: '44.2%' }} />
                      </div>
                    </div>
                  </SpotlightCard>
                </Reveal>

                {/* Card 2: Credentials & Recognition Highlights */}
                <Reveal delay={0.16} className="flex-1">
                  <SpotlightCard className="flex h-full flex-col justify-between p-6">
                    <div>
                      <span className="label">Highlights</span>
                      <ul className="mt-3 divide-y divide-[var(--color-border)]">
                        <li className="flex items-center justify-between gap-2 py-2.5 text-xs">
                          <span className="font-medium text-heading">SEA Award 2026</span>
                          <span className="font-mono text-[10px] text-muted">MUJ CSE</span>
                        </li>
                        <li className="flex items-center justify-between gap-2 py-2.5 text-xs">
                          <span className="font-medium text-heading">Google AI Professional</span>
                          <span className="font-mono text-[10px] text-muted">7 courses</span>
                        </li>
                        <li className="flex items-center justify-between gap-2 py-2.5 text-xs">
                          <span className="font-medium text-heading">NVIDIA Fundamentals of ML</span>
                          <span className="font-mono text-[10px] text-muted">Coursera</span>
                        </li>
                        <li className="flex items-center justify-between gap-2 py-2.5 text-xs">
                          <span className="font-medium text-heading">She Can Foundation · AI</span>
                          <span className="font-mono text-[10px] text-muted">Internshala</span>
                        </li>
                      </ul>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--color-border)] pt-4">
                      <span className="truncate font-mono text-[10px] text-muted">
                        {PERSON.university}
                      </span>
                      <Link to="/experience" className="link-arrow shrink-0 text-xs">
                        All Credentials <ArrowRight size={13} />
                      </Link>
                    </div>
                  </SpotlightCard>
                </Reveal>
              </div>
            </div>

            {/* Live cached GitHub Pulse bar */}
            <Reveal delay={0.12}>
              <GitHubPulse />
            </Reveal>
          </div>
        </div>
      </section>

      <div className="hairline-gradient" />

      {/* ══ 4. EDITORIAL APPROACH & CAPABILITIES BENTO ════════════════════ */}
      <section className="bg-alt py-20 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <Reveal>
              <span className="label">Approach</span>
              <h2 className="type-section mt-3 text-heading">
                How I build systems.
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-body">
                From Manipal University Jaipur to software engineering at{' '}
                <strong className="font-semibold text-heading">HKRM.Labs</strong>, I focus on
                explicit system contracts, measurable reliability, and security under uncertainty.
              </p>
              <Link to="/about" className="link-arrow mt-6 inline-flex">
                About &amp; background <ArrowRight size={14} />
              </Link>
            </Reveal>

            <StaggerGroup stagger={0.08} delay={0.04} className="space-y-3">
              {MINDSET_STEPS.map((item) => (
                <StaggerItem key={item.step}>
                  <div className="grid grid-cols-[44px_1fr] items-baseline gap-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-4 shadow-[0_1px_2px_rgba(17,24,39,0.03)] sm:grid-cols-[48px_140px_1fr]">
                    <span className="font-mono text-xs font-medium text-accent">{item.step}</span>
                    <span className="font-display text-sm font-bold tracking-tight text-heading">
                      {item.title}
                    </span>
                    <span className="col-span-2 text-sm leading-relaxed text-muted sm:col-span-1">
                      {item.detail}
                    </span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>

          {/* 2x2 Capabilities Bento */}
          <div className="mt-20">
            <Reveal className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="label">Technical Capabilities</span>
                <h2 className="type-section mt-2 text-heading">
                  Capabilities backed by implementation
                </h2>
              </div>
              <Link to="/about" className="link-arrow">
                Full stack matrix <ArrowRight size={14} />
              </Link>
            </Reveal>

            <StaggerGroup
              stagger={0.08}
              delay={0.04}
              className="grid grid-cols-1 gap-5 md:grid-cols-2"
            >
              {CAPABILITY_LEVELS.map((cap, idx) => {
                const Icon = CAP_ICONS[idx % CAP_ICONS.length];
                return (
                  <StaggerItem key={cap.id}>
                    <SpotlightCard hoverLift className="flex h-full flex-col justify-between p-6 sm:p-7">
                      <div>
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-accent-tint)] text-accent">
                          <Icon size={18} />
                        </span>
                        <h3 className="font-display mt-4 text-xl font-bold text-heading">
                          {cap.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-body">{cap.description}</p>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {cap.tools.map((tool) => (
                            <span key={tool} className="tag-mono">
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                      <Link to={cap.evidenceTo} className="link-arrow mt-5 inline-flex text-xs">
                        {cap.evidenceLabel} <ArrowRight size={12} />
                      </Link>
                    </SpotlightCard>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>
        </div>
      </section>

      <div className="hairline-gradient" />

      {/* ══ 5. INTERACTIVE ENGINEERING INTERESTS MAP ══════════════════════ */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <Reveal className="mb-10">
            <span className="label">Engineering Interests</span>
            <h2 className="type-section mt-2 text-heading">
              How my technical focus connects to shipped code
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <EngineeringInterestsMap />
          </Reveal>
        </div>
      </section>

      <div className="hairline-gradient" />

      {/* ══ 6. EXPERIENCE & CURRENTLY EXPLORING ═══════════════════════════ */}
      <section className="bg-alt py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-6 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <span className="label">Experience</span>
            <h2 className="font-display mt-2 text-2xl font-bold text-heading">
              Work &amp; Education
            </h2>

            <div className="relative mt-6 pl-6">
              <motion.span
                aria-hidden="true"
                initial={reduced ? { scaleY: 1 } : { scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={VIEWPORT_DEFAULT}
                transition={{ duration: reduced ? 0 : 0.6, ease: EASE_EDITORIAL }}
                className="pointer-events-none absolute bottom-2 left-0 top-2 w-px origin-top bg-[var(--color-border-strong)]"
              />

              <StaggerGroup stagger={0.1} delay={0.06} className="space-y-4">
                <StaggerItem className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[28px] top-6 h-2.5 w-2.5 rounded-full border-2 border-[var(--color-emerald)] bg-[var(--color-background-alt)]"
                  />
                  <SpotlightCard className="p-6">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg font-bold text-heading">
                          {PERSON.internship.role}
                        </h3>
                        <p className="text-sm font-medium text-accent">{PERSON.internship.company}</p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--color-emerald)]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-emerald)]" />
                        {PERSON.internship.period}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-body">
                      {PERSON.internship.summary}
                    </p>
                  </SpotlightCard>
                </StaggerItem>

                <StaggerItem className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[28px] top-6 h-2.5 w-2.5 rounded-full border-2 border-[var(--color-accent)] bg-[var(--color-background-alt)]"
                  />
                  <SpotlightCard className="p-5">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="font-display font-bold text-heading">{PERSON.degree}</p>
                        <p className="text-sm text-muted">{PERSON.university}</p>
                      </div>
                      <span className="font-mono text-xs text-muted">{PERSON.educationPeriod}</span>
                    </div>
                  </SpotlightCard>
                </StaggerItem>
              </StaggerGroup>
            </div>

            <Link to="/experience" className="link-arrow mt-6 inline-flex text-xs">
              Full timeline &amp; certifications <ArrowRight size={13} />
            </Link>
          </Reveal>

          <Reveal delay={0.08}>
            <span className="label">Currently Exploring</span>
            <h2 className="font-display mt-2 text-2xl font-bold text-heading">
              Evolving focus areas
            </h2>

            <StaggerGroup stagger={0.08} delay={0.06} className="mt-6 space-y-3">
              {EXPLORING_THEMES.map((theme) => (
                <StaggerItem key={theme.title}>
                  <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[0_1px_2px_rgba(17,24,39,0.03)]">
                    <h3 className="font-display text-base font-bold text-heading">
                      {theme.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{theme.detail}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </Reveal>
        </div>
      </section>

      {/* ══ 7. DARK-INK CONTRAST CONTACT INVITATION ═══════════════════════ */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0F172A] px-6 py-16 text-center text-white shadow-2xl sm:px-12 sm:py-20">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 -top-24 h-72 w-[520px] -translate-x-1/2 rounded-full opacity-45 blur-[90px]"
                style={{ background: 'radial-gradient(circle, #6366F1 0%, transparent 72%)' }}
              />
              <div className="relative">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-indigo-300">
                  Contact
                </span>
                <h2 className="font-display mt-4 text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl">
                  Let&apos;s build something{' '}
                  <span className="font-serif-editorial font-normal text-indigo-300">
                    worth engineering.
                  </span>
                </h2>
                <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
                  Open to software engineering internships, AI systems work, and technical
                  collaborations.
                </p>
                <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
                  <MagneticButton>
                    <a
                      href={`mailto:${SOCIAL.email}`}
                      className="btn-primary !bg-white !text-[#0F172A] hover:!bg-indigo-50"
                    >
                      <Mail size={15} className="shrink-0" />
                      <span>{SOCIAL.email}</span>
                    </a>
                  </MagneticButton>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/10"
                  >
                    Send a message <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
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
