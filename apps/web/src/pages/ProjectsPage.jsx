import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ChevronDown,
  ExternalLink,
  GitBranch,
  Github,
  Layers,
  ShieldAlert,
  Star,
  Users,
} from 'lucide-react';
import { EASE_EDITORIAL } from '../animations/presets.js';
import { DIGITAL_RAKSHAK_GALLERY, GOALFORGE_GALLERY, PROJECTS } from '../data/projects.js';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { Reveal } from '../components/Reveal.jsx';
import { SpotlightCard } from '../components/SpotlightCard.jsx';
import { BrowserFrame } from '../components/BrowserFrame.jsx';
import { Lightbox } from '../components/Lightbox.jsx';

const FILTERS = ['All', 'AI & Security', 'Full-Stack & Product'];

function TabbedGallery({ gallery, activeIdx, onSelect, onExpand }) {
  const current = gallery[activeIdx] || gallery[0];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Screenshot views">
        {gallery.map((item, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelect(idx)}
              className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                active
                  ? 'border-accent bg-[var(--color-accent-soft)] text-heading'
                  : 'border-[var(--color-border)] bg-[var(--color-bg-deep)] text-muted hover:text-heading'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <motion.div
        key={current.id}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18, ease: EASE_EDITORIAL }}
      >
        <BrowserFrame
          url={current.url}
          src={current.src}
          alt={current.title}
          badge="Full screen"
          onExpand={() => onExpand(gallery, activeIdx)}
        />
      </motion.div>

      <p className="font-body text-xs leading-relaxed text-muted">{current.caption}</p>
    </div>
  );
}

function ProjectMetadata({ project }) {
  return (
    <dl className="mt-4 grid grid-cols-1 gap-3 border-y border-[var(--color-border)] py-4 sm:grid-cols-3">
      <div>
        <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">Role &amp; Team</dt>
        <dd className="mt-1 text-xs font-medium text-heading">{project.teamSize}</dd>
      </div>
      <div>
        <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">Status</dt>
        <dd className="mt-1 font-mono text-xs text-accent">{project.status}</dd>
      </div>
      <div>
        <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">Repository</dt>
        <dd className="mt-1 flex items-center gap-3 font-mono text-xs text-body">
          <span className="inline-flex items-center gap-1">
            <GitBranch size={11} className="text-accent" /> {project.repoMeta.language}
          </span>
          <span className="inline-flex items-center gap-1 text-muted">
            <Star size={11} /> {project.repoMeta.stars}
          </span>
        </dd>
      </div>
    </dl>
  );
}

export function ProjectsPage() {
  usePageMeta({
    title: 'Projects',
    description:
      'Projects built by Harshit Sharma — Digital Rakshak (flagship fraud & cyber threat intelligence platform) and GoalForge AI (hybrid AI OKR platform).',
    path: '/projects',
  });

  const [filter, setFilter] = useState('All');
  const [drTab, setDrTab] = useState(0);
  const [gfTab, setGfTab] = useState(0);
  const [caveatsOpen, setCaveatsOpen] = useState(false);
  const [lightboxState, setLightboxState] = useState({ items: [], index: null });

  const openLightbox = (items, index) => setLightboxState({ items, index });

  const visibleProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const featured = visibleProjects.find((p) => p.featured);
  const secondary = visibleProjects.find((p) => !p.featured);

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-20">
      {/* Page header & filter bar */}
      <Reveal className="mb-12 flex flex-col justify-between gap-6 border-b border-[var(--color-border)] pb-10 md:flex-row md:items-end">
        <div>
          <span className="label">Projects</span>
          <h1 className="type-page mt-3 text-heading">
            Systems I&apos;ve built
          </h1>
          <p className="mt-3 max-w-2xl text-body">
            Flagship team engineering work and solo full-stack systems—with explicit attribution,
            verified technology stacks, and honest deployment boundaries.
          </p>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
          {FILTERS.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`rounded-xl border px-3 py-1.5 font-mono text-[11px] transition-colors ${
                  active
                    ? 'border-accent bg-[var(--color-accent-soft)] text-heading'
                    : 'border-[var(--color-border)] bg-[var(--color-surface)] text-muted hover:text-heading'
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* ══ 01: DIGITAL RAKSHAK (FLAGSHIP) ═════════════════════════════════ */}
      {featured && (
        <Reveal>
          <SpotlightCard id={featured.id} className="overflow-hidden p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="label">01 — Flagship Platform (FinGuard Integrated)</span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
                    <Users size={12} className="text-accent" />
                    {featured.contributors} Contributors
                  </span>
                </div>
                <h2 className="type-project mt-2 text-heading">
                  {featured.title}
                </h2>
                <p className="mt-1.5 text-sm font-medium text-accent">{featured.tagline}</p>
              </div>

              <div className="flex flex-wrap gap-3 shrink-0">
                <Link to={featured.caseStudy} className="btn-primary text-xs">
                  <Layers size={14} /> Full Engineering Case Study <ArrowRight size={14} />
                </Link>
                <a
                  href={featured.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost text-xs"
                >
                  <ExternalLink size={14} /> Live
                </a>
                <a
                  href={featured.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost text-xs"
                >
                  <Github size={14} /> GitHub
                </a>
              </div>
            </div>

            <ProjectMetadata project={featured} />

            <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
              <TabbedGallery
                gallery={DIGITAL_RAKSHAK_GALLERY}
                activeIdx={drTab}
                onSelect={setDrTab}
                onExpand={openLightbox}
              />

              <div className="space-y-6">
                <div>
                  <span className="label">Overview &amp; Individual Ownership</span>
                  <p className="mt-2 text-sm leading-relaxed text-body">{featured.description}</p>
                  <p className="mt-2 font-mono text-[11px] text-accent">{featured.contribution}</p>
                </div>

                <div>
                  <span className="label">Engineering Highlights</span>
                  <ul className="mt-3 space-y-2">
                    {featured.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-body"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <span className="label">Verified Stack</span>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {featured.stack.map((tech) => (
                      <span key={tech} className="tag-mono">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Collapsible honest caveats */}
                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-deep)]">
                  <button
                    type="button"
                    onClick={() => setCaveatsOpen((v) => !v)}
                    aria-expanded={caveatsOpen}
                    className="flex w-full items-center justify-between px-4 py-3 text-left"
                  >
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-muted">
                      <ShieldAlert size={13} className="text-[#F59E0B]" />
                      Scope &amp; Implementation Caveats ({featured.caveats.length})
                    </span>
                    <ChevronDown
                      size={14}
                      className={`text-muted transition-transform duration-200 ${
                        caveatsOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {caveatsOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <ul className="space-y-2 border-t border-[var(--color-border)] px-4 py-3">
                          {featured.caveats.map((c) => (
                            <li
                              key={c}
                              className="font-body text-xs leading-relaxed text-muted"
                            >
                              — {c}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      )}

      {/* ══ 02: GOALFORGE AI (SECONDARY PANEL) ═════════════════════════════ */}
      {secondary && (
        <Reveal delay={0.08} className="mt-12">
          <SpotlightCard id={secondary.id} className="overflow-hidden p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <span className="label">02 — Solo Full-Stack AI Platform</span>
                <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-heading sm:text-3xl">
                  {secondary.title}
                </h2>
                <p className="mt-1.5 text-sm font-medium text-accent">{secondary.tagline}</p>
              </div>

              <div className="flex flex-wrap gap-3 shrink-0">
                <Link to="/projects/goalforge-ai" className="btn-primary text-xs">
                  View Dedicated Page <ArrowRight size={14} />
                </Link>
                <a
                  href={secondary.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost text-xs"
                >
                  <ExternalLink size={14} /> Live Demo
                </a>
                <a
                  href={secondary.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost text-xs"
                >
                  <Github size={14} /> GitHub
                </a>
              </div>
            </div>

            <ProjectMetadata project={secondary} />

            <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.85fr_1.15fr]">
              <div className="order-2 space-y-6 lg:order-1">
                <div>
                  <span className="label">Overview</span>
                  <p className="mt-2 text-sm leading-relaxed text-body">{secondary.description}</p>
                </div>

                <div>
                  <span className="label">Verified Engineering Details</span>
                  <ul className="mt-3 space-y-2">
                    {secondary.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-body"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <span className="label">Technology Stack</span>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {secondary.stack.map((tech) => (
                      <span key={tech} className="tag-mono">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="order-1 lg:order-2">
                <TabbedGallery
                  gallery={GOALFORGE_GALLERY}
                  activeIdx={gfTab}
                  onSelect={setGfTab}
                  onExpand={openLightbox}
                />
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      )}

      <Lightbox
        items={lightboxState.items}
        activeIndex={lightboxState.index}
        onClose={() => setLightboxState({ items: [], index: null })}
        onNavigate={(idx) => setLightboxState((prev) => ({ ...prev, index: idx }))}
      />
    </div>
  );
}
