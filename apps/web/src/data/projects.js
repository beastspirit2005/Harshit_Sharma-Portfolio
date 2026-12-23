/**
 * Verified project, case-study, capability, and profile metadata.
 * Every technical claim, enum, threshold, and metric below was verified directly
 * against source files in Digital-Rakshak, GoalForge_Ai-, and GitHub REST API.
 */

export const SOCIAL = {
  github: 'https://github.com/beastspirit2005',
  linkedin: 'https://www.linkedin.com/in/harshit-sharma-802044373/',
  email: 'harshit2005sharma@gmail.com',
};

export const PERSON = {
  name: 'Harshit Sharma',
  title: 'Software Engineer',
  roles: ['Software Engineer', 'AI', 'Security'],
  heroHeadline: "Hi, I'm Harshit.",
  heroSubtitle: 'Building software that solves real problems.',
  tagline:
    'I work across software engineering, AI systems and cybersecurity — turning complex ideas into practical, reliable applications.',
  location: 'Jaipur, Rajasthan',
  university: 'Manipal University Jaipur',
  degree: 'B.Tech Computer Science & Engineering',
  educationPeriod: '2025–2029 (Expected)',
  coursework: [
    'Data Structures & Algorithms',
    'Object-Oriented Programming',
    'Database Management Systems',
    'Probability & Statistics',
    'Computational Mathematics',
  ],
  currentFocus: 'Digital Rakshak',
  resumeSummary:
    'Computer Science Engineering student at Manipal University Jaipur with hands-on project experience across full-stack development, AI-enabled applications, backend systems and database design.',
  resumeUrl: '/Harshit_Sharma_Resume.pdf',
  internship: {
    company: 'HKRM.Labs',
    role: 'Software Development Engineer (SDE) Intern',
    period: 'Present',
    mode: 'Remote',
    summary:
      'Contributing to full-stack product features, API integration, and maintainable service delivery.',
  },
};

export const LEADERSHIP = [
  {
    id: 'ieee-cs-muj',
    role: 'Technical Team — Junior Committee Member',
    organization: 'IEEE Computer Society, MUJ',
    period: 'Jan – Mar 2026',
    summary:
      'Supported technical-event execution and coordination for Venom and HackerzStreet 4.0.',
  },
];

export const DIGITAL_RAKSHAK_GALLERY = [
  {
    id: 'hero',
    label: 'Landing (Light)',
    title: 'Digital Rakshak Landing Overview (Light Mode)',
    caption:
      'Public landing page at rakshak-backend.vercel.app in light mode featuring the national advisory feed and India cyber-defense emblem.',
    src: '/assets/projects/digital-rakshak/hero.png',
    url: 'rakshak-backend.vercel.app',
  },
  {
    id: 'about',
    label: 'Architecture (Light)',
    title: 'Sovereign Intelligence & 11-Engine Core',
    caption:
      'Public /about overview in light mode highlighting citizen protection, data sovereignty, ecosystem collaboration, and the 11-Engine Threat Intelligence Core.',
    src: '/assets/projects/digital-rakshak/about.png',
    url: 'rakshak-backend.vercel.app/about',
  },
  {
    id: 'hero-dark',
    label: 'Landing (Dark)',
    title: 'Digital Rakshak Landing Overview (Dark Mode)',
    caption:
      'Public landing page at rakshak-backend.vercel.app in dark mode with the glowing India dot-map and shield centerpiece.',
    src: '/assets/projects/digital-rakshak/hero-dark.png',
    url: 'rakshak-backend.vercel.app',
  },
  {
    id: 'brand',
    label: 'Identity Emblem',
    title: 'Digital Rakshak Brand Identity',
    caption: 'Brand emblem from repository asset frontend/public/brand/og-image.png.',
    src: '/assets/projects/digital-rakshak-logo.png',
    url: 'github.com/beastspirit2005/Digital-Rakshak',
  },
];

export const GOALFORGE_GALLERY = [
  {
    id: 'landing',
    label: 'Landing & Overview',
    title: 'Workforce Intelligence & Execution Overview',
    caption:
      'Public landing overview highlighting hybrid cloud/local AI engine status and risk telemetry.',
    src: '/assets/projects/goalforge/landing.png',
    url: 'goal-forge-ai-lake.vercel.app',
  },
  {
    id: 'employee',
    label: 'Employee OKRs',
    title: 'Employee Workspace & Goal Tracking',
    caption:
      'Goal cascade, weekly milestone tracking, and AI coach goal refinement guidance.',
    src: '/assets/projects/goalforge/employee.png',
    url: 'goal-forge-ai-lake.vercel.app/employee',
  },
  {
    id: 'admin',
    label: 'Admin Analytics',
    title: 'Organization Performance Analytics',
    caption:
      'Department progress breakdowns and administrative governance views.',
    src: '/assets/projects/goalforge/admin.png',
    url: 'goal-forge-ai-lake.vercel.app/admin',
  },
  {
    id: 'health',
    label: 'System Health',
    title: 'Platform Health Telemetry Console',
    caption:
      'Database connectivity, process uptime, and resource telemetry protected by role-based access control.',
    src: '/assets/projects/goalforge/health.png',
    url: 'goal-forge-ai-lake.vercel.app/admin/health',
  },
  {
    id: 'architecture',
    label: 'System Diagram',
    title: 'GoalForge AI System Architecture Diagram',
    caption:
      'Documented flow across Next.js 16, FastAPI, PostgreSQL 16, Redis, and hybrid Gemini/Ollama AI.',
    src: '/assets/projects/goalforge/architecture.png',
    url: 'SYSTEM ARCHITECTURE.png',
  },
];

export const PROJECTS = [
  {
    id: 'digital-rakshak',
    featured: true,
    category: 'AI & Security',
    title: 'Digital Rakshak',
    tagline: 'AI-Powered Cyber Threat & Transaction Fraud Intelligence Platform',
    problemStatement:
      'Financial cyber fraud spans complaint intake, transaction scoring, and evidence custody in minutes—yet legacy workflows fragment them across disconnected systems.',
    homeSummary:
      'A collaborative fraud intelligence and FinGuard transaction-scoring platform combining multi-agent triage, adaptive friction gating, and a tamper-evident SHA-256 event ledger.',
    description:
      'Full-stack cyber threat intelligence and transaction fraud platform uniting citizen reporting, integrated FinGuard risk scoring, multi-agent RAIC orchestration, and a sequential SHA-256 evidence chain. Built by a 4-person team where I led backend architecture, FastAPI services, fraud lifecycle state management, and AI orchestration.',
    contribution:
      'Backend Architecture, AI Orchestration, Transaction Scoring & Cryptographic Ledger (Lead Backend Author · 276 commits)',
    teamSize: '4 Contributors (Harshit Sharma, Pranika, Diksha Chopra, Tanmay Sao)',
    status: 'Deployed (Sandbox Bank Mode)',
    repoMeta: {
      language: 'Python · TypeScript',
      stars: 3,
      lastUpdated: 'Nov 2026',
    },
    stack: [
      'FastAPI',
      'Next.js 16',
      'React 19',
      'PostgreSQL / Neon',
      'Neo4j AuraDB',
      'Redis Streams',
      'Groq LPU',
      'Ollama',
      'PyTorch / ONNX',
    ],
    homeHighlights: [
      'Sequential SHA-256 event hash chain & BSA 2023 Section 63(4) certificate payloads (subject to officer signoff)',
      'Integrated FinGuard 5-tier Adaptive Friction engine (APPROVE to HOLD_AND_INVESTIGATE) mapped to ISO 8583 codes',
      'Transactional Outbox durability via PostgreSQL FOR UPDATE SKIP LOCKED with Neo4j entity graph links',
    ],
    highlights: [
      'Sequential SHA-256 hash chain (FraudLifecycleEngine) with canonical serialization & BSA 2023 Sec 63(4) certificate payloads (subject to officer signoff)',
      'Integrated FinGuard 5-tier Adaptive Friction engine (backend/transaction/) mapped to ISO 8583 codes (00, 75, 05, 43)',
      '100% fraud recall and 0% false-positive blocks measured against static cutoff rules on an internal 5,000-tx synthetic benchmark',
      'RAIC multi-agent orchestrator (backend/raic/orchestrator.py) wired into case evaluation routes with legacy fallback',
      'Transactional Outbox worker claiming batches via FOR UPDATE SKIP LOCKED with 30s leases and exponential backoff',
    ],
    caveats: [
      'Bank escalation and switch webhooks run against MockBankReceiverStore / SandboxAdapter rather than live production CBS/NPCI rails',
      'PyTorch, ONNX Runtime (DistilBERT v2.0), EasyOCR, and sentence-transformers run in Docker mode only — excluded from Vercel serverless runtime due to bundle size limits',
      'KnowledgeAgent.retrieve_context() returns an empty stub on Vercel serverless where pgvector/local embeddings are absent; /api/v1/health mocks RuntimeRegistry status',
      'PII field encryption uses Python Fernet (AES-128-CBC + HMAC-SHA256) and SafeStringEncryptedType (AesEngine) with PBKDF2 key derivation from SECRET_KEY',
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
    category: 'Full-Stack & Product',
    title: 'GoalForge AI',
    tagline: 'AI-Powered OKR & Workforce Intelligence Platform',
    description:
      'Solo-built OKR and workforce management platform combining a Dual-Engine Hybrid AI coach (Google Gemini 2.5 cloud + browser-to-local Ollama via text/plain CORS bypass + heuristic fallback), mathematical workload/burnout risk gradients, and audited Super Admin identity impersonation.',
    contribution: 'Solo Author — Architecture, Backend API, AI Coaching & Frontend (219 commits)',
    teamSize: 'Solo Project (Harshit Sharma)',
    status: 'Deployed Live',
    repoMeta: {
      language: 'TypeScript · Python',
      stars: 1,
      lastUpdated: 'Aug 2026',
    },
    stack: [
      'Next.js 16',
      'React 19',
      'FastAPI',
      'PostgreSQL 16',
      'Redis',
      'Gemini 2.5',
      'Ollama',
    ],
    highlights: [
      'Dual-Engine Hybrid AI Coach: Gemini 2.5 cloud + local Ollama (12s client cooldown, BYOK) + deterministic heuristic fallback',
      'Audited Super Admin impersonation blocking writes via require_non_impersonated_user (HTTP 403) and recording HMAC-chained AuditLog entries',
      'Deterministic heuristic gradients (prediction_engine.py) for completion probability and workload pressure — zero opaque ML accuracy claims',
      'Target -> Manager Task -> Employee Goal -> Milestone progress synchronization across role-isolated routes',
    ],
    github: 'https://github.com/beastspirit2005/GoalForge_Ai-',
    live: 'https://goal-forge-ai-lake.vercel.app',
    caseStudy: '/projects/goalforge-ai',
    contributors: 1,
    previewImage: '/assets/projects/goalforge/landing.png',
    gallery: GOALFORGE_GALLERY,
  },
];

export const ENGINEERING_MAP_DOMAINS = [
  {
    id: 'ai',
    title: 'AI & Inference',
    summary:
      'Designing hybrid inference workflows combining structured cloud models (Gemini, Groq LPU) with local runtimes (Ollama, ONNX) and deterministic fallbacks.',
    tools: ['Python', 'PyTorch', 'ONNX', 'Gemini 2.5', 'Ollama'],
    projectName: 'Digital Rakshak & GoalForge AI',
    projectLink: '/projects/digital-rakshak',
    projectLinkLabel: 'See RAIC & ONNX architecture',
  },
  {
    id: 'security',
    title: 'Integrity & Risk',
    summary:
      'Implementing sequential SHA-256 hash chains, HMAC checkpoints, Fernet PII field protection, RBAC guards, and proportional transaction risk gating.',
    tools: ['SHA-256 Chains', 'HMAC-SHA256', 'Fernet PII', 'RBAC', 'Zod'],
    projectName: 'Digital Rakshak & GoalForge AI',
    projectLink: '/projects/digital-rakshak#cryptography',
    projectLinkLabel: 'Inspect SHA-256 ledger design',
  },
  {
    id: 'backend',
    title: 'Distributed Core',
    summary:
      'Building async APIs, relational + graph data models, PostgreSQL transactional outbox job claiming, and resilient backoff patterns.',
    tools: ['FastAPI', 'Express.js', 'PostgreSQL', 'Neo4j', 'Redis Streams'],
    projectName: 'Digital Rakshak',
    projectLink: '/projects/digital-rakshak#reliability',
    projectLinkLabel: 'Inspect Outbox durability',
  },
  {
    id: 'frontend',
    title: 'Product Delivery',
    summary:
      'Shipping responsive multi-role interfaces, editorial layouts, and monorepo SPA/API deployments across React, Next.js, and Vercel Services.',
    tools: ['React 19', 'Next.js 16', 'TypeScript', 'Tailwind CSS', 'Vercel Services'],
    projectName: 'GoalForge AI & Portfolio',
    projectLink: '/projects/goalforge-ai',
    projectLinkLabel: 'View GoalForge UI gallery',
  },
];

export const CAPABILITY_LEVELS = [
  {
    id: 'ai-inference',
    title: 'AI & Inference Pipelines',
    description:
      'Building AI-powered applications, multi-agent evaluation pipelines, and hybrid cloud/local model workflows.',
    tools: ['Python', 'PyTorch', 'ONNX', 'Gemini', 'Ollama', 'RAG'],
    evidenceLabel: 'Digital Rakshak & GoalForge AI',
    evidenceTo: '/projects',
  },
  {
    id: 'backend-systems',
    title: 'Backend & Distributed Systems',
    description:
      'Building type-validated REST APIs, event streams, relational/graph schemas, and durable asynchronous job processing.',
    tools: ['FastAPI', 'Express.js', 'PostgreSQL', 'Redis', 'Neo4j', 'SQLAlchemy'],
    evidenceLabel: 'Digital Rakshak Outbox & API Core',
    evidenceTo: '/projects/digital-rakshak#reliability',
  },
  {
    id: 'security-integrity',
    title: 'Security & Integrity Engineering',
    description:
      'Application security controls, sequential cryptographic hash chains, HMAC checkpoint signing, and RBAC enforcement.',
    tools: ['SHA-256', 'HMAC-SHA256', 'Fernet (AES-CBC)', 'RBAC', 'Rate Limiting'],
    evidenceLabel: 'Digital Rakshak Evidence Engine & GoalForge AuditLog',
    evidenceTo: '/projects/digital-rakshak#cryptography',
  },
  {
    id: 'frontend-infra',
    title: 'Frontend & Cloud Delivery',
    description:
      'Building responsive, accessible React and Next.js interfaces deployed cleanly alongside API services.',
    tools: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript', 'Docker', 'Vercel'],
    evidenceLabel: 'GoalForge Workspaces & Portfolio Monorepo',
    evidenceTo: '/projects/goalforge-ai',
  },
];

export const EXPLORING_THEMES = [
  {
    title: 'AI systems and model inference',
    detail:
      'Hybrid routing across cloud APIs, quantized local runtimes, and deterministic safety fallbacks.',
  },
  {
    title: 'Secure and reliable backend architecture',
    detail:
      'Tamper-evident audit chains, explicit failure states, and least-privilege access control.',
  },
  {
    title: 'Distributed systems and cloud deployment',
    detail:
      'Transactional outbox delivery, multi-service routing, and container-to-serverless trade-offs.',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'internshala-ai-selection',
    title: 'Artificial Intelligence (AI) Internship — Certificate of Selection',
    issuer: 'She Can Foundation / Internshala',
    date: 'Dec 2026',
    description:
      'Certificate of Selection for securing an Artificial Intelligence (AI) internship at She Can Foundation through Internshala (Certificate No: asvdzl736cc).',
    verifyUrl: 'https://internshala.com/student/certificate/348653996/7i4t4vvbxsl',
    image: '/assets/certs/internshala-she-can-ai.jpg',
    category: 'AI',
  },
  {
    id: 'google-ai',
    title: 'Google AI Professional Certificate',
    issuer: 'Google / Coursera',
    date: 'Jun 2026',
    courses: 7,
    description:
      '7-course professional certificate covering AI Fundamentals, Brainstorming & Planning, Research & Insights, Writing & Communicating, Content Creation, Data Analysis, and App Building.',
    verifyUrl: 'https://coursera.org/verify/professional-cert/GIZCSZ7UFF7C',
    image: '/assets/certs/google-ai.jpg',
    category: 'AI',
  },
  {
    id: 'nvidia-ml',
    title: 'NVIDIA: Fundamentals of Machine Learning',
    issuer: 'Whizlabs / Coursera',
    date: 'May 2026',
    description:
      'Foundational machine learning concepts authorized by Whizlabs and offered through Coursera, covering core ML algorithms and practical workflows.',
    verifyUrl: 'https://coursera.org/verify/8X0XLGM535WF',
    image: '/assets/certs/nvidia-ml.jpg',
    category: 'AI',
  },
  {
    id: 'ibm-python',
    title: 'Python for Data Science, AI & Development',
    issuer: 'IBM / Coursera',
    date: 'Jun 2026',
    description:
      'IBM-authorized course offered through Coursera covering Python programming for data science workflows, AI pipelines, and software development.',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/DJP21J549K4E',
    image: '/assets/certs/ibm-python.jpg',
    category: 'Python',
  },
  {
    id: 'oracle-db',
    title: 'Database Foundations — English',
    issuer: 'Oracle Academy',
    date: 'Nov 2026',
    description:
      'Award of Completion from Oracle Academy (via Manipal University Jaipur) for satisfactory completion of all Database Foundations coursework.',
    verifyUrl: null,
    image: '/assets/certs/oracle-db.jpg',
    category: 'Database',
  },
  {
    id: 'packt-oop',
    title: 'Python for OOP — The A to Z OOP Python Programming Course',
    issuer: 'Packt / Coursera',
    date: 'Jun 2026',
    description:
      'Course authorized by Packt and offered through Coursera covering object-oriented design patterns, classes, inheritance, and structured Python development.',
    verifyUrl: null,
    image: '/assets/certs/packt-oop.jpg',
    category: 'Python',
  },
];

export const HACKATHONS = [
  {
    id: 'sea-award-2026',
    title: 'Certificate of Student Excellence (SEA Award 2026)',
    issuer: 'Dept. of Computer Science & Engineering, Manipal University Jaipur',
    date: '2026',
    description:
      'Awarded by Dr. Neha Chaudhary (HoD, CSE) and Dr. C.S. Lamba (Associate Dean, School of CSE) in recognition of outstanding dedication, commitment, and exceptional achievement.',
    result: 'Award Recipient',
    image: '/assets/certs/sea-award-2026.jpg',
    category: 'Academic',
  },
  {
    id: 'iic-3-round1',
    title: 'International Innovation Challenge 3.0 (IIC-2026)',
    issuer: 'Dept. of IoT & Intelligent Systems, Manipal University Jaipur',
    date: 'Sep 2026',
    description:
      'An International Hackathon organized by the Dept. of IoT and Intelligent Systems, MUJ, in association with Dept. of Agriculture, Govt. of Rajasthan (September 8–9, 2026).',
    result: 'Cleared Round 1 — Certificate of Appreciation',
    team: 'Supreme',
    image: '/assets/certs/iic3-round1.jpg',
    category: 'Hackathon',
  },
  {
    id: 'iic-2-round2',
    title: 'International Innovation Challenge 2.0',
    issuer: 'Dept. of IoT & Intelligent Systems, Manipal University Jaipur',
    date: 'Sep 2025',
    description:
      'Recognized with a Certificate of Excellence for clearing Round 2 and advancing to Round 3 during September 08–09, 2025.',
    result: 'Cleared Round 2, Advanced to Round 3 — Certificate of Excellence',
    team: 'Code Thinkers',
    image: '/assets/certs/iic2-round2.png',
    category: 'Hackathon',
  },
  {
    id: 'iic-2-round1',
    title: 'International Innovation Challenge 2.0',
    issuer: 'Dept. of IoT & Intelligent Systems, Manipal University Jaipur',
    date: 'Sep 2025',
    description:
      'Recognized with a Certificate of Appreciation for clearing Round 1 and advancing to Round 2 during September 08–09, 2025.',
    result: 'Cleared Round 1, Advanced to Round 2 — Certificate of Appreciation',
    team: 'Code thinkers',
    image: '/assets/certs/iic2-round1.jpg',
    category: 'Hackathon',
  },
  {
    id: 'xypher-genesis5',
    title: 'Xypher Hackathon (Genesis 5.0, IEEE MUJ)',
    issuer: 'IEEE MUJ',
    date: 'Sep 2025',
    description:
      'Selected as one of the Top 15 teams in the Xypher hackathon, a Genesis 5.0 event hosted by IEEE Student Branch, Manipal University Jaipur (September 5–6, 2025).',
    result: 'Top 15 Teams — Certificate of Participation',
    team: 'Binary Brigade',
    image: '/assets/certs/xypher-genesis5.jpg',
    category: 'Hackathon',
  },
  {
    id: 'ai-hackathon-2',
    title: 'ET AI Hackathon 2.0',
    issuer: 'The Economic Times',
    date: 'Verified',
    description:
      'Certificate of Participation awarded for competing in ET AI Hackathon 2.0 and delivering an AI solution during the competition.',
    result: 'Certificate of Participation',
    image: '/assets/certs/ai-hackathon-2.png',
    category: 'Hackathon',
  },
];

export const SKILLS = {
  Languages: ['Python', 'C', 'C++', 'Java', 'SQL', 'JavaScript', 'TypeScript'],
  'AI / ML': ['PyTorch', 'TensorFlow', 'Keras', 'scikit-learn', 'Pandas', 'NumPy', 'OpenCV', 'Matplotlib', 'LLMs', 'RAG', 'ONNX'],
  Backend: ['FastAPI', 'Flask', 'Node.js', 'Express.js', 'PostgreSQL', 'MySQL', 'SQLite', 'Redis', 'Neo4j', 'REST APIs'],
  Frontend: ['React', 'Next.js', 'Tailwind CSS', 'HTML', 'CSS'],
  Infrastructure: ['Docker', 'Git', 'GitHub', 'Linux', 'Vercel', 'Ollama'],
};

export const MINDSET_STEPS = [
  {
    step: '01',
    title: 'UNDERSTAND',
    detail: 'Map domain constraints, failure modes, and explicit data contracts before writing code.',
  },
  {
    step: '02',
    title: 'BUILD',
    detail: 'Structure clean boundaries across API handlers, persistence models, and inference runtimes.',
  },
  {
    step: '03',
    title: 'BREAK',
    detail: 'Stress-test assumptions with tamper checks, boundary cases, and honest failure paths.',
  },
  {
    step: '04',
    title: 'IMPROVE',
    detail: 'Measure actual bottlenecks and refine without hiding engineering trade-offs.',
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
        'Distinct dashboards for Citizens (/citizen, /report), Police/Cyber Investigators (/police, /workbench/workspace/[case_number]), Bankers (/banker/transactions), and Admins (/admin/command-center).',
      highlights: [
        'Role-gated client routes and WebSocket live transaction stream console',
        'MapLibre spatial views and Cytoscape graph exploration for linked accounts',
      ],
    },
    {
      id: 'gateway',
      label: '02 · API Gateway & Security',
      title: 'FastAPI Async Core + Middleware Guards',
      files: 'backend/main.py · backend/api/v1/* · EnterpriseSecurityHeadersMiddleware',
      summary:
        '30+ versioned FastAPI routers guarded by HS256 JWT tokens, RBAC role checks, chunk-bounded upload streaming (64 KB chunks), and Fernet symmetric PII field encryption.',
      highlights: [
        'slowapi rate limiting & 30 MB RequestSizeLimitMiddleware protection',
        'WebhookNonceReplayCache preventing replay attacks on sandboxed callbacks',
      ],
    },
    {
      id: 'intelligence',
      label: '03 · AI & Fraud Decisioning',
      title: 'RAIC Orchestrator + Integrated FinGuard Engine',
      files: 'backend/raic/orchestrator.py · backend/transaction/*',
      summary:
        'Multi-agent RAIC pipeline coordinates classification and risk calibration across Vision, Whisper, and DistilBERT ONNX (Docker mode), while FinGuard evaluates rolling velocity features and Attack DNA patterns.',
      highlights: [
        'RAIC stages: ExecutionPlanner -> Engine -> EvidenceFusion -> Consensus -> Decision',
        'Fallback to deterministic heuristic classifiers on serverless deployments; /api/v1/health mocks RuntimeRegistry checks',
      ],
    },
    {
      id: 'integrity',
      label: '04 · Lifecycle & Cryptography',
      title: '8-Stage Fraud Lifecycle + Sequential SHA-256 Chain',
      files: 'backend/domain/services/fraud_lifecycle_engine.py · evidence_integrity_service.py',
      summary:
        'Every transition appends to a continuous sequential SHA-256 hash chain (H_n = SHA256(H_{n-1} || CanonicalEvent_n)) under schema DR-EVIDENCE-V2.3 and builds BSA 2023 Section 63(4) certificate payloads (admissibility subject to officer affidavit signoff).',
      highlights: [
        'HMAC-SHA256 signed EvidenceCheckpoint records carrying versioned key-ID metadata (DEFAULT_KEY_ID = KEY-V1)',
        'EvidenceAccessEvent append-only log tracking view/download/verify custody events',
      ],
    },
    {
      id: 'persistence',
      label: '05 · Persistence & Outbox',
      title: 'Neon PostgreSQL + Neo4j AuraDB + Redis Streams',
      files: 'backend/domain/services/outbox_worker.py · infrastructure/graph/neo4j_client.py',
      summary:
        'Transactional Outbox claims batches using PostgreSQL FOR UPDATE SKIP LOCKED with 30s leases and exponential backoff (±10% jitter, max 5 attempts before DEAD_LETTER).',
      highlights: [
        'Supports Vercel Cron sweeps (/api/v1/internal/outbox/sweep) and standalone daemon execution',
        'Sandboxed bank callbacks wired against MockBankReceiverStore (/api/v1/sandbox/bank)',
      ],
    },
  ],
  fraudLifecycleStages: [
    {
      stage: '01',
      code: 'FRAUD_REPORTED',
      actor: 'Citizen / API',
      detail: 'Submitted artifacts are SHA-256 hashed at ingestion and anchored to the case ledger.',
    },
    {
      stage: '02',
      code: 'TRANSACTION_IDENTIFIED',
      actor: 'FinGuard Engine',
      detail: 'Transaction attributes, velocity Z-scores, and beneficiary identifiers extracted and scored.',
    },
    {
      stage: '03',
      code: 'BANKS_RESOLVED',
      actor: 'BankRegistry',
      detail: 'Remitting and beneficiary institutions resolved through BankRoutingEngine.',
    },
    {
      stage: '04',
      code: 'ESCALATION_CREATED',
      actor: 'RAIC + Lifecycle',
      detail: 'Calibrated case risk score and dual-bank escalation notice payload constructed.',
    },
    {
      stage: '05',
      code: 'APPROVAL_EVALUATED',
      actor: 'ApprovalPolicy',
      detail: '3-tier policy verifies investigator authorization before notice dispatch.',
    },
    {
      stage: '06',
      code: 'NOTICE_DISPATCHED',
      actor: 'OutboxWorker',
      detail: 'Dispatched via FOR UPDATE SKIP LOCKED outbox worker into SandboxAdapter.',
    },
    {
      stage: '07',
      code: 'BANK_RESPONSE_RECEIVED',
      actor: 'Webhook Gateway',
      detail: 'Simulated bank response verified via HMAC-SHA256 signature & nonce replay cache.',
    },
    {
      stage: '08',
      code: 'FINANCIAL_STATUS_RECONCILED',
      actor: 'Audit Finalizer',
      detail: 'Final status recorded alongside structured BSA Section 63(4) certificate data.',
    },
  ],
  /* Exact thresholds & enum names verified directly from backend/transaction/friction_engine.py */
  frictionTiers: [
    {
      minScore: 0,
      maxScore: 19,
      tier: 'APPROVE',
      isoCode: '00',
      color: '#10B981',
      action: 'Instant authorization with zero customer friction (risk_score < 0.20).',
    },
    {
      minScore: 20,
      maxScore: 44,
      tier: 'APPROVE_AND_MONITOR',
      isoCode: '00',
      color: '#38BDF8',
      action: 'Allow execution while appending background audit telemetry (0.20–0.44).',
    },
    {
      minScore: 45,
      maxScore: 69,
      tier: 'STEP_UP_VERIFICATION',
      isoCode: '75',
      color: '#F59E0B',
      action:
        'Prompt OTP or biometric challenge rather than blocking; also triggered at High risk when confidence < 0.70 without device/DNA flags (0.45–0.69).',
    },
    {
      minScore: 70,
      maxScore: 87,
      tier: 'TEMPORARY_HOLD',
      isoCode: '05',
      color: '#FB923C',
      action: 'Place 15-minute transient escrow hold pending alert confirmation (0.70–0.87).',
    },
    {
      minScore: 88,
      maxScore: 100,
      tier: 'HOLD_AND_INVESTIGATE',
      isoCode: '43',
      color: '#EF4444',
      action: 'Hard block with cyber cell investigation case escalation (>= 0.88).',
    },
  ],
};
