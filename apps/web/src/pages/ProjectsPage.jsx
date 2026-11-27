import { ExternalLink, Github, ArrowRight, Users } from 'lucide-react';
import { PROJECTS } from '../data/projects.js';

/* ─── Highlight list ─── */
function HighlightList({ items, label }) {
  return (
    <div>
      <span className="label">{label}</span>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-sm text-[#94A3B8] leading-relaxed">
            <span className="mt-1.5 w-1 h-1 rounded-full bg-[#3B82F6] shrink-0" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ─── Featured project (Digital Rakshak) ─── */
function FeaturedProject({ project }) {
  return (
    <article className="border border-[#263244] overflow-hidden">
      {/* Header band */}
      <div className="bg-[#0D1420] border-b border-[#263244] px-8 py-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <span className="label">01 — Featured project</span>
            <h2 className="font-display mt-2 text-3xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
              {project.title}
            </h2>
            <p className="mt-2 text-[#94A3B8] text-sm max-w-xl">{project.tagline}</p>
          </div>
          <div className="flex gap-3 shrink-0">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost text-xs"
              aria-label="GitHub repository"
            >
              <Github size={14} /> GitHub
            </a>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-xs"
                aria-label="Live site"
              >
                <ExternalLink size={14} /> Live
              </a>
            )}
          </div>
        </div>

        {/* Contributor note */}
        {project.contributors > 1 && (
          <div className="mt-4 flex items-center gap-2 text-xs text-[#94A3B8]">
            <Users size={12} />
            <span>Team project — {project.contributors} contributors</span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="px-8 py-8 grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-10">
        {/* Left */}
        <div className="space-y-8">
          <p className="text-[#94A3B8] leading-relaxed">{project.description}</p>

          <HighlightList label="Engineering highlights" items={project.highlights} />

          {project.caveats && (
            <div className="border border-[#263244] p-4">
              <span className="label text-[#94A3B8]">Honest caveats</span>
              <ul className="mt-2 space-y-1">
                {project.caveats.map((c) => (
                  <li key={c} className="font-mono text-[11px] text-[#94A3B8]">
                    — {c}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Right — stack */}
        <div>
          <span className="label">Stack</span>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <span
                key={s}
                className="font-mono text-[10px] px-2.5 py-1 border border-[#263244] text-[#94A3B8]"
              >
                {s}
              </span>
            ))}
          </div>

          {/* Case study link placeholder */}
          <div className="mt-8 border-t border-[#263244] pt-6">
            <span className="label">Case Study</span>
            <p className="mt-2 text-xs text-[#94A3B8]">
              Detailed engineering walkthrough — architecture diagrams, fraud lifecycle flow, and
              cryptographic design — coming soon.
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ─── Secondary project card ─── */
function SecondaryProject({ project }) {
  return (
    <article className="card p-6 hover:border-[#3B82F6] transition-colors duration-200 group">
      <span className="label">02 — Project</span>
      <h3 className="font-display mt-3 text-xl font-semibold text-[#F8FAFC] group-hover:text-[#60A5FA] transition-colors duration-150">
        {project.title}
      </h3>
      <p className="mt-2 text-sm text-[#94A3B8] leading-relaxed">{project.description}</p>

      {project.contributors === 1 && (
        <p className="mt-3 font-mono text-[10px] text-[#3B82F6]">Solo project</p>
      )}

      <div className="mt-5">
        <HighlightList label="Highlights" items={project.highlights} />
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((s) => (
          <span key={s} className="font-mono text-[10px] px-2 py-0.5 border border-[#263244] text-[#94A3B8]">
            {s}
          </span>
        ))}
      </div>

      <div className="mt-6 flex gap-4">
        <a href={project.github} target="_blank" rel="noopener noreferrer" className="link-arrow">
          <Github size={12} /> GitHub <ArrowRight size={12} />
        </a>
        {project.live && (
          <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors">
            Live ↗
          </a>
        )}
      </div>
    </article>
  );
}

export function ProjectsPage() {
  const featured  = PROJECTS.find((p) => p.featured);
  const secondary = PROJECTS.filter((p) => !p.featured);

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-20">
      {/* Page header */}
      <div className="mb-14 border-b border-[#263244] pb-10">
        <span className="label">Projects</span>
        <h1 className="font-display mt-3 text-5xl font-bold tracking-tight text-[#F8FAFC]">
          Things I've built
        </h1>
        <p className="mt-3 text-[#94A3B8] max-w-xl">
          Production systems, research prototypes and tools — built with verified technology and
          honest engineering trade-offs.
        </p>
      </div>

      {/* Featured */}
      {featured && <FeaturedProject project={featured} />}

      {/* Secondary */}
      {secondary.length > 0 && (
        <div className="mt-10">
          <h2 className="font-display text-xl font-semibold text-[#F8FAFC] mb-6">More projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {secondary.map((p) => (
              <SecondaryProject key={p.id} project={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
