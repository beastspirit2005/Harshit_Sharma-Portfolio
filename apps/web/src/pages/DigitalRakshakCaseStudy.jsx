import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Github,
  Lock,
  ShieldCheck,
  SlidersHorizontal,
  Users,
} from 'lucide-react';
import { EASE_EDITORIAL } from '../animations/presets.js';
import { DIGITAL_RAKSHAK_CASE_STUDY, DIGITAL_RAKSHAK_GALLERY, PROJECTS } from '../data/projects.js';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { Reveal } from '../components/Reveal.jsx';
import { SpotlightCard } from '../components/SpotlightCard.jsx';
import { BrowserFrame } from '../components/BrowserFrame.jsx';
import { Lightbox } from '../components/Lightbox.jsx';
import { SectionMinimap } from '../components/SectionMinimap.jsx';
import { CaseStudyFooterNav } from '../components/CaseStudyFooterNav.jsx';

const TOC = [
  { id: 'overview', label: '01 · Overview & Attribution' },
  { id: 'architecture', label: '02 · System Architecture' },
  { id: 'finguard', label: '03 · FinGuard & Friction' },
  { id: 'multimodal', label: '04 · RAIC & Multimodal AI' },
  { id: 'lifecycle', label: '05 · Fraud Lifecycle Engine' },
  { id: 'cryptography', label: '06 · Evidence Integrity' },
  { id: 'reliability', label: '07 · Outbox & Caveats' },
  { id: 'screenshots', label: '08 · Screenshots & Repo' },
];

/** Concise SVG system flow diagram built directly from verified backend modules. */
function SystemDiagram() {
  return (
    <SpotlightCard className="p-4 sm:p-6">
      <div className="mb-4 flex items-center justify-between border-b border-[var(--color-border)] pb-3">
        <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
          Verified Pipeline Topology
        </span>
        <span className="font-mono text-[10px] text-accent">Next.js 16 → FastAPI → Storage</span>
      </div>

      <svg
        viewBox="0 0 780 148"
        className="w-full"
        role="img"
        aria-label="Digital Rakshak verified system architecture flow across Next.js client, FastAPI API core, RAIC and FinGuard engines, Lifecycle ledger, and databases"
      >
        {[
          { x: 10, title: 'Next.js 16 UI', lines: ['Citizen · Police', 'Banker Personas'] },
          { x: 166, title: 'FastAPI Core', lines: ['HS256 JWT · RBAC', '30+ v1 Routers'] },
          { x: 322, title: 'RAIC & FinGuard', lines: ['Orchestrator', 'Friction & AI'] },
          { x: 478, title: 'Lifecycle & Ledger', lines: ['SHA-256 Chain', 'Outbox Worker'] },
          { x: 634, title: 'Data Layer', lines: ['Neon PG · Neo4j', 'Redis Streams'] },
        ].map((node, i, arr) => (
          <g key={node.title} transform={`translate(${node.x}, 28)`}>
            <rect
              width="136"
              height="92"
              rx="3"
              fill="var(--color-bg-deep)"
              stroke={i === 2 ? 'var(--color-accent)' : 'var(--color-border)'}
              strokeWidth={i === 2 ? '1.5' : '1'}
            />
            <text
              x="68"
              y="32"
              textAnchor="middle"
              fill="var(--color-text-primary)"
              fontSize="11"
              fontFamily="var(--font-display)"
              fontWeight="600"
            >
              {node.title}
            </text>
            <text
              x="68"
              y="53"
              textAnchor="middle"
              fill="var(--color-muted)"
              fontSize="8.5"
              fontFamily="var(--font-mono)"
            >
              <tspan x="68" dy="0">{node.lines[0]}</tspan>
              <tspan x="68" dy="14">{node.lines[1]}</tspan>
            </text>
            {i < arr.length - 1 && (
              <line
                x1="136"
                y1="46"
                x2="156"
                y2="46"
                stroke="var(--color-accent)"
                strokeWidth="1.5"
              />
            )}
          </g>
        ))}
      </svg>
    </SpotlightCard>
  );
}

export function DigitalRakshakCaseStudy() {
  usePageMeta({
    title: 'Digital Rakshak Case Study',
    description:
      'Architecture case study for Digital Rakshak: RAIC multi-agent pipeline, integrated FinGuard adaptive friction, sequential SHA-256 evidence chain, and PostgreSQL transactional outbox.',
    path: '/projects/digital-rakshak',
  });

  const featured = PROJECTS.find((p) => p.id === 'digital-rakshak');
  const { architectureLayers, fraudLifecycleStages, frictionTiers } =
    DIGITAL_RAKSHAK_CASE_STUDY;

  const [activeLayerId, setActiveLayerId] = useState(architectureLayers[0].id);
  const [riskScore, setRiskScore] = useState(62);
  const [activeStageIdx, setActiveStageIdx] = useState(4);
  const [tamperedBlock2, setTamperedBlock2] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const activeLayer =
    architectureLayers.find((l) => l.id === activeLayerId) || architectureLayers[0];
  const matchedTier =
    frictionTiers.find((t) => riskScore >= t.minScore && riskScore <= t.maxScore) ||
    frictionTiers[0];
  const currentStage = fraudLifecycleStages[activeStageIdx] || fraudLifecycleStages[0];

  const blocks = [
    {
      index: 1,
      event: 'FRAUD_REPORTED · Ingestion Hash',
      hash: '8f4c...d19a',
      prev: '0000...0000 (GENESIS)',
      corrupted: false,
    },
    {
      index: 2,
      event: 'ESCALATION_CREATED · Bank Routing',
      hash: tamperedBlock2 ? 'DEAD...99FF (MUTATED)' : '3b7a...e402',
      prev: '8f4c...d19a',
      corrupted: tamperedBlock2,
    },
    {
      index: 3,
      event: 'FINANCIAL_STATUS_RECONCILED',
      hash: tamperedBlock2 ? 'INVALID_CHAIN_MISMATCH' : '91c0...7a8e',
      prev: tamperedBlock2 ? 'DEAD...99FF ≠ EXPECTED' : '3b7a...e402',
      corrupted: tamperedBlock2,
    },
  ];

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-16 sm:py-20">
      <SectionMinimap sections={TOC.map((s) => ({ id: s.id, label: s.label.replace(/^\d+\s*·\s*/, '') }))} />
      <Link
        to="/projects"
        className="mb-8 inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-accent"
      >
        <ArrowLeft size={14} /> Back to Projects
      </Link>

      {/* Header */}
      <Reveal className="border-b border-[var(--color-border)] pb-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="label">Engineering Case Study</span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-0.5 font-mono text-[10px] text-body shadow-sm">
            <Users size={11} className="text-accent" /> {featured?.teamSize}
          </span>
        </div>

        <h1 className="type-page mt-4 text-heading">
          Digital Rakshak
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-body">
          Collaborative AI cyber threat intelligence and FinGuard transaction scoring platform—built
          across Next.js 16, FastAPI, Neon PostgreSQL, Neo4j AuraDB, and Redis Streams.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="https://rakshak-backend.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-xs"
          >
            <ExternalLink size={14} /> Open Live Platform
          </a>
          <a
            href="https://github.com/beastspirit2005/Digital-Rakshak"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost text-xs"
          >
            <Github size={14} /> View GitHub Source
          </a>
        </div>
      </Reveal>

      {/* Two-column sticky TOC + Content */}
      <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block lg:sticky lg:top-20">
          <SpotlightCard className="p-4">
            <span className="label">Contents</span>
            <nav aria-label="Case study sections" className="mt-4 flex flex-col gap-2.5">
              {TOC.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="font-mono text-[11px] text-muted transition-colors hover:text-accent"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </SpotlightCard>
        </aside>

        <div className="min-w-0 space-y-16">
          {/* 01 · Overview & Attribution */}
          <Reveal id="overview" className="scroll-mt-20 space-y-5">
            <span className="label">01 · Overview &amp; Contribution</span>
            <h2 className="type-section text-heading">
              Unifying complaint intake, transaction risk gating, and custody logs
            </h2>
            <p className="leading-relaxed text-body">
              Financial cyber fraud crosses citizen reporting, investigative correlation, and bank
              authorization hooks in minutes. Treating those steps as disconnected forms slows
              response and fragments evidence custody.
            </p>
            <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                Individual Contribution ({featured?.repoMeta.language})
              </p>
              <p className="mt-1.5 text-sm text-body">{featured?.contribution}</p>
            </div>
            <div className="grid grid-cols-1 gap-4 pt-1 sm:grid-cols-3">
              {[
                { k: 'API Surface', v: '30+ FastAPI v1 Routers' },
                { k: 'Persistence', v: 'Neon PG + Neo4j + Redis' },
                { k: 'Event Ledger', v: 'Sequential SHA-256 Chain' },
              ].map((stat) => (
                <SpotlightCard key={stat.k} className="p-4">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                    {stat.k}
                  </span>
                  <p className="mt-1 font-display text-base font-semibold text-heading">{stat.v}</p>
                </SpotlightCard>
              ))}
            </div>
          </Reveal>

          <div className="hairline-gradient" />

          {/* 02 · Architecture Diagram & Explorer */}
          <Reveal id="architecture" className="scroll-mt-20 space-y-6">
            <div>
              <span className="label">02 · System Architecture</span>
              <h2 className="type-section mt-2 text-heading">
                Pipeline overview &amp; interactive layer explorer
              </h2>
            </div>

            <SystemDiagram />

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-[260px_1fr]">
              <div className="flex flex-col gap-2">
                {architectureLayers.map((layer) => {
                  const active = layer.id === activeLayerId;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setActiveLayerId(layer.id)}
                      className={`relative flex items-center justify-between rounded-lg border px-4 py-3 text-left transition-colors ${
                        active
                          ? 'border-accent bg-[var(--color-accent-soft)] text-heading'
                          : 'border-[var(--color-border)] bg-[var(--color-surface)] text-muted hover:text-heading'
                      }`}
                    >
                      <span className="font-mono text-xs">{layer.label}</span>
                      <ChevronRight
                        size={14}
                        className={active ? 'text-accent' : 'text-muted/50'}
                      />
                    </button>
                  );
                })}
              </div>

              <motion.div
                key={activeLayer.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
              >
                <SpotlightCard className="h-full p-6">
                  <span className="font-mono text-[10px] text-accent">{activeLayer.files}</span>
                  <h3 className="font-display mt-2 text-xl font-semibold text-heading">
                    {activeLayer.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-body">{activeLayer.summary}</p>
                  <ul className="mt-5 space-y-2 border-t border-[var(--color-border)] pt-4">
                    {activeLayer.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-body"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </motion.div>
            </div>
          </Reveal>

          <div className="hairline-gradient" />

          {/* 03 · Financial Safety & Integrated FinGuard Friction Simulator */}
          <Reveal id="finguard" className="scroll-mt-20 space-y-6">
            <div>
              <span className="label">03 · Integrated FinGuard Capabilities</span>
              <h2 className="type-section mt-2 text-heading">
                Proportional scoring &amp; 5-Tier Adaptive Friction
              </h2>
              <p className="mt-3 leading-relaxed text-body">
                FinGuard lives directly inside Digital Rakshak (
                <code className="font-mono text-xs text-accent">
                  backend/transaction/friction_engine.py
                </code>{' '}
                and <code className="font-mono text-xs text-accent">/banker/transactions</code>).
                Rather than binary hard-blocking legitimate emergency spending, it routes 0–100
                risk scores through five proportional friction tiers mapped to ISO 8583 response
                codes (benchmarked against static rules on 5,000 synthetic Indian banking
                transactions).
              </p>
            </div>

            <SpotlightCard className="p-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <label
                  htmlFor="risk-slider"
                  className="flex flex-wrap items-center gap-2 font-mono text-xs text-heading"
                >
                  <SlidersHorizontal size={14} className="shrink-0 text-accent" />
                  <span>Simulated Risk Score:</span>
                  <span className="whitespace-nowrap shrink-0">
                    <strong className="text-base text-accent">{riskScore}</strong> / 100
                  </span>
                </label>

                <span
                  className="inline-flex w-fit items-center gap-2 rounded-lg border px-3 py-1 font-mono text-xs font-semibold shrink-0"
                  style={{
                    borderColor: matchedTier.color,
                    color: matchedTier.color,
                    backgroundColor: 'var(--color-bg-deep)',
                  }}
                >
                  {matchedTier.tier} · ISO {matchedTier.isoCode}
                </span>
              </div>

              <input
                id="risk-slider"
                type="range"
                min={0}
                max={100}
                value={riskScore}
                onChange={(e) => setRiskScore(Number(e.target.value))}
                className="mt-5 h-2 w-full cursor-pointer accent-[var(--color-accent)]"
              />

              <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-5">
                {frictionTiers.map((t) => {
                  const active = t.tier === matchedTier.tier;
                  return (
                    <button
                      key={t.tier}
                      type="button"
                      onClick={() => setRiskScore(Math.round((t.minScore + t.maxScore) / 2))}
                      className={`rounded-xl border p-2.5 text-left transition-all ${
                        active
                          ? 'bg-[var(--color-surface-hover)] shadow-sm'
                          : 'border-[var(--color-border)] bg-[var(--color-bg-deep)] opacity-65 hover:opacity-100'
                      }`}
                      style={active ? { borderColor: t.color } : undefined}
                    >
                      <p className="font-mono text-[9px] text-muted">
                        {t.minScore}–{t.maxScore} · ISO {t.isoCode}
                      </p>
                      <p className="mt-1 truncate font-mono text-[10px] font-semibold text-heading">
                        {t.tier}
                      </p>
                    </button>
                  );
                })}
              </div>

              <p className="mt-4 border-t border-[var(--color-border)] pt-4 font-body text-sm leading-relaxed text-body">
                <span className="mr-2 font-mono text-[11px] uppercase tracking-wider text-muted">
                  Decision Action:
                </span>
                {matchedTier.action}
              </p>
            </SpotlightCard>
          </Reveal>

          <div className="hairline-gradient" />

          {/* 04 · Multimodal Detection & RAIC */}
          <Reveal id="multimodal" className="scroll-mt-20 space-y-6">
            <div>
              <span className="label">04 · Multimodal Detection &amp; RAIC Orchestration</span>
              <h2 className="type-section mt-2 text-heading">
                Multi-agent evaluation &amp; Docker vs. serverless fallbacks
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <SpotlightCard className="p-5">
                <span className="font-mono text-[10px] text-accent">TEXT · ONNX (DOCKER)</span>
                <h3 className="font-display mt-2 text-lg font-semibold text-heading">
                  RakshakCoreClient
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-body">
                  Multi-task DistilBERT exported to ONNX for offline/Docker runtime execution;
                  serverless functions drop PyTorch/ONNX dependencies and route to deterministic
                  rule heuristics.
                </p>
              </SpotlightCard>

              <SpotlightCard className="p-5">
                <span className="font-mono text-[10px] text-accent">IMAGE &amp; AUDIO</span>
                <h3 className="font-display mt-2 text-lg font-semibold text-heading">
                  Vision &amp; Whisper Agents
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-body">
                  VisionAgent pairs Groq qwen3.8-27b vision with Gemini 2.0 Flash fallback and
                  Docker PyTorch/EasyOCR; WhisperAgent pairs local Whisper base with Groq Audio.
                </p>
              </SpotlightCard>

              <SpotlightCard className="p-5">
                <span className="font-mono text-[10px] text-accent">7-STAGE PIPELINE</span>
                <h3 className="font-display mt-2 text-lg font-semibold text-heading">
                  RAICOrchestrator
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-body">
                  ExecutionPlanner → ExecutionEngine → EvidenceFusion → ConsensusEngine →
                  ConfidenceCalibration → DecisionEngine → ExplainabilityEngine.
                </p>
              </SpotlightCard>
            </div>
          </Reveal>

          <div className="hairline-gradient" />

          {/* 05 · Fraud Response Lifecycle Engine */}
          <Reveal id="lifecycle" className="scroll-mt-20 space-y-6">
            <div>
              <span className="label">05 · Fraud Response Lifecycle Engine</span>
              <h2 className="type-section mt-2 text-heading">
                8-Stage sequential state machine
              </h2>
            </div>

            <SpotlightCard className="p-6">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {fraudLifecycleStages.map((s, idx) => {
                  const selected = idx === activeStageIdx;
                  const passed = idx < activeStageIdx;
                  return (
                    <button
                      key={s.code}
                      type="button"
                      onClick={() => setActiveStageIdx(idx)}
                      className={`rounded-lg border p-2.5 text-left transition-colors ${
                        selected
                          ? 'border-accent bg-[var(--color-accent-soft)]'
                          : passed
                            ? 'border-[var(--color-border-strong)] bg-[var(--color-surface-solid)]'
                            : 'border-[var(--color-border)] bg-[var(--color-bg-deep)] opacity-75'
                      }`}
                    >
                      <span className="font-mono text-[9px] text-accent">STAGE {s.stage}</span>
                      <p className="mt-0.5 truncate font-mono text-[10px] font-semibold text-heading">
                        {s.code}
                      </p>
                    </button>
                  );
                })}
              </div>

              <motion.div
                key={currentStage.code}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.16, ease: EASE_EDITORIAL }}
                className="mt-5 flex flex-col justify-between gap-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-deep)] p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-accent">
                      {currentStage.stage} · {currentStage.code}
                    </span>
                    <span className="rounded-lg border border-[var(--color-border)] px-2 py-0.5 font-mono text-[10px] text-muted">
                      {currentStage.actor}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-body">{currentStage.detail}</p>
                </div>

                <div className="flex gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={activeStageIdx === 0}
                    onClick={() => setActiveStageIdx((i) => Math.max(0, i - 1))}
                    className="btn-ghost !py-1.5 !px-3 text-xs disabled:opacity-40"
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    disabled={activeStageIdx === fraudLifecycleStages.length - 1}
                    onClick={() =>
                      setActiveStageIdx((i) => Math.min(fraudLifecycleStages.length - 1, i + 1))
                    }
                    className="btn-primary !py-1.5 !px-3 text-xs disabled:opacity-40"
                  >
                    Next Stage
                  </button>
                </div>
              </motion.div>
            </SpotlightCard>
          </Reveal>

          <div className="hairline-gradient" />

          {/* 06 · Evidence Integrity & Cryptography */}
          <Reveal id="cryptography" className="scroll-mt-20 space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="label">06 · Cryptographic Custody</span>
                <h2 className="type-section mt-2 text-heading">
                  Sequential SHA-256 hash chain &amp; tamper check
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setTamperedBlock2((v) => !v)}
                className={tamperedBlock2 ? 'btn-primary text-xs' : 'btn-ghost text-xs'}
              >
                <Lock size={14} />
                {tamperedBlock2 ? 'Restore Chain' : 'Simulate Tamper on Event #2'}
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {blocks.map((block) => (
                <SpotlightCard
                  key={block.index}
                  className={`p-4 ${
                    block.corrupted ? 'border-[#EF4444]/80' : 'border-[var(--color-border)]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-accent">EVENT #{block.index}</span>
                    {block.corrupted ? (
                      <AlertTriangle size={14} className="text-[#EF4444]" />
                    ) : (
                      <CheckCircle2 size={14} className="text-[var(--color-emerald)]" />
                    )}
                  </div>
                  <p className="mt-2 font-mono text-xs font-semibold text-heading">{block.event}</p>
                  <div className="mt-3 space-y-1 font-mono text-[10px] text-muted">
                    <p>prev: {block.prev}</p>
                    <p className={block.corrupted ? 'text-[#EF4444]' : 'text-accent'}>
                      H_n: {block.hash}
                    </p>
                  </div>
                </SpotlightCard>
              ))}
            </div>
            <p className="text-xs leading-relaxed text-muted">
              Uses deterministic canonical JSON serialization (<code className="font-mono">DR-EVIDENCE-V2.3</code>),
              continuous sequential chaining <code className="font-mono">H_n = SHA256(H_&#123;n-1&#125; || CanonicalEvent_n)</code>,
              HMAC-SHA256 signed <code className="font-mono">EvidenceCheckpoint</code> records with
              key-ID metadata (<code className="font-mono">KEY-V1</code>), and BSA Section 63(4)
              certificate payloads (court admissibility remains subject to designated officer affidavit signoff).
            </p>
          </Reveal>

          <div className="hairline-gradient" />

          {/* 07 · Reliability & Verified Limitations */}
          <Reveal id="reliability" className="scroll-mt-20 space-y-6">
            <div>
              <span className="label">07 · Reliability &amp; Verified Trade-offs</span>
              <h2 className="type-section mt-2 text-heading">
                Transactional Outbox + Deployment Boundaries
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <SpotlightCard className="p-6">
                <div className="flex items-center gap-2 text-accent">
                  <ShieldCheck size={16} />
                  <span className="font-mono text-xs uppercase tracking-wider">
                    Transactional Outbox Worker
                  </span>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-body">
                  <li>
                    • Claims batches using PostgreSQL{' '}
                    <code className="font-mono text-xs">FOR UPDATE SKIP LOCKED</code>
                  </li>
                  <li>
                    • Recovers expired 30s leases via{' '}
                    <code className="font-mono text-xs">recover_expired_leases()</code>
                  </li>
                  <li>
                    • Exponential backoff (5s–300s, ±10% jitter) up to 5 attempts before{' '}
                    <code className="font-mono text-xs">DEAD_LETTER</code>
                  </li>
                </ul>
              </SpotlightCard>

              <SpotlightCard className="p-6">
                <div className="flex items-center gap-2 text-[#F59E0B]">
                  <AlertTriangle size={16} />
                  <span className="font-mono text-xs uppercase tracking-wider">
                    Verified System Boundaries
                  </span>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-body">
                  <li>
                    • PyTorch, ONNX, EasyOCR, and pgvector run in Docker mode only—excluded from
                    Vercel serverless functions.
                  </li>
                  <li>
                    • <code className="font-mono text-xs">PIIEncryptionService</code> uses Python
                    Fernet (<code className="font-mono text-xs">AES-128-CBC + HMAC-SHA256</code>)
                    derived via PBKDF2.
                  </li>
                  <li>
                    • Bank integrations run against{' '}
                    <code className="font-mono text-xs">MockBankReceiverStore</code> rather than
                    live CBS/NPCI networks.
                  </li>
                </ul>
              </SpotlightCard>
            </div>
          </Reveal>

          <div className="hairline-gradient" />

          {/* 08 · Screenshots & Source */}
          <Reveal id="screenshots" className="scroll-mt-20 space-y-6">
            <div>
              <span className="label">08 · Screenshots &amp; Repository</span>
              <h2 className="type-section mt-2 text-heading">
                Live UI Captures
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {DIGITAL_RAKSHAK_GALLERY.slice(0, 2).map((shot, idx) => (
                <BrowserFrame
                  key={shot.id}
                  url={shot.url}
                  src={shot.src}
                  alt={shot.title}
                  badge="Expand"
                  onExpand={() => setLightboxIdx(idx)}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      <CaseStudyFooterNav currentId="digital-rakshak" />

      <Lightbox
        items={DIGITAL_RAKSHAK_GALLERY}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
    </div>
  );
}
