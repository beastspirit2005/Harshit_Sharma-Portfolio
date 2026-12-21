import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Terminal as TerminalIcon, X } from 'lucide-react';
import { EASE_CURTAIN } from '../animations/presets.js';
import { CERTIFICATIONS, PERSON, PROJECTS, SKILLS, SOCIAL } from '../data/projects.js';

const INTRO_LINES = [
  { type: 'muted', text: 'harshit@portfolio — interactive cli v1.0' },
  { type: 'muted', text: 'Type "help" to list available commands, or "exit" to close.' },
];

/**
 * Keyboard-first interactive mini terminal drawer (Ctrl+J).
 * Gives engineers & recruiters a memorable way to inspect projects, certs,
 * skills, and jump across routes without cluttering the clean light UI.
 */
export function TerminalDrawer({ isOpen, onClose }) {
  const navigate = useNavigate();
  const [history, setHistory] = useState(INTRO_LINES);
  const [input, setInput] = useState('');
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const t = setTimeout(() => inputRef.current?.focus(), 140);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const append = (...lines) => setHistory((prev) => [...prev, ...lines]);

  const runCommand = async (raw) => {
    const cmd = raw.trim();
    if (!cmd) return;
    const lower = cmd.toLowerCase();

    const promptLine = { type: 'prompt', text: cmd };

    if (lower === 'clear') {
      setHistory(INTRO_LINES);
      return;
    }

    if (lower === 'exit' || lower === 'quit') {
      onClose();
      return;
    }

    if (lower === 'help') {
      append(
        promptLine,
        { type: 'accent', text: 'Available commands:' },
        { type: 'out', text: '  whoami                 Brief profile & current role' },
        { type: 'out', text: '  projects               List shipped engineering projects' },
        { type: 'out', text: '  certs                  Show verified certifications' },
        { type: 'out', text: '  skills                 Display technical stack groups' },
        { type: 'out', text: '  experience             Show internship & education' },
        { type: 'out', text: '  open digital-rakshak   Navigate to Digital Rakshak case study' },
        { type: 'out', text: '  open goalforge         Navigate to GoalForge AI overview' },
        { type: 'out', text: '  resume                 Open Resume page' },
        { type: 'out', text: '  copy email             Copy email address to clipboard' },
        { type: 'out', text: '  clear / exit           Clear output or close terminal' }
      );
      return;
    }

    if (lower === 'whoami') {
      append(
        promptLine,
        { type: 'out', text: `${PERSON.name} — ${PERSON.degree}, ${PERSON.university}` },
        { type: 'out', text: `Role: ${PERSON.internship.role} @ ${PERSON.internship.company} (${PERSON.internship.period})` },
        { type: 'out', text: `Focus: AI systems, security, and reliable backend engineering.` }
      );
      return;
    }

    if (lower === 'projects') {
      append(
        promptLine,
        ...PROJECTS.map((p, i) => ({
          type: 'out',
          text: `  0${i + 1}. ${p.title} — ${p.stack.slice(0, 4).join(', ')}`,
        })),
        { type: 'muted', text: 'Tip: run "open digital-rakshak" or "open goalforge".' }
      );
      return;
    }

    if (lower === 'certs' || lower === 'certifications') {
      append(
        promptLine,
        { type: 'accent', text: `${CERTIFICATIONS.length} Verified Certifications:` },
        ...CERTIFICATIONS.map((c) => ({
          type: 'out',
          text: `  • ${c.title} (${c.issuer}, ${c.date})`,
        }))
      );
      return;
    }

    if (lower === 'skills') {
      append(
        promptLine,
        ...Object.entries(SKILLS).map(([group, list]) => ({
          type: 'out',
          text: `  ${group}: ${list.join(', ')}`,
        }))
      );
      return;
    }

    if (lower === 'experience') {
      append(
        promptLine,
        { type: 'out', text: `  • ${PERSON.internship.role} — ${PERSON.internship.company} (${PERSON.internship.period}, ${PERSON.internship.mode})` },
        { type: 'out', text: `  • ${PERSON.degree} — ${PERSON.university} (${PERSON.educationPeriod})` }
      );
      return;
    }

    if (lower === 'open digital-rakshak' || lower === 'digital-rakshak') {
      append(promptLine, { type: 'accent', text: '→ Navigating to /projects/digital-rakshak…' });
      navigate('/projects/digital-rakshak');
      setTimeout(onClose, 260);
      return;
    }

    if (lower === 'open goalforge' || lower === 'goalforge') {
      append(promptLine, { type: 'accent', text: '→ Navigating to /projects#goalforge-ai…' });
      navigate('/projects#goalforge-ai');
      setTimeout(onClose, 260);
      return;
    }

    if (lower === 'resume') {
      append(promptLine, { type: 'accent', text: '→ Opening /resume…' });
      navigate('/resume');
      setTimeout(onClose, 260);
      return;
    }

    if (lower === 'copy email' || lower === 'email') {
      try {
        await navigator.clipboard?.writeText(SOCIAL.email);
        append(promptLine, { type: 'accent', text: `✓ Copied ${SOCIAL.email} to clipboard.` });
      } catch {
        append(promptLine, { type: 'out', text: `Email: ${SOCIAL.email}` });
      }
      return;
    }

    append(
      promptLine,
      { type: 'error', text: `command not found: ${cmd}. Type "help" for valid commands.` }
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Interactive terminal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex items-end justify-center bg-[#0F172A]/45 p-3 backdrop-blur-[2px] sm:p-6"
        >
          <motion.div
            initial={{ y: '100%', opacity: 0.6 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0.6 }}
            transition={{ duration: 0.32, ease: EASE_CURTAIN }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[380px] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0F172A] text-slate-100 shadow-2xl"
          >
            {/* Title bar */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#0B1120] px-4 py-2.5">
              <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                <TerminalIcon size={13} className="text-indigo-400" />
                <span>harshit@portfolio:~</span>
              </div>
              <div className="flex items-center gap-2">
                <kbd className="hidden rounded border border-white/10 px-1.5 py-0.5 font-mono text-[10px] text-slate-400 sm:inline">
                  Ctrl+J
                </kbd>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close terminal"
                  className="rounded-full p-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* Output viewport */}
            <div className="flex-1 space-y-1 overflow-y-auto px-4 py-3 font-mono text-xs leading-relaxed">
              {history.map((line, i) => (
                <div
                  key={i}
                  className={
                    line.type === 'prompt'
                      ? 'pt-1 text-white'
                      : line.type === 'accent'
                        ? 'text-indigo-300'
                        : line.type === 'error'
                          ? 'text-rose-400'
                          : line.type === 'muted'
                            ? 'text-slate-400'
                            : 'whitespace-pre-wrap text-slate-200'
                  }
                >
                  {line.type === 'prompt' && (
                    <span className="mr-2 text-emerald-400">$</span>
                  )}
                  {line.text}
                </div>
              ))}
              <div ref={endRef} />
            </div>

            {/* Input bar */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-white/10 bg-[#0B1120] px-4 py-3 font-mono text-xs"
            >
              <span className="text-emerald-400" aria-hidden="true">$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder='try "whoami", "projects", or "help"…'
                spellCheck={false}
                autoComplete="off"
                className="w-full bg-transparent text-white placeholder:text-slate-500 focus:outline-none"
              />
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
