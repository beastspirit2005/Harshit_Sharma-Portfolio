import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ChevronDown,
  ExternalLink,
  Github,
  Layers,
  ShieldAlert,
  Users,
} from 'lucide-react';
import { EASE_EDITORIAL } from '../animations/presets.js';
import { DIGITAL_RAKSHAK_GALLERY, GOALFORGE_GALLERY, PROJECTS } from '../data/projects.js';
import { Reveal } from '../components/Reveal.jsx';
import { SpotlightCard } from '../components/SpotlightCard.jsx';
import { BrowserFrame } from '../components/BrowserFrame.jsx';
import { Lightbox } from '../components/Lightbox.jsx';

function TabbedGallery({ gallery, activeIdx, onSelect, onExpand }) {
  const current = gallery[activeIdx] || gallery[0];

  return (
    <div className="space-y-3">
      {/* Selector tabs */}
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
              className={`relative rounded-sm border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                active
                  ? 'border-accent bg-[var(--color-accent-soft)] text-heading'
                  : 'border-[var(--color-border)] bg-[var(--color-bg-deep)] text-muted hover:text-heading'
              }`}
            >
              {item.id}
            </button>
          );
        })}
      </div>

      {/* Animated BrowserFrame swap */}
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
          badge="Click to expand"
          onExpand={() => onExpand(gallery, activeIdx)}
        />
      </motion.div>

      <p className="font-mono text-[11px] text-muted">{current.caption}</p>
    </div>
  );
}

export function ProjectsPage() {
  const featured = PROJECTS.find((p) => p.featured);
  const secondary = PROJECTS.find((p) => !p.featured);

  const [drTab, setDrTab] = useState(0);
  const [gfTab, setGfTab] = useState(0);
  const [caveatsOpen, setCaveatsOpen] = useState(false);
  const [lightboxState, setLightboxState] = useState({ items: [], index: null });

  const openLightbox = (items, index) => setLightboxState({ items, index });

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-20">
      {/* Page header */}
      <Reveal className="mb-14 border-b border-[var(--color-border)] pb-10">
        <span className="label">Projects</span>
        <h1 className="font-display mt-3 text-5xl font-bold tracking-tight text-heading">
          Systems I&apos;ve built
        </h1>
        <p className="mt-4 max-w-2xl text-body">
          End-to-end engineering work combining AI orchestration, transaction security, and
          production reliability—documented with explicit architecture details and honest
          runtime caveats.
        </p>
      </Reveal>

      {/* ══ 01: FEATURED — DIGITAL RAKSHAK ═════════════════════════════════ */}
      {featured && (
        <Reveal>
          <SpotlightCard id={featured.id} className="overflow-hidden p-6 sm:p-8 lg:p-10">
            {/* Top meta header */}
            <div className="flex flex-col justify-between gap-6 border-b border-[var(--color-border)] pb-6 lg:flex-row lg:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="label">01 — Primary Case Study</span>
                  <span className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-deep)] px-2.5 py-0.5 font-mono text-[10px] text-body">
                    <Users size={11} className="text-accent" />
                    {featured.contributors} Contributors
                  </span>
                </div>
                <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-heading sm:text-4xl">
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

            {/* Asymmetric grid: Tabbed Showcase + Technical Specs */}
            <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
              <TabbedGallery
                gallery={DIGITAL_RAKSHAK_GALLERY}
                activeIdx={drTab}
                onSelect={setDrTab}
                onExpand={openLightbox}
              />

              <div className="space-y-6">
                <p className="text-sm leading-relaxed text-body">{featured.description}</p>

                <div>
                  <span className="label">Verified Architecture & Benchmarks</span>
                  <ul className="mt-3 space-y-2.5">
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
                  <span className="label">Technology Stack</span>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {featured.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-deep)] px-2.5 py-1 font-mono text-[10px] text-body"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Collapsible honest caveats */}
                <div className="rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-deep)]">
                  <button
                    type="button"
                    onClick={() => setCaveatsOpen((v) => !v)}
                    aria-expanded={caveatsOpen}
                    className="flex w-full items-center justify-between px-4 py-3 text-left"
                  >
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-muted">
                      <ShieldAlert size={13} className="text-[#F59E0B]" />
                      Scope & Runtime Caveats ({featured.caveats.length})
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
                              className="font-mono text-[11px] leading-relaxed text-muted"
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

      {/* ══ 02: SECONDARY — GOALFORGE AI ═══════════════════════════════════ */}
      {secondary && (
        <Reveal delay={0.1} className="mt-12">
          <SpotlightCard id={secondary.id} className="overflow-hidden p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col justify-between gap-6 border-b border-[var(--color-border)] pb-6 lg:flex-row lg:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="label">02 — Solo Full-Stack AI Platform</span>
                  <span className="rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-deep)] px-2.5 py-0.5 font-mono text-[10px] text-accent">
                    Built Solo
                  </span>
                </div>
                <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-heading sm:text-3xl">
                  {secondary.title}
                </h2>
                <p className="mt-1.5 text-sm font-medium text-accent">{secondary.tagline}</p>
              </div>

              <div className="flex flex-wrap gap-3 shrink-0">
                <a
                  href={secondary.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-xs"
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

            <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.85fr_1.15fr]">
              <div className="order-2 space-y-6 lg:order-1">
                <p className="text-sm leading-relaxed text-body">{secondary.description}</p>

                <div>
                  <span className="label">Verified Engineering Details</span>
                  <ul className="mt-3 space-y-2.5">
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
                      <span
                        key={tech}
                        className="rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-deep)] px-2.5 py-1 font-mono text-[10px] text-body"
                      >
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
