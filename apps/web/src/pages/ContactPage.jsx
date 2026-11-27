import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, Check, CheckCircle, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { EASE_EDITORIAL } from '../animations/presets.js';
import { SOCIAL } from '../data/projects.js';
import { Reveal } from '../components/Reveal.jsx';
import { SpotlightCard } from '../components/SpotlightCard.jsx';
import { PortraitFrame } from '../components/PortraitFrame.jsx';

const FIELD_DEFAULTS = { name: '', email: '', subject: '', message: '' };

const inputClass =
  'w-full rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-deep)] px-4 py-3 text-sm text-heading placeholder:text-muted/60 transition-colors duration-150 focus:border-accent focus:outline-none';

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
        <p className="mt-1.5 font-mono text-xs text-red-400" role="alert">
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
  const [fields, setFields] = useState(FIELD_DEFAULTS);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [submittedEmail, setSubmittedEmail] = useState('');
  const [copied, setCopied] = useState(false);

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
      if (res.ok) {
        setSubmittedEmail(fields.email);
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
      {/* Page header */}
      <Reveal className="mb-14 border-b border-[var(--color-border)] pb-10">
        <span className="label">Contact</span>
        <h1 className="font-display mt-3 text-5xl font-bold tracking-tight text-heading">
          Get in touch
        </h1>
        <p className="mt-3 max-w-xl text-body">
          Open to software engineering internships, AI systems work, and technical collaborations.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.65fr_1fr] lg:gap-14">
        {/* Form panel */}
        <Reveal>
          <SpotlightCard className="p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                  className="flex flex-col items-start gap-4 py-6"
                >
                  <CheckCircle size={32} className="text-[#10B981]" />
                  <div>
                    <h2 className="font-display text-xl font-semibold text-heading">
                      Message received
                    </h2>
                    <p className="mt-2 text-sm text-body">
                      Thanks for reaching out—I&apos;ll reply to{' '}
                      <strong className="text-heading">
                        {submittedEmail || 'your email address'}
                      </strong>{' '}
                      as soon as I can.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn-ghost mt-2 text-xs"
                    onClick={() => setStatus('idle')}
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-6"
                >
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
                      placeholder="Internship / Collaboration / Project Inquiry"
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
                      className="flex items-center gap-2 font-mono text-xs text-red-400"
                      role="alert"
                    >
                      <AlertCircle size={14} />
                      Something went wrong. Please email me directly instead.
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
                </motion.form>
              )}
            </AnimatePresence>
          </SpotlightCard>
        </Reveal>

        {/* Sidebar with Avatar + Copy Email + Verified Socials */}
        <aside className="space-y-6 lg:sticky lg:top-24">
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
                <div className="flex items-center justify-between gap-2 rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-deep)] px-3 py-2.5">
                  <a
                    href={`mailto:${SOCIAL.email}`}
                    className="flex min-w-0 items-center gap-2.5 text-xs text-body hover:text-accent"
                  >
                    <Mail size={14} className="shrink-0 text-accent" />
                    <span className="truncate font-mono">{SOCIAL.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    className="shrink-0 rounded-sm p-1 text-muted transition-colors hover:text-accent"
                  >
                    {copied ? <Check size={14} className="text-[#10B981]" /> : <Copy size={14} />}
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

          <Reveal delay={0.08} direction="left">
            <SpotlightCard className="p-6">
              <span className="label">Response Time</span>
              <p className="mt-2.5 text-sm text-body">
                I typically reply within 24–48 hours.
              </p>
            </SpotlightCard>
          </Reveal>
        </aside>
      </div>
    </div>
  );
}
