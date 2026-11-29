import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Command, Menu, X } from 'lucide-react';
import { EASE_EDITORIAL, SPRING_SNAPPY } from '../animations/presets.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar({ onOpenPalette }) {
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
    const onScroll = () => setScrolled(window.scrollY > 12);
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
    <header
      role="banner"
      className={`fixed inset-x-0 top-0 z-50 bg-header-glass transition-[border-color,box-shadow,background-color] duration-200 ${
        scrolled
          ? 'border-b border-[var(--color-border)] shadow-sm'
          : 'border-b border-[var(--color-border)]/60'
      }`}
    >
      {/* Top scroll progress indicator */}
      {!reduced && (
        <motion.div
          style={{ scaleX }}
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left bg-[var(--color-accent)]"
          aria-hidden="true"
        />
      )}

      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between px-6">
        {/* Custom editorial wordmark */}
        <Link
          to="/"
          className="font-display text-[1.2rem] font-bold tracking-[-0.04em] text-heading transition-opacity duration-150 hover:opacity-80"
          aria-label="Harshit Sharma — Home"
        >
          H<span className="text-accent">.</span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map(({ to, label }) => {
            const active = isNavActive(to);
            return (
              <Link
                key={to}
                to={to}
                className={`relative py-1 font-body text-sm transition-colors duration-150 ${
                  active
                    ? 'font-semibold text-heading'
                    : 'nav-hover-underline font-medium text-muted hover:text-heading'
                }`}
              >
                {label}
                {active && (
                  <motion.span
                    layoutId={reduced ? undefined : 'nav-active-pill'}
                    transition={SPRING_SNAPPY}
                    className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-[var(--color-accent)]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Quiet utility actions + subtle Resume text CTA */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            to="/resume"
            className={`text-xs font-mono uppercase tracking-[0.14em] transition-colors ${
              resumeActive ? 'text-accent font-medium' : 'text-muted hover:text-heading'
            }`}
          >
            Resume ↗
          </Link>

          <span className="h-3.5 w-px bg-[var(--color-border)]" aria-hidden="true" />

          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Quick navigation command palette (Ctrl+K)"
            title="Quick navigation (Ctrl+K)"
            className="inline-flex items-center gap-1 rounded-sm px-1.5 py-1 font-mono text-[11px] text-muted transition-colors hover:bg-[var(--color-bg-deep)] hover:text-heading"
          >
            <Command size={12} />
            <span>K</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center md:hidden">
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm text-muted hover:text-heading"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={19} /> : <Menu size={19} />}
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
            transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
            className="overflow-hidden border-b border-[var(--color-border)] bg-header-glass md:hidden"
          >
            <nav aria-label="Mobile primary" className="flex flex-col gap-3.5 px-6 pb-6 pt-4">
              {NAV_LINKS.map(({ to, label }, idx) => {
                const active = isNavActive(to);
                return (
                  <motion.div
                    key={to}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.035, duration: 0.18 }}
                  >
                    <Link
                      to={to}
                      onClick={() => setOpen(false)}
                      className={`block py-2.5 text-base ${
                        active ? 'font-semibold text-accent' : 'text-body hover:text-heading'
                      }`}
                    >
                      {label}
                    </Link>
                  </motion.div>
                );
              })}

              <div className="mt-2 flex items-center justify-between border-t border-[var(--color-border)] pt-4">
                <Link
                  to="/resume"
                  onClick={() => setOpen(false)}
                  className="font-mono text-xs uppercase tracking-widest text-accent"
                >
                  Resume ↗
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onOpenPalette();
                  }}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-muted hover:text-heading"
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
