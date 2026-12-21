import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  Briefcase,
  ExternalLink,
  GraduationCap,
  Trophy,
  Users,
  ZoomIn,
} from 'lucide-react';
import { EASE_EDITORIAL, VIEWPORT_DEFAULT } from '../animations/presets.js';
import { CERTIFICATIONS, HACKATHONS, LEADERSHIP, PERSON } from '../data/projects.js';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import { Reveal, StaggerGroup, StaggerItem } from '../components/Reveal.jsx';
import { SpotlightCard } from '../components/SpotlightCard.jsx';
import { Lightbox } from '../components/Lightbox.jsx';

const CREDENTIAL_GALLERY = [...CERTIFICATIONS, ...HACKATHONS]
  .filter((item) => Boolean(item.image))
  .map((item) => ({
    id: item.id,
    src: item.image,
    title: item.title,
    caption: `${item.issuer} · ${item.date}`,
  }));

const GALLERY_INDEX_BY_ID = Object.fromEntries(
  CREDENTIAL_GALLERY.map((item, idx) => [item.id, idx])
);

export function ExperiencePage() {
  usePageMeta({
    title: 'Experience',
    description:
      'Software Development Engineer internship at HKRM.Labs, IEEE Computer Society MUJ leadership, B.Tech CSE education at Manipal University Jaipur, and verified certifications.',
    path: '/experience',
  });

  const reduced = useReducedMotion();
  const [lightboxIndex, setLightboxIndex] = useState(null);

  return (
    <>
      <Lightbox
        items={CREDENTIAL_GALLERY}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />

      <div className="mx-auto max-w-[1200px] px-6 py-20">
        {/* Header */}
        <Reveal className="mb-14 border-b border-[var(--color-border)] pb-10">
          <span className="label">Background</span>
          <h1 className="type-page mt-3 text-heading">Experience &amp; Credentials</h1>
          <p className="mt-3 max-w-xl text-body">
            Engineering internship, technical leadership, academic foundation, and verified
            certifications &amp; hackathon recognitions.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[2fr_1fr] lg:gap-16">
          <div className="min-w-0 space-y-16">
            {/* Section 1: Professional Experience & Leadership */}
            <section>
              <Reveal>
                <h2 className="type-section mb-6 text-heading">Experience</h2>
              </Reveal>
              <div className="relative ml-2 border-l border-[var(--color-border)] pl-8">
                <motion.div
                  initial={reduced ? { scaleY: 1 } : { scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={VIEWPORT_DEFAULT}
                  transition={{ duration: reduced ? 0 : 0.62, ease: EASE_EDITORIAL }}
                  className="pointer-events-none absolute -left-px top-0 bottom-0 w-[2px] origin-top bg-[var(--color-accent)]"
                  aria-hidden="true"
                />

                <StaggerGroup stagger={0.1} delay={0.08} className="space-y-6">
                  {/* Internship */}
                  <StaggerItem className="relative">
                    <span className="absolute -left-[41px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[var(--color-emerald)] bg-[var(--color-bg)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-emerald)]" />
                    </span>

                    <SpotlightCard className="p-6 sm:p-8">
                      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                        <div className="flex items-start gap-3">
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-deep)] text-accent">
                            <Briefcase size={16} />
                          </span>
                          <div>
                            <h3 className="font-display text-xl font-semibold text-heading">
                              {PERSON.internship.role}
                            </h3>
                            <p className="text-sm font-medium text-accent">
                              {PERSON.internship.company}
                              {PERSON.internship.mode ? ` · ${PERSON.internship.mode}` : ''}
                            </p>
                          </div>
                        </div>

                        <span className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-deep)] px-3 py-1 font-mono text-xs text-[var(--color-emerald)]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-emerald)]" />
                          {PERSON.internship.period}
                        </span>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-body">
                        {PERSON.internship.summary}
                      </p>
                    </SpotlightCard>
                  </StaggerItem>

                  {/* IEEE Computer Society MUJ */}
                  {LEADERSHIP.map((item) => (
                    <StaggerItem key={item.id} className="relative">
                      <span className="absolute -left-[41px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[var(--color-accent)] bg-[var(--color-bg)]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                      </span>

                      <SpotlightCard className="p-6">
                        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                          <div className="flex items-start gap-3">
                            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-deep)] text-accent">
                              <Users size={16} />
                            </span>
                            <div>
                              <h3 className="font-display text-lg font-semibold text-heading">
                                {item.role}
                              </h3>
                              <p className="text-sm font-medium text-accent">{item.organization}</p>
                            </div>
                          </div>
                          <span className="font-mono text-xs text-muted">{item.period}</span>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-body">{item.summary}</p>
                      </SpotlightCard>
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              </div>
            </section>

            {/* Section 2: Education */}
            <section>
              <h2 className="type-section mb-6 text-heading">Education</h2>
              <Reveal>
                <SpotlightCard className="p-6">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-deep)] text-accent">
                        <GraduationCap size={16} />
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-heading">
                          {PERSON.degree}
                        </h3>
                        <p className="text-sm text-muted">{PERSON.university}</p>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-muted">{PERSON.educationPeriod}</span>
                  </div>

                  {PERSON.coursework?.length > 0 && (
                    <div className="mt-5 border-t border-[var(--color-border)] pt-4">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                        Relevant Coursework
                      </span>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {PERSON.coursework.map((course) => (
                          <span key={course} className="tag-mono">
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </SpotlightCard>
              </Reveal>
            </section>

            {/* Section 3: Certifications & Hackathons */}
            <section>
              <h2 className="type-section mb-8 text-heading">
                Certifications &amp; Hackathons
              </h2>

              {/* Certifications subsection */}
              <div className="mb-12">
                <div className="mb-4 flex items-center gap-2">
                  <Award size={15} className="text-accent" />
                  <span className="font-mono text-xs uppercase tracking-widest text-accent">
                    Certifications
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {CERTIFICATIONS.map((cert) => {
                    const galleryIdx = GALLERY_INDEX_BY_ID[cert.id];
                    const hasImage = Boolean(cert.image) && galleryIdx !== undefined;
                    return (
                    <Reveal key={cert.id}>
                      <article className="flex h-full flex-col overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
                        {hasImage ? (
                          <button
                            type="button"
                            className="group relative block aspect-[4/3] w-full overflow-hidden border-b border-[var(--color-border)] bg-white p-2"
                            onClick={() => setLightboxIndex(galleryIdx)}
                            aria-label={`Inspect ${cert.title} certificate`}
                          >
                            <img
                              src={cert.image}
                              alt={`${cert.title} certificate issued by ${cert.issuer}`}
                              loading="lazy"
                              className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                            />
                            <span className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-200 group-hover:bg-black/20 group-hover:opacity-100">
                              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black/75 text-white shadow">
                                <ZoomIn size={16} />
                              </span>
                            </span>
                          </button>
                        ) : (
                          <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 border-b border-[var(--color-border)] bg-gradient-to-br from-[#EEF2FF] via-[#FAF9F6] to-[#FEF3C7]/45 p-6 text-center">
                            <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] text-accent shadow-sm">
                              <Award size={22} />
                            </span>
                            <div className="space-y-1">
                              <p className="font-mono text-[10px] uppercase tracking-widest text-accent">
                                Verified Credential
                              </p>
                              <p className="font-display text-sm font-semibold text-heading">
                                {cert.issuer}
                              </p>
                              <p className="font-mono text-[10px] text-muted">{cert.date}</p>
                            </div>
                          </div>
                        )}

                        <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                          <div>
                            <div className="mb-2 flex items-start justify-between gap-2">
                              <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                                {cert.category}
                              </span>
                              <span className="font-mono text-[10px] text-muted">{cert.date}</span>
                            </div>
                            <h3 className="font-display text-base font-semibold leading-snug text-heading">
                              {cert.title}
                            </h3>
                            <p className="mt-1 font-mono text-[11px] text-muted">{cert.issuer}</p>
                            <p className="mt-2.5 text-xs leading-relaxed text-body">
                              {cert.description}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border)] pt-3">
                            {cert.verifyUrl ? (
                              <a
                                href={cert.verifyUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="link-arrow inline-flex items-center gap-1 text-xs"
                              >
                                Verify Certificate <ExternalLink size={11} />
                              </a>
                            ) : (
                              <span className="font-mono text-[10px] text-muted">
                                Certificate scan attached
                              </span>
                            )}
                            {hasImage && (
                              <button
                                type="button"
                                onClick={() => setLightboxIndex(galleryIdx)}
                                className="touch-target inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-muted transition-colors hover:text-accent"
                              >
                                <ZoomIn size={11} /> Preview
                              </button>
                            )}
                          </div>
                        </div>
                      </article>
                    </Reveal>
                    );
                  })}
                </div>
              </div>

              {/* Hackathons & Awards subsection */}
              <div>
                <div className="mb-4 flex items-center gap-2">
                  <Trophy size={15} className="text-accent" />
                  <span className="font-mono text-xs uppercase tracking-widest text-accent">
                    Hackathons &amp; Awards
                  </span>
                </div>
                <div className="space-y-4">
                  {HACKATHONS.map((h) => {
                    const galleryIdx = GALLERY_INDEX_BY_ID[h.id];
                    return (
                    <Reveal key={h.id}>
                      <article className="grid grid-cols-1 overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] sm:grid-cols-[210px_1fr]">
                        <button
                          type="button"
                          onClick={() => setLightboxIndex(galleryIdx)}
                          className="group relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-b border-[var(--color-border)] bg-white p-2 sm:h-full sm:aspect-auto sm:border-r sm:border-b-0"
                          aria-label={`Inspect ${h.title} certificate`}
                        >
                          <img
                            src={h.image}
                            alt={`${h.title} certificate`}
                            loading="lazy"
                            className="max-h-36 w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                          <span className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-200 group-hover:bg-black/20 group-hover:opacity-100">
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/75 text-white shadow">
                              <ZoomIn size={15} />
                            </span>
                          </span>
                        </button>

                        <div className="flex flex-col justify-between gap-2 p-5">
                          <div>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className={`inline-block rounded-xl px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest ${
                                    h.category === 'Academic'
                                      ? 'bg-[color-mix(in_srgb,var(--color-emerald)_12%,transparent)] text-[var(--color-emerald)]'
                                      : 'bg-[color-mix(in_srgb,var(--color-accent)_10%,transparent)] text-accent'
                                  }`}
                                >
                                  {h.category}
                                </span>
                                {h.team && (
                                  <span className="font-mono text-[10px] text-muted">
                                    Team: {h.team}
                                  </span>
                                )}
                              </div>
                              <span className="font-mono text-[10px] text-muted">{h.date}</span>
                            </div>

                            <h3 className="mt-2 font-display text-base font-semibold text-heading">
                              {h.title}
                            </h3>
                            <p className="mt-0.5 font-mono text-[11px] text-muted">{h.issuer}</p>
                            <p className="mt-2 text-xs font-medium text-heading">{h.result}</p>
                            <p className="mt-1 text-xs leading-relaxed text-body">
                              {h.description}
                            </p>
                          </div>

                          <div className="mt-1 flex justify-end">
                            <button
                              type="button"
                              onClick={() => setLightboxIndex(galleryIdx)}
                              className="touch-target inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-muted transition-colors hover:text-accent"
                            >
                              <ZoomIn size={11} /> View Certificate
                            </button>
                          </div>
                        </div>
                      </article>
                    </Reveal>
                    );
                  })}
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-24">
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
                <p className="mt-3 text-sm leading-relaxed text-body">
                  Download the latest PDF resume or inspect the structured CV summary.
                </p>
                <Link to="/resume" className="link-arrow mt-4 inline-flex text-xs">
                  Resume Page <ArrowRight size={13} />
                </Link>
              </SpotlightCard>
            </Reveal>
          </aside>
        </div>
      </div>
    </>
  );
}
