import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Command, Menu, Moon, Sun, X } from 'lucide-react';
import { EASE_EDITORIAL } from '../animations/presets.js';
import { useTheme } from '../hooks/useTheme.jsx';

const NAV_LINKS = [
  { to: '/',           label: 'Home'       },
  { to: '/about',      label: 'About'      },
  { to: '/projects',   label: 'Projects'   },
  { to: '/experience', label: 'Experience' },
  { to: '/contact',    label: 'Contact'    },
];

export function Navbar({ onOpenPalette }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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

  return (
    <header
      role="banner"
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-header-glass border-b border-[var(--color-border)] shadow-md'
          : 'bg-header-glass border-b border-transparent'
      }`}
    >
      {/* Top scroll progress indicator */}
      <motion.div
        style={{ scaleX }}
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left bg-[var(--color-accent)]"
        aria-hidden="true"
      />

      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
        {/* Wordmark */}
        <Link
          to="/"
          className="group flex items-center gap-2 font-display text-lg font-bold tracking-tight text-heading"
          aria-label="Harshit Sharma — Home"
        >
          <span className="transition-colors duration-150 group-hover:text-accent">H</span>
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
        </Link>

        {/* Desktop navigation with animated layoutId indicator */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map(({ to, label }) => {
            const active = isNavActive(to);
            return (
              <Link
                key={to}
                to={to}
                className={`relative py-1 text-sm transition-colors duration-150 ${
                  active
                    ? 'font-medium text-heading'
                    : 'text-muted hover:text-heading'
                }`}
              >
                {label}
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-[var(--color-accent)]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop utility actions: Cmd+K, Theme Toggle, Resume */}
        <div className="hidden md:flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette (Ctrl+K)"
            className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1.5 font-mono text-[11px] text-muted transition-colors hover:border-[var(--color-accent)] hover:text-heading"
          >
            <Command size={12} />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to midnight slate'}
            className="inline-flex items-center justify-center rounded-sm border border-[var(--color-border)] bg-[var(--color-surface)] p-1.5 text-muted transition-colors hover:border-[var(--color-accent)] hover:text-heading"
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <Link
            to="/resume"
            className="btn-ghost !py-1.5 !px-3.5 text-xs font-mono uppercase tracking-widest"
          >
            Resume ↗
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="rounded-sm border border-[var(--color-border)] bg-[var(--color-surface)] p-2 text-muted hover:text-heading"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="rounded-sm border border-[var(--color-border)] bg-[var(--color-surface)] p-2 text-muted hover:text-heading"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Animated mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
            className="overflow-hidden border-b border-[var(--color-border)] bg-header-glass md:hidden"
          >
            <nav aria-label="Mobile primary" className="flex flex-col gap-4 px-6 pb-6 pt-4">
              {NAV_LINKS.map(({ to, label }, idx) => {
                const active = isNavActive(to);
                return (
                  <motion.div
                    key={to}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.2 }}
                  >
                    <Link
                      to={to}
                      onClick={() => setOpen(false)}
                      className={`block py-1 text-base ${
                        active ? 'font-semibold text-accent' : 'text-body hover:text-heading'
                      }`}
                    >
                      {label}
                    </Link>
                  </motion.div>
                );
              })}

              <div className="mt-2 flex items-center gap-3 border-t border-[var(--color-border)] pt-4">
                <Link
                  to="/resume"
                  onClick={() => setOpen(false)}
                  className="btn-primary !py-2 !px-4 text-xs font-mono uppercase tracking-wider"
                >
                  Resume ↗
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onOpenPalette();
                  }}
                  className="btn-ghost !py-2 !px-3 text-xs font-mono"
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
