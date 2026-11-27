import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AppLayout } from './layouts/AppLayout.jsx';

/* Lazy-load every page for smaller initial bundle */
const HomePage      = lazy(() => import('./pages/HomePage.jsx').then((m) => ({ default: m.HomePage })));
const AboutPage     = lazy(() => import('./pages/AboutPage.jsx').then((m) => ({ default: m.AboutPage })));
const ProjectsPage  = lazy(() => import('./pages/ProjectsPage.jsx').then((m) => ({ default: m.ProjectsPage })));
const ExperiencePage = lazy(() => import('./pages/ExperiencePage.jsx').then((m) => ({ default: m.ExperiencePage })));
const ResumePage    = lazy(() => import('./pages/ResumePage.jsx').then((m) => ({ default: m.ResumePage })));
const ContactPage   = lazy(() => import('./pages/ContactPage.jsx').then((m) => ({ default: m.ContactPage })));
const NotFoundPage  = lazy(() => import('./pages/NotFoundPage.jsx').then((m) => ({ default: m.NotFoundPage })));

/** Minimal inline fallback — avoids layout shift while chunks load */
function PageFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <span className="font-mono text-xs text-[#263244] animate-pulse">Loading…</span>
    </div>
  );
}

export default function App() {
  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/"           element={<HomePage />} />
          <Route path="/about"      element={<AboutPage />} />
          <Route path="/projects"   element={<ProjectsPage />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/resume"     element={<ResumePage />} />
          <Route path="/contact"    element={<ContactPage />} />
          <Route path="*"           element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
