import { useEffect, useState } from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Navbar } from '../components/Navbar.jsx';
import { Footer } from '../components/Footer.jsx';
import { Backdrop } from '../components/Backdrop.jsx';
import { CommandPalette } from '../components/CommandPalette.jsx';
import { TerminalDrawer } from '../components/TerminalDrawer.jsx';
import { pageVariants } from '../animations/presets.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const t = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
      return () => clearTimeout(t);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

export function AppLayout() {
  const location = useLocation();
  const outlet = useOutlet();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const reduced = useReducedMotion();

  /* Global Cmd+K / Ctrl+K (palette) & Ctrl+J (terminal) shortcuts */
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen(false);
        setPaletteOpen((prev) => !prev);
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'j') {
        e.preventDefault();
        setPaletteOpen(false);
        setTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col bg-canvas text-body">
      <Backdrop />
      <ScrollToTop />
      <Navbar
        onOpenPalette={() => setPaletteOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
      />
      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenTerminal={() => setTerminalOpen(true)}
      />
      <TerminalDrawer
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />

      <main id="main-content" className="relative z-10 flex-1 pt-20 sm:pt-24">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            variants={reduced ? undefined : pageVariants}
            initial={reduced ? false : 'initial'}
            animate="animate"
            exit={reduced ? undefined : 'exit'}
          >
            {outlet}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onOpenTerminal={() => setTerminalOpen(true)} />
    </div>
  );
}
