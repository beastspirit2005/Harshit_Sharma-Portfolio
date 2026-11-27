import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'motion/react';
import { ArrowRight, Award, Briefcase, GraduationCap } from 'lucide-react';
import { PERSON } from '../data/projects.js';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { Reveal } from '../components/Reveal.jsx';
import { SpotlightCard } from '../components/SpotlightCard.jsx';

export function ExperiencePage() {
  usePageMeta({
    title: 'Experience',
    description:
      'Software Development Engineer internship at HKRM.Labs, B.Tech Computer Science education at Manipal University Jaipur, and verified certifications.',
    path: '/experience',
  });

  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 82%', 'end 65%'],
  });
  const spineScaleY = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-20">
      {/* Header */}
      <Reveal className="mb-14 border-b border-[var(--color-border)] pb-10">
        <span className="label">Background</span>
        <h1 className="type-page mt-3 text-heading">
          Experience &amp; Education
        </h1>
        <p className="mt-3 max-w-xl text-body">
          Verified roles and academic foundation—dates and outcomes are only published when
          confirmed.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[2fr_1fr] lg:gap-16">
        <div className="space-y-16">
          {/* Section 1: Professional Experience */}
          <section>
            <h2 className="type-section mb-6 text-heading">Experience</h2>
            <div ref={timelineRef} className="relative ml-2 border-l border-[var(--color-border)] pl-8">
              <motion.div
                style={{ scaleY: spineScaleY }}
                className="pointer-events-none absolute -left-px top-0 bottom-0 w-[2px] origin-top bg-[var(--color-accent)]"
                aria-hidden="true"
              />
              <span className="absolute -left-[9px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[var(--color-emerald)] bg-[var(--color-bg)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-emerald)]" />
              </span>

              <Reveal>
                <SpotlightCard className="p-6 sm:p-8">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] border border-[var(--color-border)] bg-[var(--color-bg-deep)] text-accent">
                        <Briefcase size={16} />
                      </span>
                      <div>
                        <h3 className="font-display text-xl font-semibold text-heading">
                          {PERSON.internship.role}
                        </h3>
                        <p className="text-sm font-medium text-accent">{PERSON.internship.company}</p>
                      </div>
                    </div>

                    <span className="inline-flex w-fit items-center gap-1.5 rounded-[2px] border border-[var(--color-border)] bg-[var(--color-bg-deep)] px-3 py-1 font-mono text-xs text-[var(--color-emerald)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-emerald)]" />
                      {PERSON.internship.period}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-body">
                    {PERSON.internship.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-4 border-t border-[var(--color-border)] pt-4">
                    <Link to="/projects/digital-rakshak" className="link-arrow text-xs">
                      Digital Rakshak Case Study <ArrowRight size={12} />
                    </Link>
                    <Link to="/projects#goalforge-ai" className="link-arrow text-xs">
                      GoalForge AI <ArrowRight size={12} />
                    </Link>
                  </div>
                </SpotlightCard>
              </Reveal>
            </div>
          </section>

          {/* Section 2: Education */}
          <section>
            <h2 className="type-section mb-6 text-heading">Education</h2>
            <Reveal>
              <SpotlightCard className="p-6">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] border border-[var(--color-border)] bg-[var(--color-bg-deep)] text-accent">
                      <GraduationCap size={16} />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-heading">
                        {PERSON.degree}
                      </h3>
                      <p className="text-sm text-muted">{PERSON.university}</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-muted">In Progress</span>
                </div>
              </SpotlightCard>
            </Reveal>
          </section>

          {/* Section 3: Certifications & Hackathons */}
          <section>
            <h2 className="type-section mb-6 text-heading">
              Certifications &amp; Hackathons
            </h2>
            <Reveal>
              <div className="rounded-[2px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
                <div className="flex items-start gap-3">
                  <Award size={18} className="mt-0.5 shrink-0 text-accent" />
                  <div>
                    <p className="font-mono text-xs text-heading">Verification pending</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      Hackathon placements and formal certifications will be added here only once
                      details and dates are verified.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6 lg:sticky lg:top-20">
          <Reveal direction="left">
            <SpotlightCard className="p-6">
              <span className="label">Engineering Evidence</span>
              <p className="mt-3 text-sm leading-relaxed text-body">
                Review the production architecture, cryptography choices, and trade-offs inside the
                Digital Rakshak case study.
              </p>
              <Link to="/projects/digital-rakshak" className="link-arrow mt-4 inline-flex text-xs">
                Open Case Study <ArrowRight size={13} />
              </Link>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.05} direction="left">
            <SpotlightCard className="p-6">
              <span className="label">Curriculum Vitae</span>
              <p className="mt-3 text-sm text-muted">
                View my verified resume status and profile links.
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
