import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Command, Menu, Terminal, X } from 'lucide-react';
import { EASE_EDITORIAL, SPRING_SNAPPY } from '../animations/presets.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar({ onOpenPalette, onOpenTerminal }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const isNavActive = (to) =>
    to === '/' ? pathname === '/' : pathname.startsWith(to);

  const resumeActive = pathname === '/resume';

  return (
    <header role="banner" className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      {/* Ultra-thin scroll progress bar anchored to viewport top */}
      {!reduced && (
        <motion.div
          style={{ scaleX }}
          className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-[var(--color-accent)]"
          aria-hidden="true"
        />
      )}

      {/* Floating glassmorphic pill navbar */}
      <div
        className={`mx-auto flex h-13 max-w-[1060px] items-center justify-between rounded-full border bg-header-glass px-4 transition-all duration-200 sm:px-5 ${
          scrolled
            ? 'border-[var(--color-border-strong)] shadow-[var(--shadow-pill)]'
            : 'border-[var(--color-border)] shadow-[0_2px_12px_-4px_rgba(17,24,39,0.06)]'
        }`}
      >
        {/* Editorial wordmark */}
        <Link
          to="/"
          className="flex items-center gap-2 font-display text-[1.15rem] font-extrabold tracking-[-0.04em] text-heading transition-opacity duration-150 hover:opacity-80"
          aria-label="Harshit Sharma — Home"
        >
          <span>
            H<span className="text-accent">.</span>
          </span>
        </Link>

        {/* Desktop navigation with sliding filled pill */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map(({ to, label }) => {
            const active = isNavActive(to);
            return (
              <Link
                key={to}
                to={to}
                className={`relative rounded-full px-3.5 py-1.5 font-body text-sm transition-colors duration-150 ${
                  active
                    ? 'font-semibold text-heading'
                    : 'font-medium text-muted hover:text-heading'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={reduced ? undefined : 'nav-active-pill'}
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 -z-10 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[0_1px_3px_rgba(17,24,39,0.06)]"
                  />
                )}
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Utility actions: Resume, Terminal, Command Palette */}
        <div className="hidden items-center gap-1.5 md:flex">
          <Link
            to="/resume"
            className={`rounded-full px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] transition-colors ${
              resumeActive
                ? 'bg-[var(--color-accent-tint)] text-accent'
                : 'text-muted hover:bg-[var(--color-surface-subtle)] hover:text-heading'
            }`}
          >
            Resume ↗
          </Link>

          <button
            type="button"
            onClick={onOpenTerminal}
            aria-label="Open interactive terminal (Ctrl+J)"
            title="Interactive terminal (Ctrl+J)"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-transparent text-muted transition-colors hover:border-[var(--color-border)] hover:bg-[var(--color-surface)] hover:text-heading"
          >
            <Terminal size={14} />
          </button>

          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Quick navigation command palette (Ctrl+K)"
            title="Quick navigation (Ctrl+K)"
            className="inline-flex h-8 items-center gap-1 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 font-mono text-[11px] text-muted transition-colors hover:border-[var(--color-border-strong)] hover:text-heading"
          >
            <Command size={11} />
            <span>K</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-1 md:hidden">
          <button
            type="button"
            onClick={onOpenTerminal}
            aria-label="Open interactive terminal"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-muted hover:text-heading"
          >
            <Terminal size={17} />
          </button>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-muted hover:text-heading"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {/* Animated floating mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
            className="mx-auto mt-2 max-w-[1060px] overflow-hidden rounded-2xl border border-[var(--color-border-strong)] bg-header-glass shadow-[var(--shadow-pill)] md:hidden"
          >
            <nav aria-label="Mobile primary" className="flex flex-col gap-1 p-3">
              {NAV_LINKS.map(({ to, label }, idx) => {
                const active = isNavActive(to);
                return (
                  <motion.div
                    key={to}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.03, duration: 0.16 }}
                  >
                    <Link
                      to={to}
                      onClick={() => setOpen(false)}
                      className={`block rounded-xl px-4 py-2.5 text-base transition-colors ${
                        active
                          ? 'bg-[var(--color-accent-tint)] font-semibold text-accent'
                          : 'text-body hover:bg-[var(--color-surface-subtle)] hover:text-heading'
                      }`}
                    >
                      {label}
                    </Link>
                  </motion.div>
                );
              })}

              <div className="mt-2 flex items-center justify-between border-t border-[var(--color-border)] px-3 pt-3 pb-1">
                <Link
                  to="/resume"
                  onClick={() => setOpen(false)}
                  className="font-mono text-xs font-medium uppercase tracking-widest text-accent"
                >
                  Resume ↗
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onOpenPalette();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1 font-mono text-xs text-muted hover:text-heading"
                >
                  <Command size={12} /> Search
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
