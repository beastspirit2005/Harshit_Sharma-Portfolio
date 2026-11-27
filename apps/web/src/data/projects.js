/**
 * Verified project data only.
 * All technical facts sourced from repository source code during Phase 0 reconnaissance.
 * Do NOT add claims not verified against source code.
 */

export const PROJECTS = [
  {
    id: 'digital-rakshak',
    featured: true,
    title: 'Digital Rakshak',
    tagline: 'AI-Powered Cyber Threat & Transaction Fraud Intelligence Platform',
    description:
      'A full-stack fraud detection and threat intelligence platform combining multi-agent AI orchestration, multimodal document analysis, and a cryptographically verified fraud lifecycle engine. Built with 4 contributors across backend, frontend, and documentation.',
    stack: [
      'Next.js 16', 'React 19', 'FastAPI', 'PostgreSQL / Neon',
      'Neo4j AuraDB', 'Redis Streams', 'Supabase', 'Groq LPU', 'Ollama', 'PyTorch / ONNX',
    ],
    highlights: [
      '8-stage FraudLifecycleEngine with SHA-256 Merkle hash chain for evidence integrity',
      'RAIC multi-agent orchestrator (backend/raic/orchestrator.py) — live in production',
      'Multi-task DistilBERT ONNX v2.0 — 94–95% detection confidence (GitHub Release v2.0.0-model)',
      'Transactional Outbox Pattern with FOR UPDATE SKIP LOCKED + exponential backoff',
      '5-tier Adaptive Friction gating — 100% fraud recall / 0 false positives on 5 000-tx benchmark',
      'FinGuard integration for financial safety checks',
    ],
    caveats: [
      'Bank integrations run against MockBankReceiverStore (sandboxed, not live)',
      'PyTorch/ONNX inference only in Docker mode — excluded from Vercel serverless runtime',
      'KnowledgeBase RAG (KnowledgeAgent.retrieve_context) returns stub on serverless',
    ],
    github: 'https://github.com/beastspirit2005/Digital-Rakshak',
    live: 'https://rakshak-backend.vercel.app',
    contributors: 4,
    // logo available in public/assets/projects/ after copy step
    logo: '/assets/projects/digital-rakshak-logo.png',
  },
  {
    id: 'goalforge-ai',
    featured: false,
    title: 'GoalForge AI',
    tagline: 'AI-Powered OKR & Workforce Intelligence Platform',
    description:
      'A solo-built platform for goal tracking, OKR management and AI-driven workforce insights. Features a dual-engine hybrid AI (Gemini 2.5 cloud + local Ollama with heuristic fallback) and a Super Admin identity layer with write-block protection.',
    stack: [
      'Next.js 16', 'React 19', 'FastAPI', 'PostgreSQL 16', 'Gemini 2.5', 'Ollama',
    ],
    highlights: [
      'Dual-engine hybrid AI — Gemini 2.5 cloud + local Ollama + heuristic fallback',
      'Super Admin identity impersonation with write-block protection',
      'Full OKR lifecycle management with AI-generated goal suggestions',
    ],
    github: 'https://github.com/beastspirit2005/GoalForge_Ai-',
    live: 'https://goal-forge-ai-lake.vercel.app',
    contributors: 1, // "Built by Harshit Sharma" per README footer
    // screenshots available in public/assets/projects/goalforge/
    screenshots: [
      '/assets/projects/goalforge/ss1.png',
      '/assets/projects/goalforge/ss2.png',
      '/assets/projects/goalforge/ss3.png',
    ],
  },
];

export const SOCIAL = {
  github: 'https://github.com/beastspirit2005',
  linkedin: 'https://www.linkedin.com/in/harshit-sharma-200624280/',
  email: 'harshit2005sharma@gmail.com',
};

export const PERSON = {
  name: 'Harshit Sharma',
  title: 'Software Engineer',
  roles: ['AI · Backend · Full-Stack'],
  tagline: 'Building practical software solutions at the intersection of AI, security and engineering.',
  university: 'Manipal University Jaipur',
  degree: 'B.Tech Computer Science & Engineering',
  // Graduation year not verified — omit until confirmed
  currentFocus: 'Digital Rakshak',
  internship: {
    company: 'HKRM.Labs',
    role: 'Software Development Engineer Intern',
    period: 'Present', // end date not verified
  },
};

/** Verified technical skills from README + project source files. */
export const SKILLS = {
  Languages:    ['Python', 'C', 'C++', 'Java', 'SQL', 'JavaScript', 'TypeScript'],
  'AI / ML':    ['PyTorch', 'TensorFlow', 'Keras', 'scikit-learn', 'LLMs', 'RAG', 'Computer Vision', 'ONNX'],
  Backend:      ['FastAPI', 'Flask', 'Node.js', 'Express', 'PostgreSQL', 'Redis', 'REST APIs'],
  Frontend:     ['React', 'Next.js', 'Tailwind CSS', 'HTML', 'CSS'],
  Infrastructure: ['Docker', 'Git', 'GitHub', 'Linux', 'Vercel', 'Ollama'],
};
