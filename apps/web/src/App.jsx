import { createContext, lazy, Suspense, useCallback, useContext, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { AppLayout } from './layouts/AppLayout.jsx';
import { Preloader } from './components/Preloader.jsx';

export const IntroContext = createContext({ introReady: true });
export const useIntroReady = () => useContext(IntroContext).introReady;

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
const GoalForgeCaseStudy = lazy(() =>
  import('./pages/GoalForgeCaseStudy.jsx').then((m) => ({
    default: m.GoalForgeCaseStudy,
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
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
      <div className="font-display text-2xl font-extrabold tracking-[-0.04em] text-heading">
        H<span className="text-accent">.</span>
      </div>
      <div className="h-[2px] w-24 overflow-hidden rounded-full bg-[var(--color-border)]">
        <div className="h-full w-1/2 animate-pulse rounded-full bg-[var(--color-accent)]" />
      </div>
    </div>
  );
}

export default function App() {
  const [introReady, setIntroReady] = useState(() => {
    if (typeof window === 'undefined') return true;
    try {
      return Boolean(sessionStorage.getItem('harshit_preloader_seen'));
    } catch {
      return true;
    }
  });

  const handleIntroComplete = useCallback(() => setIntroReady(true), []);

  return (
    <MotionConfig reducedMotion="user">
      <IntroContext.Provider value={{ introReady }}>
        <Preloader onComplete={handleIntroComplete} />
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route element={<AppLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/digital-rakshak" element={<DigitalRakshakCaseStudy />} />
              <Route path="/projects/goalforge-ai" element={<GoalForgeCaseStudy />} />
              <Route path="/experience" element={<ExperiencePage />} />
              <Route path="/resume" element={<ResumePage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </Suspense>
      </IntroContext.Provider>
    </MotionConfig>
  );
}
