import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'motion/react';
import { ArrowRight, Award, Briefcase, GraduationCap } from 'lucide-react';
import { PERSON, SOCIAL } from '../data/projects.js';
import { Reveal } from '../components/Reveal.jsx';
import { SpotlightCard } from '../components/SpotlightCard.jsx';

function TimelineEntry({ role, org, period, icon: Icon, active = false, bullets = [] }) {
  return (
    <div className="relative pl-8">
      {/* Spine node dot */}
      <span
        className={`absolute -left-[9px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 bg-[var(--color-bg)] ${
          active ? 'border-[#10B981]' : 'border-[var(--color-accent)]'
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            active ? 'bg-[#10B981]' : 'bg-[var(--color-accent)]'
          }`}
        />
      </span>

      <SpotlightCard className="p-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-deep)] text-accent">
              <Icon size={15} />
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold text-heading">{role}</h3>
              <p className="mt-0.5 text-sm text-muted">{org}</p>
            </div>
          </div>

          <span className="inline-flex w-fit items-center gap-1.5 rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-deep)] px-2.5 py-1 font-mono text-[10px] text-accent shrink-0">
            {active && <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />}
            {period}
          </span>
        </div>

        {bullets.length > 0 && (
          <ul className="mt-4 space-y-2 border-t border-[var(--color-border)] pt-4">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-2.5 text-sm text-body">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        )}
      </SpotlightCard>
    </div>
  );
}

export function ExperiencePage() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 65%'],
  });
  const spineScaleY = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-20">
      {/* Page header */}
      <Reveal className="mb-14 border-b border-[var(--color-border)] pb-10">
        <span className="label">Experience</span>
        <h1 className="font-display mt-3 text-5xl font-bold tracking-tight text-heading">
          Background & Timeline
        </h1>
        <p className="mt-3 max-w-xl text-body">
          Verified roles, academic progress, and engineering milestones. Zero unverified claims or
          fabricated dates.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[2fr_1fr] lg:gap-16">
        {/* Scroll-drawn Timeline column */}
        <div>
          <Reveal>
            <h2 className="font-display mb-8 text-2xl font-semibold text-heading">Timeline</h2>
          </Reveal>

          <div ref={timelineRef} className="relative ml-2 space-y-8 border-l border-[var(--color-border)]">
            {/* Scroll-linked glowing progress spine */}
            <motion.div
              style={{ scaleY: spineScaleY }}
              className="pointer-events-none absolute -left-px top-0 bottom-0 w-[2px] origin-top bg-[var(--color-accent)]"
              aria-hidden="true"
            />

            <Reveal>
              <TimelineEntry
                role={PERSON.internship.role}
                org={PERSON.internship.company}
                period={PERSON.internship.period}
                icon={Briefcase}
                active
                bullets={[
                  'Software development across full-stack engineering deliverables',
                  'Translating product specifications into maintainable, tested services',
                ]}
              />
            </Reveal>

            <Reveal delay={0.08}>
              <TimelineEntry
                role={PERSON.degree}
                org={PERSON.university}
                period="In Progress"
                icon={GraduationCap}
                bullets={[
                  'Focus areas: Artificial Intelligence, Backend Systems & Cybersecurity',
                  'Applied engineering across distributed systems & multi-agent prototypes',
                ]}
              />
            </Reveal>
          </div>

          {/* Hackathons & Achievements — honest empty container */}
          <Reveal delay={0.1} className="mt-16">
            <h2 className="font-display mb-5 text-2xl font-semibold text-heading">
              Hackathons & Certifications
            </h2>
            <SpotlightCard className="p-6">
              <div className="flex items-start gap-3">
                <Award size={18} className="mt-0.5 shrink-0 text-accent" />
                <div>
                  <p className="font-mono text-xs text-heading">Verified entries pending</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    Hackathon results and verified certifications will appear here once added. This
                    portfolio intentionally omits unverified dates or awards.
                  </p>
                  <a
                    href={`mailto:${SOCIAL.email}`}
                    className="link-arrow mt-4 inline-flex text-xs"
                  >
                    Collaborate or invite <ArrowRight size={13} />
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>

        {/* Sticky Sidebar */}
        <aside className="space-y-6 lg:sticky lg:top-24">
          <Reveal direction="left">
            <SpotlightCard className="p-6">
              <span className="label">Featured Case Study</span>
              <p className="mt-3 text-sm leading-relaxed text-body">
                Want to examine how these backend and AI fundamentals come together? Read the full
                Digital Rakshak engineering breakdown.
              </p>
              <Link to="/projects/digital-rakshak" className="link-arrow mt-4 inline-flex text-xs">
                Open Case Study <ArrowRight size={13} />
              </Link>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.06} direction="left">
            <SpotlightCard className="p-6">
              <span className="label">Resume</span>
              <p className="mt-3 text-sm text-muted">
                Preview the upcoming document layout and profile links.
              </p>
              <Link to="/resume" className="link-arrow mt-4 inline-flex text-xs">
                Resume Page <ArrowRight size={13} />
              </Link>
            </SpotlightCard>
          </Reveal>
        </aside>
      </div>
    </div>
  );
}
