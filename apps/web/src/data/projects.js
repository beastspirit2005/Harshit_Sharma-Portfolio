/**
 * Verified project, case-study, and profile data only.
 * All technical facts sourced from inspected repositories during Phase 0.
 */

export const SOCIAL = {
  github: 'https://github.com/beastspirit2005',
  linkedin: 'https://www.linkedin.com/in/harshit-sharma-802044373/',
  email: 'harshit2005sharma@gmail.com',
};

export const PERSON = {
  name: 'Harshit Sharma',
  title: 'Software Engineer',
  roles: ['AI · Backend · Full-Stack'],
  tagline:
    'Building practical software solutions at the intersection of AI, security and engineering.',
  university: 'Manipal University Jaipur',
  degree: 'B.Tech Computer Science & Engineering',
  currentFocus: 'Digital Rakshak',
  internship: {
    company: 'HKRM.Labs',
    role: 'Software Development Engineer Intern',
    period: 'Present',
  },
};

export const DIGITAL_RAKSHAK_GALLERY = [
  {
    id: 'hero',
    title: 'Live Threat Command Panel & Landing',
    caption: 'Live deployment at rakshak-backend.vercel.app — Multi-device Threat Command Panel mockup',
    src: '/assets/projects/digital-rakshak/hero.png',
    url: 'rakshak-backend.vercel.app',
  },
  {
    id: 'about',
    title: 'Sovereign Intelligence Architecture Overview',
    caption: 'Live deployment at rakshak-backend.vercel.app/about — Citizen, Sovereignty & Bank pillars',
    src: '/assets/projects/digital-rakshak/about.png',
    url: 'rakshak-backend.vercel.app/about',
  },
  {
    id: 'brand',
    title: 'Digital Rakshak Identity Emblem',
    caption: 'Verified brand emblem from frontend/public/brand/og-image.png',
    src: '/assets/projects/digital-rakshak-logo.png',
    url: 'github.com/beastspirit2005/Digital-Rakshak',
  },
];

export const GOALFORGE_GALLERY = [
  {
    id: 'landing',
    title: 'Workforce Intelligence & Risk Overview',
    caption: 'Dual-engine Hybrid AI status, risk distribution charts, and execution snapshot',
    src: '/assets/projects/goalforge/landing.png',
    url: 'goal-forge-ai-lake.vercel.app',
  },
  {
    id: 'employee',
    title: 'Employee OKR Workspace',
    caption: 'Onboarding goals, milestone breakdown, and AI coach prompt insights',
    src: '/assets/projects/goalforge/employee.png',
    url: 'goal-forge-ai-lake.vercel.app/employee',
  },
  {
    id: 'admin',
    title: 'Organization Performance Analytics',
    caption: 'Department telemetry, goal completion tracking, and administrative overview',
    src: '/assets/projects/goalforge/admin.png',
    url: 'goal-forge-ai-lake.vercel.app/admin',
  },
  {
    id: 'health',
    title: 'Platform Health Telemetry Console',
    caption: 'Live database integrity, CPU, memory telemetry (psutil) protected by RBAC',
    src: '/assets/projects/goalforge/health.png',
    url: 'goal-forge-ai-lake.vercel.app/admin/health',
  },
  {
    id: 'architecture',
    title: 'Full System Architecture Diagram',
    caption: 'Next.js 16 + FastAPI + PostgreSQL 16 + Redis + Hybrid Gemini/Ollama pipeline',
    src: '/assets/projects/goalforge/architecture.png',
    url: 'SYSTEM ARCHITECTURE.png',
  },
];

export const PROJECTS = [
  {
    id: 'digital-rakshak',
    featured: true,
    title: 'Digital Rakshak',
    tagline: 'AI-Powered Cyber Threat & Transaction Fraud Intelligence Platform',
    description:
      'A full-stack fraud detection and threat intelligence platform combining multi-agent AI orchestration, multimodal document analysis, integrated FinGuard transaction scoring, and a cryptographically verified fraud lifecycle engine. Built with 4 contributors across backend, frontend, and documentation.',
    stack: [
      'Next.js 16',
      'React 19',
      'FastAPI',
      'PostgreSQL / Neon',
      'Neo4j AuraDB',
      'Redis Streams',
      'Supabase',
      'Groq LPU',
      'Ollama',
      'PyTorch / ONNX',
    ],
    highlights: [
      '8-stage FraudLifecycleEngine with SHA-256 Merkle hash chain & BSA Section 63(4) certificates',
      'RAIC multi-agent orchestrator (backend/raic/orchestrator.py) — live in production case routes',
      'Multi-task DistilBERT ONNX v2.0 — 94–95% detection confidence (Release v2.0.0-model)',
      'Transactional Outbox Pattern with FOR UPDATE SKIP LOCKED, 30s leases & exponential backoff',
      '5-tier Adaptive Friction + integrated FinGuard engine — 100% recall / 0 FP on 5,000-tx synthetic benchmark',
    ],
    caveats: [
      'Bank integrations run against MockBankReceiverStore / SandboxAdapter (not live production bank CBS)',
      'PyTorch/ONNX, EasyOCR & sentence-transformers run in Docker mode — excluded from Vercel serverless bundle limits',
      'KnowledgeAgent.retrieve_context() returns empty context stub in serverless mode',
    ],
    github: 'https://github.com/beastspirit2005/Digital-Rakshak',
    live: 'https://rakshak-backend.vercel.app',
    caseStudy: '/projects/digital-rakshak',
    contributors: 4,
    previewImage: '/assets/projects/digital-rakshak/hero.png',
    gallery: DIGITAL_RAKSHAK_GALLERY,
  },
  {
    id: 'goalforge-ai',
    featured: false,
    title: 'GoalForge AI',
    tagline: 'AI-Powered OKR & Workforce Intelligence Platform',
    description:
      'Solo-built enterprise OKR and workforce intelligence platform featuring a Dual-Engine Hybrid AI (Google Gemini 2.5 cloud + browser-to-local Ollama via text/plain CORS bypass + heuristic fallback), explainable auto-assignment, burnout prediction, and audited Super Admin identity impersonation.',
    stack: ['Next.js 16', 'React 19', 'FastAPI', 'PostgreSQL 16', 'Redis', 'Gemini 2.5', 'Ollama'],
    highlights: [
      'Dual-engine Hybrid AI — Gemini 2.5 cloud + local Ollama (12s cooldown, BYOK) + heuristic fallback',
      'Audited Super Admin identity impersonation with automatic write-operation blocking',
      'Separate JWT_SECRET_KEY & AUDIT_HMAC_KEY with timing-safe hmac.compare_digest checks',
      'Cascading Organization Targets -> Manager Tasks -> Employee Goals -> Milestones sync',
    ],
    github: 'https://github.com/beastspirit2005/GoalForge_Ai-',
    live: 'https://goal-forge-ai-lake.vercel.app',
    contributors: 1,
    previewImage: '/assets/projects/goalforge/landing.png',
    gallery: GOALFORGE_GALLERY,
  },
];

export const SKILLS = {
  Languages: ['Python', 'C', 'C++', 'Java', 'SQL', 'JavaScript', 'TypeScript'],
  'AI / ML': ['PyTorch', 'TensorFlow', 'Keras', 'scikit-learn', 'LLMs', 'RAG', 'Computer Vision', 'ONNX'],
  Backend: ['FastAPI', 'Flask', 'Node.js', 'Express', 'PostgreSQL', 'Redis', 'REST APIs'],
  Frontend: ['React', 'Next.js', 'Tailwind CSS', 'HTML', 'CSS'],
  Infrastructure: ['Docker', 'Git', 'GitHub', 'Linux', 'Vercel', 'Ollama'],
};

export const CAPABILITY_DOMAINS = [
  {
    id: 'ai-ml',
    title: 'AI & Inference Pipelines',
    summary: 'Multi-agent orchestration, ONNX edge models, cloud-local hybrid routing, and structured verification.',
    items: ['PyTorch', 'ONNX', 'Gemini 2.5', 'Groq LPU', 'Ollama', 'RAG'],
    projectRef: 'RAIC Orchestrator · DistilBERT v2.0',
  },
  {
    id: 'backend',
    title: 'Backend & Distributed Systems',
    summary: 'Async FastAPI & Express services, relational + graph persistence, outbox queues, and deterministic retries.',
    items: ['FastAPI', 'Node.js / Express', 'PostgreSQL', 'Neo4j', 'Redis Streams', 'SQLAlchemy'],
    projectRef: 'Transactional Outbox · Skip Locked',
  },
  {
    id: 'security',
    title: 'Security & Integrity Engineering',
    summary: 'Cryptographic hash chaining, HMAC key rotation, strict RBAC isolation, and transaction risk scoring.',
    items: ['SHA-256 Chains', 'HMAC-SHA256', 'AES-256 PII', 'RBAC', 'Adaptive Friction', 'Rate Limiting'],
    projectRef: 'EvidenceIntegrityService · BSA 63(4)',
  },
  {
    id: 'frontend',
    title: 'Frontend & Cloud Delivery',
    summary: 'Responsive React/Next.js interfaces, real-time analytics dashboards, and monorepo edge deployments.',
    items: ['React 19', 'Next.js 16', 'Tailwind CSS', 'TypeScript', 'Docker', 'Vercel Services'],
    projectRef: 'Multi-Persona Dashboards · SSR + SPA',
  },
];

export const MINDSET_STEPS = [
  {
    step: '01',
    title: 'UNDERSTAND',
    detail: 'Map domain constraints, failure modes, and data contracts before writing code.',
  },
  {
    step: '02',
    title: 'BUILD',
    detail: 'Implement explicit, modular boundaries across API, data, and ML runtimes.',
  },
  {
    step: '03',
    title: 'BREAK',
    detail: 'Stress-test assumptions with tamper checks, timeouts, and edge-case inputs.',
  },
  {
    step: '04',
    title: 'IMPROVE',
    detail: 'Measure bottlenecks, tighten observability, and iterate with honest benchmarks.',
  },
];

export const DIGITAL_RAKSHAK_CASE_STUDY = {
  architectureLayers: [
    {
      id: 'client',
      label: '01 · Client & Personas',
      title: 'Next.js 16 + React 19 Multi-Persona UI',
      files: 'frontend/src/app/(dashboard)/* · zustand · maplibre-gl · cytoscape',
      summary:
        'Distinct views for Citizens (/citizen, /report), Cyber Investigators (/police, /workbench/workspace/[case_number]), Bankers (/banker/transactions), and Admins (/admin/command-center).',
      highlights: [
        'Role-isolated routing & WebSocket live transaction stream viewer',
        'Interactive geospatial victim cluster maps & Neo4j network graphs',
      ],
    },
    {
      id: 'gateway',
      label: '02 · API Gateway & Security',
      title: 'FastAPI Async Core + Middleware Guards',
      files: 'backend/main.py · backend/api/v1/* · EnterpriseSecurityHeadersMiddleware',
      summary:
        '30+ versioned FastAPI routers protected by HS256 JWT (iss: "digital-rakshak"), RBAC roles, chunk-bounded upload streaming (64KB chunks), and AES-256 Fernet PII encryption.',
      highlights: [
        'slowapi rate limiting & 30MB RequestSizeLimitMiddleware',
        'WebhookNonceReplayCache preventing HMAC callback replay attacks',
      ],
    },
    {
      id: 'intelligence',
      label: '03 · AI & Fraud Decisioning',
      title: 'RAIC Orchestrator + FinGuard Scoring Engine',
      files: 'backend/raic/orchestrator.py · backend/transaction/*',
      summary:
        'Multi-agent RAIC pipeline fuses evidence from Vision, Whisper, and DistilBERT ONNX models while FinGuard computes rolling velocity Z-scores and Attack DNA pattern matches.',
      highlights: [
        'RAIC stages: ExecutionPlanner -> Engine -> EvidenceFusion -> Consensus -> Decision',
        '100% fraud recall & 0 false positives on internal 5,000-transaction synthetic suite',
      ],
    },
    {
      id: 'integrity',
      label: '04 · Lifecycle & Cryptography',
      title: '8-Stage Fraud Lifecycle + SHA-256 Evidence Chain',
      files: 'backend/domain/services/fraud_lifecycle_engine.py · evidence_integrity_service.py',
      summary:
        'Every state transition chains H_n = SHA256(H_{n-1} || payload) using canonical serialization (DR-EVIDENCE-V2.3) and generates verifiable Section 63(4) BSA 2023 certificates.',
      highlights: [
        'HMAC-SHA256 signed EvidenceCheckpoint records supporting signing_key_id rotation',
        'EvidenceAccessEvent audit log for chain-of-custody verification',
      ],
    },
    {
      id: 'persistence',
      label: '05 · Persistence & Outbox',
      title: 'Neon PostgreSQL + Neo4j AuraDB + Redis Streams',
      files: 'backend/domain/services/outbox_worker.py · infrastructure/graph/neo4j_client.py',
      summary:
        'Transactional Outbox claims events via FOR UPDATE SKIP LOCKED with 30s leases and exponential backoff (±10% jitter, max 5 retries before DEAD_LETTER).',
      highlights: [
        'Dual-mode execution via Vercel Cron sweep + standalone outbox_worker_daemon.py',
        'Sandboxed bank callbacks wired against MockBankReceiverStore',
      ],
    },
  ],
  fraudLifecycleStages: [
    {
      stage: '01',
      code: 'FRAUD_REPORTED',
      actor: 'Citizen / API',
      detail: 'Raw artifacts hashed at ingestion and anchored into canonical DR-EVIDENCE-V2.3.',
    },
    {
      stage: '02',
      code: 'TRANSACTION_IDENTIFIED',
      actor: 'FinGuard Engine',
      detail: 'UTR, velocity Z-scores, and beneficiary account identifiers extracted and linked.',
    },
    {
      stage: '03',
      code: 'BANKS_RESOLVED',
      actor: 'BankRegistry',
      detail: 'Remitting and beneficiary institutions resolved via BankRoutingEngine.',
    },
    {
      stage: '04',
      code: 'ESCALATION_CREATED',
      actor: 'RAIC + Lifecycle',
      detail: 'Case risk score calibrated and dual-bank escalation payload constructed.',
    },
    {
      stage: '05',
      code: 'APPROVAL_EVALUATED',
      actor: 'ApprovalPolicy',
      detail: '3-tier policy checks investigator authorization thresholds before dispatch.',
    },
    {
      stage: '06',
      code: 'NOTICE_DISPATCHED',
      actor: 'OutboxWorker',
      detail: 'Dispatched reliably via FOR UPDATE SKIP LOCKED transactional outbox + SandboxAdapter.',
    },
    {
      stage: '07',
      code: 'BANK_RESPONSE_RECEIVED',
      actor: 'Webhook Gateway',
      detail: 'HMAC-SHA256 callback validated through WebhookNonceReplayCache.',
    },
    {
      stage: '08',
      code: 'FINANCIAL_STATUS_RECONCILED',
      actor: 'Audit Finalizer',
      detail: 'Final state committed with Section 63(4) BSA 2023 evidence certificate.',
    },
  ],
  frictionTiers: [
    {
      minScore: 0,
      maxScore: 24,
      tier: 'APPROVE',
      isoCode: '00',
      color: '#10B981',
      action: 'Standard silent authorization with normal telemetry logging.',
    },
    {
      minScore: 25,
      maxScore: 44,
      tier: 'APPROVE_AND_MONITOR',
      isoCode: '00',
      color: '#38BDF8',
      action: 'Allow settlement while flagging account in Redis Streams watch window.',
    },
    {
      minScore: 45,
      maxScore: 69,
      tier: 'STEP_UP_CHALLENGE',
      isoCode: '75',
      color: '#F59E0B',
      action: 'Trigger interactive verification challenge before completing transfer.',
    },
    {
      minScore: 70,
      maxScore: 84,
      tier: 'TEMPORARY_HOLD',
      isoCode: '05',
      color: '#FB923C',
      action: 'Place transient hold pending automated RAIC & Neo4j ring correlation.',
    },
    {
      minScore: 85,
      maxScore: 100,
      tier: 'HOLD_AND_INVESTIGATE',
      isoCode: '43',
      color: '#EF4444',
      action: 'Hard block with investigator workbench ticket + freeze escalation queued.',
    },
  ],
};
