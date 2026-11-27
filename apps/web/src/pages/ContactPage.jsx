import { useState } from 'react';
import { Send, Github, Linkedin, Mail, CheckCircle, AlertCircle } from 'lucide-react';
import { SOCIAL } from '../data/projects.js';

const FIELD_DEFAULTS = { name: '', email: '', subject: '', message: '' };

function FormField({ label, id, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="block font-mono text-xs text-[#94A3B8] mb-2 uppercase tracking-widest">
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 text-xs text-red-400 font-mono" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

const inputClass =
  'w-full bg-[#111827] border border-[#263244] text-[#F8FAFC] text-sm px-4 py-3 placeholder-[#4a5568] focus:outline-none focus:border-[#3B82F6] transition-colors duration-150';

function validate(fields) {
  const errors = {};
  if (!fields.name.trim())    errors.name    = 'Name is required';
  if (!fields.email.trim())   errors.email   = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) errors.email = 'Enter a valid email address';
  if (!fields.message.trim()) errors.message = 'Message is required';
  else if (fields.message.trim().length < 10) errors.message = 'Message must be at least 10 characters';
  return errors;
}

export function ContactPage() {
  const [fields, setFields]   = useState(FIELD_DEFAULTS);
  const [errors, setErrors]   = useState({});
  const [status, setStatus]   = useState('idle'); // idle | sending | success | error

  const set = (key) => (e) => setFields((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(fields);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setStatus('sending');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      });
      if (res.ok) {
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
      <div className="mb-14 border-b border-[#263244] pb-10">
        <span className="label">Contact</span>
        <h1 className="font-display mt-3 text-5xl font-bold tracking-tight text-[#F8FAFC]">
          Get in touch
        </h1>
        <p className="mt-3 text-[#94A3B8] max-w-xl">
          Open to collaboration, internship opportunities, and interesting engineering problems.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-16 items-start">
        {/* Form */}
        <div>
          {status === 'success' ? (
            <div className="card p-10 flex flex-col items-start gap-4">
              <CheckCircle size={28} className="text-[#3B82F6]" />
              <div>
                <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">Message sent</h2>
                <p className="mt-2 text-[#94A3B8]">
                  Thanks — I'll get back to you at <strong className="text-[#F8FAFC]">{fields.email || 'your address'}</strong> as soon as I can.
                </p>
              </div>
              <button type="button" className="btn-ghost mt-2" onClick={() => setStatus('idle')}>
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <FormField label="Name" id="name" error={errors.name}>
                  <input
                    id="name"
                    type="text"
                    value={fields.name}
                    onChange={set('name')}
                    placeholder="Harshit Sharma"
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
                  placeholder="Collaboration / Internship / General"
                  className={inputClass}
                />
              </FormField>

              <FormField label="Message" id="message" error={errors.message}>
                <textarea
                  id="message"
                  rows={6}
                  value={fields.message}
                  onChange={set('message')}
                  placeholder="Tell me what you're working on..."
                  className={`${inputClass} resize-y min-h-[140px]`}
                />
              </FormField>

              {status === 'error' && (
                <div className="flex items-center gap-2 text-sm text-red-400 font-mono" role="alert">
                  <AlertCircle size={14} />
                  Something went wrong. Try emailing me directly.
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <Send size={15} />
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
            </form>
          )}
        </div>

        {/* Sidebar */}
        <aside className="space-y-6 lg:sticky lg:top-24">
          <div className="card p-6">
            <span className="label">Direct</span>
            <div className="mt-4 space-y-4">
              <a
                href={`mailto:${SOCIAL.email}`}
                className="flex items-center gap-3 text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
              >
                <Mail size={15} className="text-[#3B82F6] shrink-0" />
                <span className="break-all">{SOCIAL.email}</span>
              </a>
              <a
                href={SOCIAL.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
              >
                <Github size={15} className="text-[#3B82F6] shrink-0" />
                github.com/beastspirit2005
              </a>
              <a
                href={SOCIAL.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
              >
                <Linkedin size={15} className="text-[#3B82F6] shrink-0" />
                LinkedIn
              </a>
            </div>
          </div>

          <div className="card p-6">
            <span className="label">Response time</span>
            <p className="mt-3 text-sm text-[#94A3B8]">
              I typically respond within 24–48 hours.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
