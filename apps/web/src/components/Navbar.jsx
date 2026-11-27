import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { to: '/',           label: 'Home'       },
  { to: '/about',      label: 'About'      },
  { to: '/projects',   label: 'Projects'   },
  { to: '/experience', label: 'Experience' },
  { to: '/contact',    label: 'Contact'    },
];

export function Navbar() {
  const [open, setOpen]       = useState(false);
  const [scrolled, setScrolled] = useState(false);

  /* Track scroll for navbar background blur */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Close mobile menu on route change / resize */
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  /* Prevent body scroll while mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const linkClass = ({ isActive }) =>
    `text-sm transition-colors duration-150 ${
      isActive
        ? 'text-[#F8FAFC] font-medium'
        : 'text-[#94A3B8] hover:text-[#F8FAFC]'
    }`;

  return (
    <header
      role="banner"
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'border-b border-[#263244] bg-[#090D14]/90 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
        {/* Wordmark */}
        <Link
          to="/"
          className="font-display text-lg font-semibold tracking-tight text-[#F8FAFC] hover:text-[#60A5FA] transition-colors duration-150"
          aria-label="Harshit Sharma — Home"
        >
          H.
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === '/'} className={linkClass}>
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Resume CTA (desktop) */}
        <a
          href="/resume"
          className="hidden md:inline-flex items-center gap-2 btn-ghost text-xs font-mono tracking-widest uppercase"
        >
          Resume ↗
        </a>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="md:hidden p-2 text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          className="md:hidden border-t border-[#263244] bg-[#090D14] px-6 pb-8 pt-4"
        >
          <nav aria-label="Mobile primary" className="flex flex-col gap-5">
            {NAV_LINKS.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={linkClass}
                onClick={() => setOpen(false)}
              >
                {label}
              </NavLink>
            ))}
            <a
              href="/resume"
              className="mt-2 w-fit font-mono text-xs uppercase tracking-widest text-[#3B82F6] hover:text-[#60A5FA] transition-colors"
              onClick={() => setOpen(false)}
            >
              Resume ↗
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
