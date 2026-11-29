import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { EASE_EDITORIAL, HERO_TIMING, VIEWPORT_DEFAULT } from '../animations/presets.js';
import {
  CAPABILITY_LEVELS,
  EXPLORING_THEMES,
  MINDSET_STEPS,
  PERSON,
  PROJECTS,
  SOCIAL,
} from '../data/projects.js';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import { Reveal, StaggerGroup, StaggerItem } from '../components/Reveal.jsx';
import { SpotlightCard } from '../components/SpotlightCard.jsx';
import { EngineeringInterestsMap } from '../components/EngineeringInterestsMap.jsx';
import { HeroBoundaryVisual } from '../components/HeroBoundaryVisual.jsx';
import { FraudLifecycleStrip } from '../components/FraudLifecycleStrip.jsx';
import { BrowserFrame } from '../components/BrowserFrame.jsx';
import { Lightbox } from '../components/Lightbox.jsx';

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

  const copyEmail = async () => {
    await navigator.clipboard?.writeText(SOCIAL.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <>
      {/* ══ 1. HERO (ASYMMETRIC NEO-SWISS TWO-COLUMN) ═════════════════════ */}
      <section className="relative py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            {/* Left column — Identity-first typography */}
            <div>
              <motion.p
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: HERO_TIMING.eyebrowDuration,
                  delay: HERO_TIMING.eyebrowDelay,
                  ease: EASE_EDITORIAL,
                }}
                className="label"
              >
                SOFTWARE ENGINEER / AI / SECURITY
              </motion.p>

              <h1 className="type-hero mt-4 overflow-hidden">
                <motion.span
                  initial={reduced ? false : { y: '34%', opacity: 0.25 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: HERO_TIMING.headlineDuration,
                    delay: HERO_TIMING.headlineDelay,
                    ease: EASE_EDITORIAL,
                  }}
                  className="block"
                >
                  Hi, I&apos;m <span className="text-accent">Harshit.</span>
                </motion.span>
              </h1>

              <motion.p
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: HERO_TIMING.subheadlineDuration,
                  delay: HERO_TIMING.subheadlineDelay,
                  ease: EASE_EDITORIAL,
                }}
                className="font-display mt-5 max-w-[34ch] text-xl font-semibold leading-snug text-heading sm:text-2xl"
              >
                Building practical software solutions at the intersection of AI, security and engineering.
              </motion.p>

              <motion.p
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: HERO_TIMING.bodyDuration,
                  delay: HERO_TIMING.bodyDelay,
                  ease: EASE_EDITORIAL,
                }}
                className="mt-4 max-w-[54ch] text-base leading-relaxed text-body"
              >
                Focused on distributed APIs, structured AI orchestration, and tamper-evident
                application design.
              </motion.p>

              <div className="mt-8 flex flex-wrap gap-4">
                <motion.div
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: HERO_TIMING.ctaDuration,
                    delay: HERO_TIMING.ctaDelay,
                    ease: EASE_EDITORIAL,
                  }}
                >
                  <Link to="/projects" className="btn-primary">
                    Explore My Work <ArrowRight size={16} />
                  </Link>
                </motion.div>
                <motion.div
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: HERO_TIMING.ctaDuration,
                    delay: HERO_TIMING.ctaDelay + HERO_TIMING.ctaStagger,
                    ease: EASE_EDITORIAL,
                  }}
                >
                  <Link to="/contact" className="btn-ghost">
                    Get In Touch
                  </Link>
                </motion.div>
              </div>

              {/* Subtle professional metadata & links */}
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: HERO_TIMING.metaDuration,
                  delay: HERO_TIMING.metaDelay,
                  ease: EASE_EDITORIAL,
                }}
                className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--color-border)] pt-5"
              >
                <span className="font-mono text-[11px] text-heading">
                  CURRENTLY · {PERSON.internship.company}
                </span>
                <span className="font-mono text-[11px] text-muted">
                  B.Tech CSE · MUJ
                </span>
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
                  className="touch-target inline-flex items-center gap-1.5 font-mono text-[11px] text-muted transition-colors duration-150 hover:text-accent"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <motion.span
                        key="copied"
                        initial={reduced ? false : { opacity: 0, y: 3 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduced ? undefined : { opacity: 0, y: -3 }}
                        transition={{ duration: reduced ? 0 : 0.16, ease: EASE_EDITORIAL }}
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
                        transition={{ duration: reduced ? 0 : 0.16, ease: EASE_EDITORIAL }}
                        className="inline-flex items-center gap-1.5"
                      >
                        <Copy size={12} className="text-accent" /> {SOCIAL.email}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </motion.div>

              {/* Mobile & Tablet purpose-built architecture visual placed below metadata */}
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: HERO_TIMING.metaDelay + 0.06,
                  ease: EASE_EDITORIAL,
                }}
                className="mt-8 lg:hidden"
              >
                <HeroBoundaryVisual slot="compact" />
              </motion.div>
            </div>

            {/* Right column — Desktop art-directed architectural visual */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: HERO_TIMING.visualDelay,
                ease: EASE_EDITORIAL,
              }}
              className="hidden lg:block"
            >
              <HeroBoundaryVisual slot="desktop" />
            </motion.div>
          </div>
        </div>
      </section>

      <div className="hairline-gradient" />

      {/* ══ 2. EDITORIAL ABOUT & PHILOSOPHY SEQUENCE ══════════════════════ */}
      <section className="bg-alt py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <span className="label">Approach</span>
            <h2 className="type-section mt-3 text-heading">
              How I build systems.
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-body">
              From Manipal University Jaipur to software engineering at{' '}
              <strong className="font-medium text-heading">HKRM.Labs</strong>, I focus on
              explicit system contracts, measurable reliability, and security under uncertainty.
            </p>
            <Link to="/about" className="link-arrow mt-6 inline-flex">
              About & background <ArrowRight size={14} />
            </Link>
          </Reveal>

          {/* Editorial vertical sequence with coordinated stagger */}
          <StaggerGroup stagger={0.095} delay={0.06}>
            <ol className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {MINDSET_STEPS.map((item) => (
                <StaggerItem
                  key={item.step}
                  className="grid grid-cols-[44px_1fr] items-baseline gap-4 py-4 sm:grid-cols-[56px_140px_1fr]"
                >
                  <span className="font-mono text-xs text-accent">{item.step}</span>
                  <span className="font-display text-sm font-semibold tracking-tight text-heading">
                    {item.title}
                  </span>
                  <span className="col-span-2 text-sm leading-relaxed text-muted sm:col-span-1">
                    {item.detail}
                  </span>
                </StaggerItem>
              ))}
            </ol>
          </StaggerGroup>
        </div>
      </section>

      <div className="hairline-gradient" />

      {/* ══ 3. SELECTED WORK (DIGITAL RAKSHAK FEATURE + GOALFORGE) ════════ */}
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
              All project galleries & specs <ArrowRight size={14} />
            </Link>
          </Reveal>

          <div className="space-y-8">
            {/* Digital Rakshak — large clean flagship panel */}
            {featured && (
              <Reveal>
                <SpotlightCard className="p-5 sm:p-8">
                  <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
                    <BrowserFrame
                      url="rakshak-backend.vercel.app"
                      src={featured.previewImage}
                      alt="Digital Rakshak Live Threat Command Panel"
                      onExpand={() => setLightboxState({ items: featured.gallery, index: 0 })}
                    />

                    <StaggerGroup stagger={0.085} delay={0.05}>
                      <StaggerItem>
                        <span className="label">01 · Flagship Case Study</span>
                        <h3 className="type-project mt-2 text-heading">
                          {featured.title}
                        </h3>
                        <p className="mt-1.5 font-mono text-[11px] text-muted">
                          Team of {featured.contributors} ·{' '}
                          <span className="text-accent">Lead Backend &amp; AI (276 commits)</span>
                        </p>
                      </StaggerItem>

                      <StaggerItem>
                        <p className="mt-3 text-sm font-medium leading-relaxed text-heading">
                          {featured.problemStatement}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-body">
                          {featured.homeSummary}
                        </p>
                      </StaggerItem>

                      <StaggerItem>
                        <ul className="mt-5 space-y-2">
                          {featured.homeHighlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-body"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </StaggerItem>

                      <StaggerItem>
                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {featured.stack.slice(0, 6).map((tech) => (
                            <span key={tech} className="tag-mono">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </StaggerItem>

                      <StaggerItem>
                        <div className="mt-7 flex flex-wrap items-center gap-4">
                          <Link to={featured.caseStudy} className="btn-primary text-xs">
                            Read Case Study <ArrowRight size={14} />
                          </Link>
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
                            className="touch-target inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors duration-150 hover:text-heading"
                          >
                            <Github size={13} /> Repo
                          </a>
                        </div>
                      </StaggerItem>
                    </StaggerGroup>
                  </div>

                  <FraudLifecycleStrip />
                </SpotlightCard>
              </Reveal>
            )}

            {/* GoalForge AI — simpler compact panel motion */}
            {secondary && (
              <Reveal delay={0.08}>
                <SpotlightCard className="p-5 sm:p-7">
                  <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_0.9fr]">
                    <div>
                      <span className="label">02 · Solo AI Platform</span>
                      <h3 className="font-display mt-2 text-2xl font-semibold tracking-tight text-heading">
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
                      <div className="mt-6 flex flex-wrap items-center gap-4">
                        <Link to="/projects#goalforge-ai" className="btn-ghost !py-2 !px-3.5 text-xs">
                          View Gallery & Specs <ArrowRight size={13} />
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
                          className="touch-target inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors duration-150 hover:text-heading"
                        >
                          <Github size={13} /> Repo
                        </a>
                      </div>
                    </div>

                    <BrowserFrame
                      url="goal-forge-ai-lake.vercel.app"
                      src={secondary.previewImage}
                      alt="GoalForge AI Landing Overview"
                      onExpand={() => setLightboxState({ items: secondary.gallery, index: 0 })}
                    />
                  </div>
                </SpotlightCard>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      <div className="hairline-gradient" />

      {/* ══ 4. INTERACTIVE ENGINEERING INTERESTS MAP ══════════════════════ */}
      <section className="bg-alt py-20 sm:py-24">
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

      {/* ══ 5. TWO-LEVEL TECHNICAL CAPABILITIES ═══════════════════════════ */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <Reveal className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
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
            stagger={0.095}
            delay={0.04}
            className="grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2"
          >
            {CAPABILITY_LEVELS.map((cap) => (
              <StaggerItem key={cap.id}>
                <div className="border-t border-[var(--color-border)] pt-5">
                  <h3 className="font-display text-xl font-semibold text-heading">{cap.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">{cap.description}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cap.tools.map((tool) => (
                      <span key={tool} className="tag-mono">
                        {tool}
                      </span>
                    ))}
                  </div>

                  <Link to={cap.evidenceTo} className="link-arrow mt-4 inline-flex text-xs">
                    {cap.evidenceLabel} <ArrowRight size={12} />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <div className="hairline-gradient" />

      {/* ══ 6. EXPERIENCE & CURRENTLY EXPLORING ═══════════════════════════ */}
      <section className="bg-alt py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-6 lg:grid-cols-2 lg:gap-16">
          {/* Experience with subtle animated vertical rail + sequential entry */}
          <Reveal>
            <span className="label">Experience</span>
            <h2 className="font-display mt-2 text-2xl font-semibold text-heading">
              Work & Education
            </h2>

            <div className="relative mt-6 pl-5">
              <motion.span
                aria-hidden="true"
                initial={reduced ? { scaleY: 1 } : { scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={VIEWPORT_DEFAULT}
                transition={{ duration: reduced ? 0 : 0.6, ease: EASE_EDITORIAL }}
                className="pointer-events-none absolute bottom-2 left-0 top-2 w-px origin-top bg-[var(--color-border-strong)]"
              />

              <StaggerGroup stagger={0.1} delay={0.06} className="space-y-5">
                <StaggerItem className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[23px] top-6 h-2 w-2 rounded-full border border-[var(--color-emerald)] bg-[var(--color-background-alt)]"
                  />
                  <SpotlightCard className="p-6">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg font-semibold text-heading">
                          {PERSON.internship.role}
                        </h3>
                        <p className="text-sm font-medium text-accent">{PERSON.internship.company}</p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--color-emerald)]">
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
                    className="absolute -left-[23px] top-6 h-2 w-2 rounded-full border border-[var(--color-accent)] bg-[var(--color-background-alt)]"
                  />
                  <SpotlightCard className="p-5">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="font-display font-semibold text-heading">{PERSON.degree}</p>
                        <p className="text-sm text-muted">{PERSON.university}</p>
                      </div>
                      <span className="font-mono text-xs text-muted">{PERSON.educationPeriod}</span>
                    </div>
                  </SpotlightCard>
                </StaggerItem>
              </StaggerGroup>
            </div>

            <Link to="/experience" className="link-arrow mt-6 inline-flex text-xs">
              Full timeline & certifications <ArrowRight size={13} />
            </Link>
          </Reveal>

          {/* Currently Exploring — 3 concise themes */}
          <Reveal delay={0.08}>
            <span className="label">Currently Exploring</span>
            <h2 className="font-display mt-2 text-2xl font-semibold text-heading">
              Evolving focus areas
            </h2>

            <StaggerGroup stagger={0.095} delay={0.08}>
              <div className="mt-6 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
                {EXPLORING_THEMES.map((theme) => (
                  <StaggerItem key={theme.title} className="py-5">
                    <h3 className="font-display text-base font-semibold text-heading">
                      {theme.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{theme.detail}</p>
                  </StaggerItem>
                ))}
              </div>
            </StaggerGroup>
          </Reveal>
        </div>
      </section>

      <div className="hairline-gradient" />

      {/* ══ 7. CONTACT INVITATION ═════════════════════════════════════════ */}
      <section className="py-24">
        <div className="mx-auto max-w-[1200px] px-6 text-center">
          <Reveal>
            <span className="label">Contact</span>
            <h2 className="type-page mt-4 text-heading">
              Let&apos;s build something
              <br />
              worth engineering.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mx-auto mt-5 max-w-md text-body">
              Open to software engineering internships, AI systems work, and technical collaborations.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <a href={`mailto:${SOCIAL.email}`} className="btn-primary !px-5 text-sm">
                <Mail size={15} className="shrink-0" /> <span>{SOCIAL.email}</span>
              </a>
              <Link to="/contact" className="btn-ghost">
                Send a message <ArrowRight size={15} className="shrink-0" />
              </Link>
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
