import { PERSON, SOCIAL } from '../data/projects.js';
import { ExternalLink } from 'lucide-react';

/* Timeline entry */
function TimelineEntry({ role, org, period, bullets = [] }) {
  return (
    <div className="relative pl-6 border-l border-[#263244]">
      {/* Dot */}
      <span className="absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full border-2 border-[#3B82F6] bg-[#090D14]" />

      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
        <div>
          <p className="font-display font-semibold text-[#F8FAFC]">{role}</p>
          <p className="text-[#94A3B8] text-sm mt-0.5">{org}</p>
        </div>
        <span className="font-mono text-xs text-[#3B82F6] shrink-0 mt-0.5">{period}</span>
      </div>

      {bullets.length > 0 && (
        <ul className="mt-3 space-y-1.5">
          {bullets.map((b) => (
            <li key={b} className="text-sm text-[#94A3B8] flex items-start gap-2">
              <span className="mt-1.5 w-1 h-1 rounded-full bg-[#263244] shrink-0" />
              {b}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function ExperiencePage() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-20">
      {/* Page header */}
      <div className="mb-14 border-b border-[#263244] pb-10">
        <span className="label">Experience</span>
        <h1 className="font-display mt-3 text-5xl font-bold tracking-tight text-[#F8FAFC]">
          Background
        </h1>
        <p className="mt-3 text-[#94A3B8] max-w-xl">
          Education, work and verified achievements. No invented dates or fabricated awards.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-16 items-start">
        {/* Timeline */}
        <div>
          <h2 className="font-display text-xl font-semibold text-[#F8FAFC] mb-8">Timeline</h2>
          <div className="space-y-10">
            <TimelineEntry
              role={PERSON.internship.role}
              org={PERSON.internship.company}
              period={PERSON.internship.period}
              bullets={[
                'Full-stack software development on production systems',
              ]}
            />
            <TimelineEntry
              role={PERSON.degree}
              org={PERSON.university}
              period="In Progress"
              bullets={[
                'Major: Computer Science & Engineering',
              ]}
            />
          </div>

          {/* Hackathons placeholder */}
          <div className="mt-16">
            <h2 className="font-display text-xl font-semibold text-[#F8FAFC] mb-6">
              Hackathons & Achievements
            </h2>
            <div className="card p-6">
              <p className="font-mono text-xs text-[#94A3B8]">
                — Hackathon results and certifications will be listed here once verified.
              </p>
              <p className="mt-3 text-sm text-[#94A3B8]">
                Have a verified achievement to add?{' '}
                <a href={`mailto:${SOCIAL.email}`} className="text-[#3B82F6] hover:text-[#60A5FA] transition-colors">
                  Send the details
                </a>
                .
              </p>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6 lg:sticky lg:top-24">
          <div className="card p-6">
            <span className="label">Resume</span>
            <p className="mt-3 text-sm text-[#94A3B8]">
              A full resume PDF will be available for download once finalised.
            </p>
            <a
              href="/resume"
              className="mt-4 inline-flex items-center gap-2 text-xs text-[#3B82F6] hover:text-[#60A5FA] transition-colors font-mono"
            >
              Resume page <ExternalLink size={12} />
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
