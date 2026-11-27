import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { AppLayout } from './layouts/AppLayout.jsx';
import { ThemeProvider } from './hooks/useTheme.jsx';

/* Lazy-load every page for optimal chunk splitting */
const HomePage = lazy(() =>
  import('./pages/HomePage.jsx').then((m) => ({ default: m.HomePage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage.jsx').then((m) => ({ default: m.AboutPage }))
);
const ProjectsPage = lazy(() =>
  import('./pages/ProjectsPage.jsx').then((m) => ({ default: m.ProjectsPage }))
);
const DigitalRakshakCaseStudy = lazy(() =>
  import('./pages/DigitalRakshakCaseStudy.jsx').then((m) => ({
    default: m.DigitalRakshakCaseStudy,
  }))
);
const ExperiencePage = lazy(() =>
  import('./pages/ExperiencePage.jsx').then((m) => ({ default: m.ExperiencePage }))
);
const ResumePage = lazy(() =>
  import('./pages/ResumePage.jsx').then((m) => ({ default: m.ResumePage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage.jsx').then((m) => ({ default: m.ContactPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage.jsx').then((m) => ({ default: m.NotFoundPage }))
);

function PageFallback() {
  return (
    <div className="flex min-h-[55vh] items-center justify-center">
      <div className="flex items-center gap-3 font-mono text-xs text-muted">
        <span className="h-2 w-2 rounded-full bg-[var(--color-accent)] animate-pulse" />
        Loading view…
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route element={<AppLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/digital-rakshak" element={<DigitalRakshakCaseStudy />} />
              <Route path="/experience" element={<ExperiencePage />} />
              <Route path="/resume" element={<ResumePage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </Suspense>
      </MotionConfig>
    </ThemeProvider>
  );
}
