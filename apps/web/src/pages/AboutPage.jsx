import { Link } from 'react-router-dom';
import { PERSON, SKILLS, SOCIAL } from '../data/projects.js';
import { ArrowRight } from 'lucide-react';

/* Skill category block */
function SkillCategory({ name, items }) {
  return (
    <div>
      <span className="label">{name}</span>
      <div className="mt-3 flex flex-wrap gap-2">
        {items.map((skill) => (
          <span
            key={skill}
            className="font-mono text-xs px-3 py-1.5 border border-[#263244] text-[#94A3B8] hover:border-[#3B82F6] hover:text-[#F8FAFC] transition-colors duration-150 cursor-default"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export function AboutPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-20">
      {/* Page header */}
      <div className="mb-16 border-b border-[#263244] pb-10">
        <span className="label">About</span>
        <h1 className="font-display mt-3 text-5xl font-bold tracking-tight text-[#F8FAFC]">
          Harshit Sharma
        </h1>
        <p className="mt-3 text-[#94A3B8] text-lg max-w-xl">
          AI Systems Builder · Computer Science Student
        </p>
      </div>

      {/* Two-column editorial layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-16 items-start">
        {/* Main content */}
        <div className="space-y-14">
          {/* Introduction */}
          <section>
            <h2 className="font-display text-2xl font-semibold text-[#F8FAFC] mb-5">Who I am</h2>
            <p className="text-[#94A3B8] leading-relaxed">
              I'm a Computer Science student at <strong className="text-[#F8FAFC]">Manipal University Jaipur</strong>,
              currently interning as a Software Development Engineer at{' '}
              <strong className="text-[#F8FAFC]">HKRM.Labs</strong>.
              I build systems at the intersection of AI, security and backend engineering — from
              fraud detection pipelines to multi-agent orchestrators.
            </p>
          </section>

          {/* What I enjoy building */}
          <section>
            <h2 className="font-display text-2xl font-semibold text-[#F8FAFC] mb-5">What I enjoy building</h2>
            <div className="space-y-3 text-[#94A3B8] leading-relaxed">
              <p>
                Systems that sit at the boundary between AI and production reliability. I'm
                particularly drawn to problems that require reasoning under uncertainty —
                fraud detection, threat intelligence, goal-tracking AI — and translating
                complex ML pipelines into robust, deployable backends.
              </p>
              <p>
                I write Python for the heavy lifting (FastAPI, PyTorch, ONNX) and TypeScript
                for product-grade full-stack work (Next.js, React). I care about the full
                path from a model checkpoint to a live, observable API.
              </p>
            </div>
          </section>

          {/* Technical interests */}
          <section>
            <h2 className="font-display text-2xl font-semibold text-[#F8FAFC] mb-5">Technical interests</h2>
            <ul className="space-y-2">
              {[
                'Multi-agent AI orchestration and RAG systems',
                'Backend reliability patterns (Transactional Outbox, Saga, CQRS)',
                'Adversarial ML and cybersecurity applications',
                'Graph databases for relationship-heavy domains (Neo4j)',
                'Edge inference and ONNX model optimisation',
                'Cryptographic integrity guarantees in data pipelines',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-[#94A3B8] text-sm">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#3B82F6] shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {/* Engineering philosophy */}
          <section>
            <h2 className="font-display text-2xl font-semibold text-[#F8FAFC] mb-5">Engineering philosophy</h2>
            <blockquote className="border-l-2 border-[#3B82F6] pl-6 py-1">
              <p className="font-mono text-sm text-[#F8FAFC] tracking-wide">
                UNDERSTAND → BUILD → BREAK → IMPROVE
              </p>
            </blockquote>
            <p className="mt-5 text-[#94A3B8] leading-relaxed">
              I don't treat code as sacred. Every system I write is meant to be stress-tested,
              broken and improved. I favour explicit contracts over magic, traceability over
              speed, and clear failure modes over silent corruption.
            </p>
            <p className="mt-3 text-[#94A3B8] leading-relaxed">
              Curious by default. Disciplined by choice.
            </p>
          </section>

          {/* Skills */}
          <section>
            <h2 className="font-display text-2xl font-semibold text-[#F8FAFC] mb-8">Technical skills</h2>
            <div className="space-y-8">
              {Object.entries(SKILLS).map(([category, items]) => (
                <SkillCategory key={category} name={category} items={items} />
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-8 lg:sticky lg:top-24">
          {/* Education */}
          <div className="card p-6">
            <span className="label">Education</span>
            <div className="mt-4">
              <p className="font-display font-semibold text-[#F8FAFC]">B.Tech CSE</p>
              <p className="text-[#94A3B8] text-sm mt-1">{PERSON.university}</p>
              <p className="font-mono text-xs text-[#94A3B8] mt-2">In Progress</p>
            </div>
          </div>

          {/* Current role */}
          <div className="card p-6">
            <span className="label">Currently</span>
            <div className="mt-4">
              <p className="font-display font-semibold text-[#F8FAFC]">{PERSON.internship.role}</p>
              <p className="text-[#94A3B8] text-sm mt-1">{PERSON.internship.company}</p>
              <span className="inline-block mt-2 font-mono text-[10px] px-2 py-0.5 border border-[#3B82F6] text-[#3B82F6]">
                {PERSON.internship.period}
              </span>
            </div>
          </div>

          {/* Focus */}
          <div className="card p-6">
            <span className="label">Building</span>
            <p className="mt-3 font-display font-semibold text-[#F8FAFC]">{PERSON.currentFocus}</p>
            <Link to="/projects" className="link-arrow mt-3 inline-flex text-xs">
              View project <ArrowRight size={12} />
            </Link>
          </div>

          {/* Contact */}
          <div className="card p-6">
            <span className="label">Contact</span>
            <div className="mt-4 space-y-3">
              <a href={`mailto:${SOCIAL.email}`} className="block text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors break-all">
                {SOCIAL.email}
              </a>
              <a href={SOCIAL.github} target="_blank" rel="noopener noreferrer" className="block text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors">
                github.com/beastspirit2005
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
