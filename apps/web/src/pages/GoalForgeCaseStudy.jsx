import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  CheckCircle2,
  Cpu,
  ExternalLink,
  GitBranch,
  Github,
  Layers,
  Lock,
  ShieldCheck,
  Star,
  User,
} from 'lucide-react';
import { EASE_EDITORIAL } from '../animations/presets.js';
import { GOALFORGE_GALLERY, PROJECTS } from '../data/projects.js';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { Reveal } from '../components/Reveal.jsx';
import { SpotlightCard } from '../components/SpotlightCard.jsx';
import { BrowserFrame } from '../components/BrowserFrame.jsx';
import { Lightbox } from '../components/Lightbox.jsx';
import { SectionMinimap } from '../components/SectionMinimap.jsx';
import { CaseStudyFooterNav } from '../components/CaseStudyFooterNav.jsx';

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'highlights', label: 'Key Engineering' },
  { id: 'stack', label: 'Tech Stack' },
];

const ARCHITECTURE_PILLARS = [
  {
    icon: Cpu,
    title: 'Dual-Engine Hybrid AI Coach',
    detail:
      'Combines Google Gemini 2.5 cloud inference with browser-to-local Ollama (12s client cooldown, BYOK) via a text/plain CORS strategy and a deterministic heuristic fallback when offline.',
  },
  {
    icon: Lock,
    title: 'Audited Admin Impersonation',
    detail:
      'Super Admin impersonation blocks mutating writes through require_non_impersonated_user (HTTP 403) while recording HMAC-chained AuditLog entries for accountability.',
  },
  {
    icon: ShieldCheck,
    title: 'Deterministic Risk Gradients',
    detail:
      'Mathematical completion-probability and workload-pressure gradients in prediction_engine.py — transparent, reproducible formulas with zero opaque ML accuracy claims.',
  },
  {
    icon: Layers,
    title: 'Cascading OKR Hierarchy',
    detail:
      'End-to-end progress synchronization across Target → Manager Task → Employee Goal → Milestone inside strictly role-isolated routes.',
  },
];

export function GoalForgeCaseStudy() {
  usePageMeta({
    title: 'GoalForge AI — Project Details',
    description:
      'Dedicated overview, architecture, interactive gallery, and verified engineering specs for GoalForge AI by Harshit Sharma.',
    path: '/projects/goalforge-ai',
  });

  const project = PROJECTS.find((p) => p.id === 'goalforge-ai');
  const [activeTab, setActiveTab] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  if (!project) return null;
  const currentShot = GOALFORGE_GALLERY[activeTab] || GOALFORGE_GALLERY[0];

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-16 sm:py-20">
      <SectionMinimap sections={SECTIONS} />

      <Link
        to="/projects"
        className="mb-8 inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-accent"
      >
        <ArrowLeft size={14} /> Back to All Projects
      </Link>

      {/* Header */}
      <Reveal id="overview" className="scroll-mt-24 border-b border-[var(--color-border)] pb-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="label">Project Specs &amp; Gallery</span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-0.5 font-mono text-[10px] text-body shadow-sm">
            <User size={11} className="text-accent" /> {project.teamSize}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-0.5 font-mono text-[10px] font-medium text-[var(--color-emerald)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-emerald)]" />
            {project.status}
          </span>
        </div>

        <h1 className="type-page mt-4 text-heading">{project.title}</h1>
        <p className="mt-2 font-display text-lg font-medium text-accent">{project.tagline}</p>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-body sm:text-lg">
          {project.description}
        </p>

        {/* Verified metadata bar */}
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-muted">
          <span className="inline-flex items-center gap-1.5">
            <GitBranch size={13} className="text-accent" /> {project.repoMeta.language}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Star size={13} className="text-accent" /> {project.repoMeta.stars} star
          </span>
          <span>Updated {project.repoMeta.lastUpdated}</span>
          <span className="text-heading">{project.contribution}</span>
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-xs"
          >
            <ExternalLink size={14} /> Live Demo
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost text-xs"
          >
            <Github size={14} /> GitHub Repository
          </a>
        </div>
      </Reveal>

      {/* Interactive Gallery */}
      <Reveal id="gallery" className="mt-14 scroll-mt-24">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="label">01 · Interactive Gallery</span>
            <h2 className="type-section mt-2 text-heading">Application Views &amp; Architecture</h2>
          </div>
          <span className="font-mono text-[11px] text-muted">
            Click image to inspect full-screen ({activeTab + 1}/{GOALFORGE_GALLERY.length})
          </span>
        </div>

        <SpotlightCard className="p-5 sm:p-8">
          <div
            className="mb-5 flex flex-wrap gap-2"
            role="tablist"
            aria-label="GoalForge AI screenshot views"
          >
            {GOALFORGE_GALLERY.map((item, idx) => {
              const active = idx === activeTab;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(idx)}
                  className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] transition-colors ${
                    active
                      ? 'border-[var(--color-accent)] bg-[var(--color-accent-tint)] font-medium text-accent'
                      : 'border-[var(--color-border)] bg-[var(--color-surface-subtle)] text-muted hover:border-[var(--color-border-strong)] hover:text-heading'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <motion.div
            key={currentShot.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
          >
            <div className="rounded-2xl border border-[var(--color-border)] bg-gradient-to-br from-[#EEF2FF] via-[#F7F6F2] to-[#FEF3C7]/40 p-3 sm:p-4">
              <BrowserFrame
                url={currentShot.url}
                src={currentShot.src}
                alt={currentShot.title}
                onExpand={() => setLightboxIndex(activeTab)}
              />
            </div>

            <div className="mt-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-base font-bold text-heading">
                  {currentShot.title}
                </h3>
                <p className="mt-0.5 text-sm text-muted">{currentShot.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(activeTab)}
                className="shrink-0 self-start rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3.5 py-1.5 font-mono text-[10px] font-medium text-heading transition-colors hover:border-[var(--color-accent)] hover:text-accent sm:self-center"
              >
                Inspect Full-Screen ↗
              </button>
            </div>
          </motion.div>
        </SpotlightCard>
      </Reveal>

      {/* Architecture Pillars */}
      <Reveal id="architecture" className="mt-16 scroll-mt-24">
        <span className="label">02 · System Design</span>
        <h2 className="type-section mt-2 mb-6 text-heading">Core Architecture Pillars</h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {ARCHITECTURE_PILLARS.map(({ icon: Icon, title, detail }) => (
            <SpotlightCard key={title} hoverLift className="p-6">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-accent-tint)] text-accent">
                <Icon size={18} />
              </span>
              <h3 className="font-display mt-4 text-lg font-bold text-heading">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-body">{detail}</p>
            </SpotlightCard>
          ))}
        </div>
      </Reveal>

      {/* Verified Engineering Details */}
      <Reveal id="highlights" className="mt-16 scroll-mt-24">
        <span className="label">03 · Verified Specs</span>
        <h2 className="type-section mt-2 mb-6 text-heading">Engineering Highlights</h2>

        <SpotlightCard className="p-6 sm:p-8">
          <ul className="space-y-4">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-body">
                <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </SpotlightCard>
      </Reveal>

      {/* Technology Stack */}
      <Reveal id="stack" className="mt-16 scroll-mt-24">
        <span className="label">04 · Technology Stack</span>
        <h2 className="type-section mt-2 mb-6 text-heading">Tools &amp; Runtime</h2>

        <SpotlightCard className="p-6 sm:p-8">
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span key={tech} className="tag-mono !px-3.5 !py-1.5 !text-xs">
                {tech}
              </span>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border)] pt-5">
            <Link to="/projects/digital-rakshak" className="link-arrow text-xs">
              Explore Digital Rakshak Case Study →
            </Link>
            <Link
              to="/projects"
              className="font-mono text-xs text-muted transition-colors hover:text-heading"
            >
              View All Projects
            </Link>
          </div>
        </SpotlightCard>
      </Reveal>

      <CaseStudyFooterNav currentId="goalforge-ai" />

      <Lightbox
        items={GOALFORGE_GALLERY}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}
