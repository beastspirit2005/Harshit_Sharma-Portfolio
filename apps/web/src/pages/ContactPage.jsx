import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, Check, CheckCircle, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { EASE_EDITORIAL } from '../animations/presets.js';
import { SOCIAL } from '../data/projects.js';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import { Reveal } from '../components/Reveal.jsx';
import { SpotlightCard } from '../components/SpotlightCard.jsx';
import { PortraitFrame } from '../components/PortraitFrame.jsx';

const FIELD_DEFAULTS = { name: '', email: '', subject: '', message: '', website: '' };

const inputClass =
  'w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-deep)] px-4 py-3 font-body text-sm text-heading placeholder:text-muted/65 transition-colors duration-150 focus:border-[var(--color-accent)] focus:bg-[var(--color-surface)] focus:outline-none';

function FormField({ label, id, error, children }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-muted"
      >
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 font-body text-xs font-medium text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function validate(fields) {
  const errors = {};
  if (!fields.name.trim()) errors.name = 'Name is required';
  if (!fields.email.trim()) errors.email = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email))
    errors.email = 'Enter a valid email address';
  if (!fields.message.trim()) errors.message = 'Message is required';
  else if (fields.message.trim().length < 10)
    errors.message = 'Message must be at least 10 characters';
  return errors;
}

export function ContactPage() {
  usePageMeta({
    title: 'Contact',
    description:
      'Contact Harshit Sharma directly via email (harshit2005sharma@gmail.com), LinkedIn, GitHub, or the contact form.',
    path: '/contact',
  });

  const [fields, setFields] = useState(FIELD_DEFAULTS);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [deliveredByServer, setDeliveredByServer] = useState(true);
  const [submittedEmail, setSubmittedEmail] = useState('');
  const [copied, setCopied] = useState(false);
  const reduced = useReducedMotion();

  const set = (key) => (e) => setFields((prev) => ({ ...prev, [key]: e.target.value }));

  const copyEmail = async () => {
    await navigator.clipboard?.writeText(SOCIAL.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(fields);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus('sending');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok !== false) {
        setSubmittedEmail(fields.email);
        setDeliveredByServer(json.delivered !== false);
        setStatus('success');
        setFields(FIELD_DEFAULTS);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-20">
      <Reveal className="mb-14 border-b border-[var(--color-border)] pb-10">
        <span className="label">Contact</span>
        <h1 className="type-page mt-3 text-heading">
          Get in touch
        </h1>
        <p className="mt-3 max-w-xl text-body">
          Open to software engineering internships, AI systems projects, and technical
          collaborations.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.65fr_1fr] lg:gap-14">
        <Reveal>
          <SpotlightCard className="p-6 sm:p-8">
            {status === 'success' ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                className="flex flex-col items-center gap-5 py-10 text-center"
              >
                {/* Animated check circle */}
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.05, duration: 0.3, type: 'spring', stiffness: 260, damping: 20 }}
                  className={`flex h-16 w-16 items-center justify-center rounded-full ${
                    deliveredByServer ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-500'
                  }`}
                >
                  <CheckCircle size={36} />
                </motion.div>

                <div>
                  <h2 className="font-display text-2xl font-semibold text-heading">
                    {deliveredByServer ? 'Message Sent!' : 'Message Received'}
                  </h2>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-body">
                    {deliveredByServer ? (
                      <>
                        Thanks for reaching out! I&apos;ll reply to{' '}
                        <strong className="text-heading">{submittedEmail || 'your email'}</strong>{' '}
                        within 24–48 hours.
                      </>
                    ) : (
                      <>
                        Your message validated cleanly, but the email relay isn&apos;t configured yet.
                        Please reach me directly — nothing will be missed.
                      </>
                    )}
                  </p>
                </div>

                <div className="flex flex-wrap justify-center gap-3">
                  {!deliveredByServer && (
                    <a href={`mailto:${SOCIAL.email}`} className="btn-primary text-xs">
                      <Mail size={14} /> Email {SOCIAL.email}
                    </a>
                  )}
                  <button
                    type="button"
                    className="btn-ghost text-xs"
                    onClick={() => setStatus('idle')}
                  >
                    Send another message
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Hidden spam honeypot field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={fields.website}
                    onChange={set('website')}
                  />
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <FormField label="Name" id="name" error={errors.name}>
                    <input
                      id="name"
                      type="text"
                      value={fields.name}
                      onChange={set('name')}
                      placeholder="Your name"
                      className={inputClass}
                      autoComplete="name"
                    />
                  </FormField>
                  <FormField label="Email" id="email" error={errors.email}>
                    <input
                      id="email"
                      type="email"
                      value={fields.email}
                      onChange={set('email')}
                      placeholder="you@example.com"
                      className={inputClass}
                      autoComplete="email"
                    />
                  </FormField>
                </div>

                <FormField label="Subject (optional)" id="subject">
                  <input
                    id="subject"
                    type="text"
                    value={fields.subject}
                    onChange={set('subject')}
                    placeholder="Internship / Project Inquiry"
                    className={inputClass}
                  />
                </FormField>

                <FormField label="Message" id="message" error={errors.message}>
                  <textarea
                    id="message"
                    rows={5}
                    value={fields.message}
                    onChange={set('message')}
                    placeholder="Tell me what you're working on…"
                    className={`${inputClass} min-h-[140px] resize-y`}
                  />
                </FormField>

                {status === 'error' && (
                  <div
                    className="flex items-center gap-2 font-body text-xs font-medium text-red-600"
                    role="alert"
                  >
                    <AlertCircle size={14} />
                    Could not submit form right now. Please email {SOCIAL.email} directly.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="btn-primary disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send size={15} />
                  {status === 'sending' ? 'Sending…' : 'Send message'}
                </button>
              </form>
            )}
          </SpotlightCard>
        </Reveal>

        {/* Direct sidebar */}
        <aside className="space-y-6 lg:sticky lg:top-20">
          <Reveal direction="left">
            <SpotlightCard className="p-6">
              <div className="flex items-center gap-4 border-b border-[var(--color-border)] pb-5">
                <PortraitFrame variant="avatar" />
                <div>
                  <p className="font-display font-semibold text-heading">Harshit Sharma</p>
                  <p className="font-mono text-[11px] text-muted">SDE Intern · MUJ CSE</p>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                <div className="flex items-center justify-between gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-deep)] px-3 py-2.5 transition-colors duration-150 hover:border-[var(--color-border-strong)]">
                  <a
                    href={`mailto:${SOCIAL.email}`}
                    className="flex min-w-0 items-center gap-2 text-[11px] font-mono text-body transition-colors duration-150 hover:text-accent sm:text-xs"
                  >
                    <Mail size={14} className="shrink-0 text-accent" />
                    <span className="break-all">{SOCIAL.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label={copied ? 'Email address copied' : 'Copy email address'}
                    className="touch-target shrink-0 rounded-xl p-1 text-muted transition-colors duration-150 hover:bg-[var(--color-accent-soft)] hover:text-accent"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {copied ? (
                        <motion.span
                          key="copied"
                          initial={reduced ? false : { opacity: 0, scale: 0.75 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={reduced ? undefined : { opacity: 0, scale: 0.75 }}
                          transition={{ duration: reduced ? 0 : 0.14, ease: EASE_EDITORIAL }}
                          className="block"
                        >
                          <Check size={14} className="text-[var(--color-emerald)]" />
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={reduced ? false : { opacity: 0, scale: 0.75 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={reduced ? undefined : { opacity: 0, scale: 0.75 }}
                          transition={{ duration: reduced ? 0 : 0.14, ease: EASE_EDITORIAL }}
                          className="block"
                        >
                          <Copy size={14} />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>

                <a
                  href={SOCIAL.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-body transition-colors hover:text-accent"
                >
                  <Github size={15} className="shrink-0 text-accent" />
                  github.com/beastspirit2005
                </a>

                <a
                  href={SOCIAL.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-body transition-colors hover:text-accent"
                >
                  <Linkedin size={15} className="shrink-0 text-accent" />
                  LinkedIn Profile ↗
                </a>
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.06} direction="left">
            <SpotlightCard className="p-6">
              <span className="label">Response Window</span>
              <p className="mt-2.5 text-sm text-body">Replies typically within 24–48 hours.</p>
            </SpotlightCard>
          </Reveal>
        </aside>
      </div>
    </div>
  );
}
