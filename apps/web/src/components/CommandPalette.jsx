import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  Copy,
  FileText,
  FolderGit2,
  Github,
  Home,
  Layers,
  Linkedin,
  Mail,
  Search,
  Terminal,
  User,
  Briefcase,
} from 'lucide-react';
import { EASE_EDITORIAL } from '../animations/presets.js';
import { SOCIAL } from '../data/projects.js';

/** Global Ctrl+K / Cmd+K quick navigation & action command palette. */
export function CommandPalette({ isOpen, onClose, onOpenTerminal }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const [copied, setCopied] = useState(false);

  const items = useMemo(
    () => [
      { id: 'home', label: 'Go to Home', group: 'Pages', icon: Home, run: () => navigate('/') },
      { id: 'projects', label: 'Go to Projects', group: 'Pages', icon: FolderGit2, run: () => navigate('/projects') },
      {
        id: 'case-study',
        label: 'Digital Rakshak — Engineering Case Study',
        group: 'Deep Dive',
        icon: Layers,
        run: () => navigate('/projects/digital-rakshak'),
      },
      {
        id: 'goalforge-study',
        label: 'GoalForge AI — Gallery & Specs',
        group: 'Deep Dive',
        icon: Layers,
        run: () => navigate('/projects/goalforge-ai'),
      },
      { id: 'about', label: 'Go to About & Capabilities', group: 'Pages', icon: User, run: () => navigate('/about') },
      { id: 'experience', label: 'Go to Experience', group: 'Pages', icon: Briefcase, run: () => navigate('/experience') },
      { id: 'resume', label: 'Go to Resume', group: 'Pages', icon: FileText, run: () => navigate('/resume') },
      { id: 'contact', label: 'Go to Contact', group: 'Pages', icon: Mail, run: () => navigate('/contact') },
      ...(onOpenTerminal
        ? [
            {
              id: 'terminal',
              label: 'Open Interactive Terminal (Ctrl+J)',
              group: 'Actions',
              icon: Terminal,
              run: () => onOpenTerminal(),
            },
          ]
        : []),
      {
        id: 'copy-email',
        label: copied ? `Copied ${SOCIAL.email}` : `Copy Email (${SOCIAL.email})`,
        group: 'Actions',
        icon: copied ? Check : Copy,
        keepOpen: true,
        run: async () => {
          await navigator.clipboard?.writeText(SOCIAL.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        },
      },
      {
        id: 'github',
        label: 'Open GitHub (beastspirit2005)',
        group: 'External',
        icon: Github,
        run: () => window.open(SOCIAL.github, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'linkedin',
        label: 'Open LinkedIn Profile',
        group: 'External',
        icon: Linkedin,
        run: () => window.open(SOCIAL.linkedin, '_blank', 'noopener,noreferrer'),
      },
    ],
    [navigate, copied, onOpenTerminal]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) || item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setSelected(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelected((s) => (filtered.length ? (s + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelected((s) => (filtered.length ? (s - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[selected]) {
        e.preventDefault();
        const item = filtered[selected];
        item.run();
        if (!item.keepOpen) onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, filtered, selected, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/65 px-4 pt-[14vh] backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18, ease: EASE_EDITORIAL }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--color-border-strong)] bg-[var(--color-surface-solid)] shadow-2xl"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b border-[var(--color-border)] px-4 py-3.5">
              <Search size={16} className="shrink-0 text-accent" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a page, case study, or action…"
                className="w-full bg-transparent text-sm text-heading placeholder:text-muted focus:outline-none"
              />
              <kbd className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-1.5 py-0.5 font-mono text-[10px] text-muted">
                ESC
              </kbd>
            </div>

            {/* Results list */}
            <div className="max-h-[52vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-4 py-8 text-center font-mono text-xs text-muted">
                  No matching commands.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === selected;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelected(idx)}
                      onClick={() => {
                        item.run();
                        if (!item.keepOpen) onClose();
                      }}
                      className={`relative flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                        active
                          ? 'bg-[var(--color-accent-soft)] text-heading'
                          : 'text-body hover:text-heading'
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <Icon
                          size={15}
                          className={`shrink-0 ${active ? 'text-accent' : 'text-muted'}`}
                        />
                        <span className="truncate">{item.label}</span>
                      </span>
                      <span className="ml-3 flex items-center gap-2 shrink-0">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                          {item.group}
                        </span>
                        {active && <ArrowRight size={13} className="text-accent" />}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer hints */}
            <div className="flex items-center justify-between border-t border-[var(--color-border)] bg-[var(--color-bg-deep)] px-4 py-2 font-mono text-[10px] text-muted">
              <span>↑↓ navigate · ↵ select</span>
              <span>⌘K / Ctrl+K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
