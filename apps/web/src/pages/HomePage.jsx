import { Link } from 'react-router-dom';
import { ArrowRight, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PERSON, SOCIAL, PROJECTS } from '../data/projects.js';

/* ─── Geometric hero visual (pure CSS/SVG, no AI art) ─── */
function HeroVisual() {
  return (
    <div className="relative flex items-center justify-center w-full h-full min-h-[320px]" aria-hidden="true">
      <svg
        viewBox="0 0 400 400"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-[400px] opacity-90"
      >
        {/* Outer ring */}
        <circle cx="200" cy="200" r="160" fill="none" stroke="#263244" strokeWidth="1" />
        {/* Middle ring */}
        <circle cx="200" cy="200" r="110" fill="none" stroke="#1e2d3d" strokeWidth="1" strokeDasharray="4 6" />
        {/* Inner ring */}
        <circle cx="200" cy="200" r="60" fill="none" stroke="#3B82F6" strokeWidth="1" opacity="0.6" />

        {/* Grid lines */}
        <line x1="40"  y1="200" x2="360" y2="200" stroke="#263244" strokeWidth="0.5" />
        <line x1="200" y1="40"  x2="200" y2="360" stroke="#263244" strokeWidth="0.5" />
        <line x1="87"  y1="87"  x2="313" y2="313" stroke="#1e2d3d" strokeWidth="0.5" />
        <line x1="313" y1="87"  x2="87"  y2="313" stroke="#1e2d3d" strokeWidth="0.5" />

        {/* Corner accent squares */}
        <rect x="36"  y="36"  width="8" height="8" fill="#3B82F6" opacity="0.7" />
        <rect x="356" y="36"  width="8" height="8" fill="#3B82F6" opacity="0.7" />
        <rect x="36"  y="356" width="8" height="8" fill="#3B82F6" opacity="0.3" />
        <rect x="356" y="356" width="8" height="8" fill="#3B82F6" opacity="0.3" />

        {/* Cardinal nodes */}
        <circle cx="200" cy="40"  r="3" fill="#3B82F6" />
        <circle cx="360" cy="200" r="3" fill="#3B82F6" opacity="0.5" />
        <circle cx="200" cy="360" r="3" fill="#3B82F6" opacity="0.3" />
        <circle cx="40"  cy="200" r="3" fill="#3B82F6" opacity="0.5" />

        {/* Connecting polygon */}
        <polygon
          points="200,40 360,200 200,360 40,200"
          fill="none"
          stroke="#3B82F6"
          strokeWidth="0.75"
          opacity="0.25"
        />

        {/* Inner diamond */}
        <polygon
          points="200,140 260,200 200,260 140,200"
          fill="rgba(59,130,246,0.04)"
          stroke="#3B82F6"
          strokeWidth="1"
          opacity="0.6"
        />

        {/* Centre dot */}
        <circle cx="200" cy="200" r="4" fill="#3B82F6" />
        <circle cx="200" cy="200" r="8" fill="none" stroke="#3B82F6" strokeWidth="0.75" opacity="0.4" />

        {/* Tick marks on outer ring */}
        {Array.from({ length: 32 }).map((_, i) => {
          const angle = (i / 32) * 2 * Math.PI;
          const r1 = 158, r2 = i % 4 === 0 ? 148 : 153;
          const x1 = 200 + r1 * Math.cos(angle);
          const y1 = 200 + r1 * Math.sin(angle);
          const x2 = 200 + r2 * Math.cos(angle);
          const y2 = 200 + r2 * Math.sin(angle);
          return (
            <line
              key={i}
              x1={x1} y1={y1} x2={x2} y2={y2}
              stroke={i % 4 === 0 ? '#3B82F6' : '#263244'}
              strokeWidth={i % 4 === 0 ? 1 : 0.5}
              opacity={i % 4 === 0 ? 0.8 : 0.4}
            />
          );
        })}
      </svg>

      {/* Floating technical labels */}
      <div className="absolute top-4 right-6 font-mono text-[9px] text-[#3B82F6] opacity-50 tracking-widest uppercase">
        v2.0.0
      </div>
      <div className="absolute bottom-4 left-6 font-mono text-[9px] text-[#94A3B8] opacity-40 tracking-wider">
        AI · SECURITY · SYSTEMS
      </div>
    </div>
  );
}

/* ─── Social row ─── */
function SocialRow() {
  return (
    <div className="flex items-center gap-5">
      <a
        href={SOCIAL.github}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#94A3B8] hover:text-[#F8FAFC] transition-colors duration-150"
        aria-label="GitHub"
      >
        <Github size={18} />
      </a>
      <a
        href={SOCIAL.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#94A3B8] hover:text-[#F8FAFC] transition-colors duration-150"
        aria-label="LinkedIn"
      >
        <Linkedin size={18} />
      </a>
      <a
        href={`mailto:${SOCIAL.email}`}
        className="text-[#94A3B8] hover:text-[#F8FAFC] transition-colors duration-150"
        aria-label="Email"
      >
        <Mail size={18} />
      </a>
      <span className="flex items-center gap-1.5 text-[#94A3B8] text-xs font-mono">
        <MapPin size={12} className="text-[#3B82F6]" />
        India
      </span>
    </div>
  );
}

/* ─── Selected work card ─── */
function ProjectCard({ project }) {
  return (
    <article className="card p-6 hover:border-[#3B82F6] transition-colors duration-200 group">
      <span className="label">{project.featured ? '01 — Featured' : '02 — Project'}</span>
      <h3 className="font-display mt-3 text-xl font-semibold text-[#F8FAFC] group-hover:text-[#60A5FA] transition-colors duration-150">
        {project.title}
      </h3>
      <p className="mt-2 text-sm text-[#94A3B8] leading-relaxed line-clamp-2">
        {project.tagline}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.stack.slice(0, 4).map((s) => (
          <span key={s} className="font-mono text-[10px] px-2 py-0.5 border border-[#263244] text-[#94A3B8]">
            {s}
          </span>
        ))}
        {project.stack.length > 4 && (
          <span className="font-mono text-[10px] px-2 py-0.5 border border-[#263244] text-[#3B82F6]">
            +{project.stack.length - 4}
          </span>
        )}
      </div>
      <div className="mt-5 flex items-center gap-4 text-sm">
        <a href={project.github} target="_blank" rel="noopener noreferrer" className="link-arrow">
          GitHub <ArrowRight size={12} />
        </a>
        {project.live && (
          <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-[#94A3B8] hover:text-[#F8FAFC] transition-colors text-sm">
            Live ↗
          </a>
        )}
      </div>
    </article>
  );
}

/* ─── Skill chip list ─── */
const QUICK_SKILLS = ['Python', 'TypeScript', 'FastAPI', 'React', 'Next.js', 'PyTorch', 'PostgreSQL', 'Docker'];

/* ─── Homepage ─── */
export function HomePage() {
  return (
    <>
      {/* ══ HERO ══════════════════════════════════════════════ */}
      <section className="relative min-h-[calc(100vh-64px)] flex items-center border-b border-[#263244]">
        <div className="mx-auto w-full max-w-[1200px] px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — text */}
          <div>
            <p className="label mb-5">SOFTWARE ENGINEER · AI · SECURITY</p>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#F8FAFC] leading-[1.05]">
              Hi, I'm{' '}
              <span className="text-[#3B82F6]">Harshit.</span>
            </h1>

            <p className="mt-6 max-w-lg text-lg text-[#94A3B8] leading-relaxed">
              {PERSON.tagline}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/projects" className="btn-primary">
                Explore my work <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="btn-ghost">
                Get in touch
              </Link>
            </div>

            <div className="mt-10">
              <SocialRow />
            </div>
          </div>

          {/* Right — geometric visual */}
          <div className="hidden lg:block">
            <HeroVisual />
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-[#94A3B8] opacity-50">
          <div className="w-px h-10 bg-[#263244]" />
          <span className="font-mono text-[9px] tracking-widest uppercase">scroll</span>
        </div>
      </section>

      {/* ══ INTRO ════════════════════════════════════════════ */}
      <section className="border-b border-[#263244] py-20">
        <div className="mx-auto max-w-[1200px] px-6 grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-12 items-start">
          <div>
            <span className="label">About</span>
          </div>
          <div>
            <p className="text-[#F8FAFC] text-lg leading-relaxed max-w-2xl">
              I'm a Computer Science student at <span className="text-[#F8FAFC] font-medium">Manipal University Jaipur</span>,
              currently interning as a Software Development Engineer at{' '}
              <span className="text-[#F8FAFC] font-medium">HKRM.Labs</span>.
            </p>
            <p className="mt-5 text-[#94A3B8] leading-relaxed max-w-2xl">
              I build systems that sit at the intersection of AI, security and backend engineering.
              My approach: <span className="font-mono text-[#F8FAFC] text-sm">UNDERSTAND → BUILD → BREAK → IMPROVE</span>.
              Curious by default. Disciplined by choice.
            </p>
            <Link to="/about" className="link-arrow mt-6 inline-flex">
              Read more about me <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ══ SELECTED WORK ════════════════════════════════════ */}
      <section className="border-b border-[#263244] py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="label">Selected work</span>
              <h2 className="font-display mt-2 text-3xl font-semibold text-[#F8FAFC]">Projects I've shipped</h2>
            </div>
            <Link to="/projects" className="hidden sm:inline-flex link-arrow">
              View all <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROJECTS.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>

          <div className="mt-8 sm:hidden">
            <Link to="/projects" className="link-arrow">
              View all projects <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ══ TECHNICAL CAPABILITIES ═══════════════════════════ */}
      <section className="border-b border-[#263244] py-20">
        <div className="mx-auto max-w-[1200px] px-6 grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-12 items-start">
          <div>
            <span className="label">Capabilities</span>
            <h2 className="font-display mt-2 text-2xl font-semibold text-[#F8FAFC]">Tech I work with</h2>
          </div>
          <div>
            <div className="flex flex-wrap gap-2">
              {QUICK_SKILLS.map((s) => (
                <span key={s} className="font-mono text-xs px-3 py-1.5 border border-[#263244] text-[#94A3B8] hover:border-[#3B82F6] hover:text-[#F8FAFC] transition-colors duration-150 cursor-default">
                  {s}
                </span>
              ))}
            </div>
            <Link to="/about" className="link-arrow mt-6 inline-flex">
              Full skill breakdown <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ══ EXPERIENCE TEASER ════════════════════════════════ */}
      <section className="border-b border-[#263244] py-20">
        <div className="mx-auto max-w-[1200px] px-6 grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-12 items-start">
          <div>
            <span className="label">Experience</span>
          </div>
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
              <div>
                <p className="font-display font-semibold text-[#F8FAFC]">Software Development Engineer Intern</p>
                <p className="text-[#94A3B8] text-sm mt-0.5">HKRM.Labs</p>
              </div>
              <span className="font-mono text-xs text-[#3B82F6] shrink-0">Present</span>
            </div>
            <div className="rule" />
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
              <div>
                <p className="font-display font-semibold text-[#F8FAFC]">B.Tech Computer Science & Engineering</p>
                <p className="text-[#94A3B8] text-sm mt-0.5">Manipal University Jaipur</p>
              </div>
              <span className="font-mono text-xs text-[#94A3B8] shrink-0">In Progress</span>
            </div>
          </div>
        </div>
      </section>

      {/* ══ CURRENTLY EXPLORING ══════════════════════════════ */}
      <section className="border-b border-[#263244] py-20">
        <div className="mx-auto max-w-[1200px] px-6 grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-12 items-start">
          <div>
            <span className="label">Currently</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {['Building Digital Rakshak', 'Multi-agent systems', 'DistilBERT ONNX inference', 'Vercel Services (Beta)'].map((item) => (
              <span key={item} className="flex items-center gap-2 text-sm text-[#94A3B8]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] shrink-0" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CONTACT INVITATION ═══════════════════════════════ */}
      <section className="py-24">
        <div className="mx-auto max-w-[1200px] px-6 text-center">
          <span className="label">Contact</span>
          <h2 className="font-display mt-4 text-4xl sm:text-5xl font-bold text-[#F8FAFC] leading-tight">
            Let's build something<br />worth engineering.
          </h2>
          <p className="mt-5 text-[#94A3B8] max-w-md mx-auto">
            Open to collaboration, internships, and interesting projects.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-primary">
              Get in touch <ArrowRight size={16} />
            </Link>
            <a href={`mailto:${SOCIAL.email}`} className="btn-ghost">
              {SOCIAL.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
