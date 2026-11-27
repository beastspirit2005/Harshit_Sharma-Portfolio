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
import { DIGITAL_RAKSHAK_CASE_STUDY, DIGITAL_RAKSHAK_GALLERY } from '../data/projects.js';
import { Reveal } from '../components/Reveal.jsx';
import { SpotlightCard } from '../components/SpotlightCard.jsx';
import { BrowserFrame } from '../components/BrowserFrame.jsx';
import { Lightbox } from '../components/Lightbox.jsx';

const TOC = [
  { id: 'overview', label: '01 · Overview & Problem' },
  { id: 'architecture', label: '02 · System Architecture' },
  { id: 'finguard', label: '03 · FinGuard & Friction' },
  { id: 'multimodal', label: '04 · RAIC & Multimodal AI' },
  { id: 'lifecycle', label: '05 · Fraud Lifecycle Engine' },
  { id: 'cryptography', label: '06 · Evidence Integrity' },
  { id: 'reliability', label: '07 · Outbox & Caveats' },
  { id: 'screenshots', label: '08 · Screenshots & Repo' },
];

export function DigitalRakshakCaseStudy() {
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
      event: 'ESCROW_NOTICE · Bank Routing',
      hash: tamperedBlock2 ? 'DEAD...99FF (MUTATED)' : '3b7a...e402',
      prev: '8f4c...d19a',
      corrupted: tamperedBlock2,
    },
    {
      index: 3,
      event: 'BSA_63_4 · Checkpoint Certificate',
      hash: tamperedBlock2 ? 'INVALID_CHAIN_MISMATCH' : '91c0...7a8e',
      prev: tamperedBlock2 ? 'DEAD...99FF ≠ EXPECTED' : '3b7a...e402',
      corrupted: tamperedBlock2,
    },
  ];

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-16 sm:py-20">
      {/* Back breadcrumb */}
      <Link
        to="/projects"
        className="mb-8 inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-accent"
      >
        <ArrowLeft size={14} /> Back to Projects
      </Link>

      {/* Case study header */}
      <Reveal className="border-b border-[var(--color-border)] pb-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="label">Engineering Case Study</span>
          <span className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-0.5 font-mono text-[10px] text-body">
            <Users size={11} className="text-accent" /> Team Build (4 Contributors)
          </span>
        </div>

        <h1 className="font-display mt-4 text-4xl font-bold tracking-tight text-heading sm:text-5xl lg:text-6xl">
          Digital Rakshak
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-body">
          AI-Powered Cyber Threat Intelligence, Multimodal Detection, Integrated FinGuard Scoring,
          and Cryptographic Evidence Chain—engineered across Next.js 16, FastAPI, Neon
          PostgreSQL, Neo4j AuraDB, and Redis Streams.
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

      {/* Editorial 2-col layout: Sticky TOC + Deep Dive Body */}
      <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:grid-cols-[240px_1fr]">
        {/* Sticky sidebar TOC */}
        <aside className="hidden lg:block lg:sticky lg:top-24">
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

        {/* Main technical story */}
        <div className="space-y-16 min-w-0">
          {/* 01 · Overview & Problem */}
          <Reveal id="overview" className="scroll-mt-24 space-y-5">
            <span className="label">01 · Overview & Problem</span>
            <h2 className="font-display text-3xl font-semibold text-heading">
              Unifying fragmented reporting, scoring, and evidence preservation
            </h2>
            <p className="leading-relaxed text-body">
              Financial cyber fraud incidents cross institutional boundaries quickly—citizens file
              reports with screenshots or voice descriptions, investigators need graph correlation
              across mule accounts, and banks require standardized risk holds and verifiable audit
              trails. Treating those as disconnected forms breaks custody and slows intervention.
            </p>
            <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-3">
              {[
                { k: 'API Surface', v: '30+ FastAPI v1 Routers' },
                { k: 'Data Stores', v: 'Neon PG + Neo4j + Redis' },
                { k: 'State Integrity', v: 'SHA-256 + HMAC-SHA256' },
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

          {/* 02 · Interactive Architecture Explorer */}
          <Reveal id="architecture" className="scroll-mt-24 space-y-6">
            <div>
              <span className="label">02 · Interactive Architecture Explorer</span>
              <h2 className="font-display mt-2 text-3xl font-semibold text-heading">
                Click a layer to inspect verified modules
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-[260px_1fr]">
              {/* Layer stack selector */}
              <div className="flex flex-col gap-2">
                {architectureLayers.map((layer) => {
                  const active = layer.id === activeLayerId;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setActiveLayerId(layer.id)}
                      className={`relative flex items-center justify-between rounded-sm border px-4 py-3 text-left transition-colors ${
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

              {/* Inspected layer card */}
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
          <Reveal id="finguard" className="scroll-mt-24 space-y-6">
            <div>
              <span className="label">03 · Integrated FinGuard Capabilities</span>
              <h2 className="font-display mt-2 text-3xl font-semibold text-heading">
                Real-time scoring & 5-Tier Adaptive Friction Simulator
              </h2>
              <p className="mt-3 leading-relaxed text-body">
                FinGuard lives directly inside Digital Rakshak (
                <code className="font-mono text-xs text-accent">backend/transaction/*</code> and{' '}
                <code className="font-mono text-xs text-accent">/banker/transactions</code>). It
                computes rolling velocity Z-scores and Attack DNA pattern matches on a 0–100 scale,
                mapping scores to ISO 8583 authorization responses (validated at 100% recall / 0
                false positives on an internal 5,000-transaction synthetic suite).
              </p>
            </div>

            <SpotlightCard className="p-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <label
                  htmlFor="risk-slider"
                  className="inline-flex items-center gap-2 font-mono text-xs text-heading"
                >
                  <SlidersHorizontal size={14} className="text-accent" />
                  Simulated Transaction Risk Score:{' '}
                  <strong className="text-base text-accent">{riskScore}</strong> / 100
                </label>
                <span
                  className="inline-flex w-fit items-center gap-2 rounded-sm border px-3 py-1 font-mono text-xs font-semibold"
                  style={{
                    borderColor: matchedTier.color,
                    color: matchedTier.color,
                    backgroundColor: 'var(--color-bg-deep)',
                  }}
                >
                  {matchedTier.tier} · ISO 8583 [{matchedTier.isoCode}]
                </span>
              </div>

              <input
                id="risk-slider"
                type="range"
                min={0}
                max={100}
                value={riskScore}
                onChange={(e) => setRiskScore(Number(e.target.value))}
                className="mt-5 h-2 w-full cursor-pointer accent-[#3B82F6]"
              />

              {/* Tier progress pills */}
              <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-5">
                {frictionTiers.map((t) => {
                  const active = t.tier === matchedTier.tier;
                  return (
                    <button
                      key={t.tier}
                      type="button"
                      onClick={() => setRiskScore(Math.round((t.minScore + t.maxScore) / 2))}
                      className={`rounded-sm border p-2.5 text-left transition-all ${
                        active
                          ? 'bg-[var(--color-surface-hover)] shadow-sm'
                          : 'border-[var(--color-border)] bg-[var(--color-bg-deep)] opacity-60 hover:opacity-100'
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

              <p className="mt-4 border-t border-[var(--color-border)] pt-4 font-mono text-xs text-body">
                Decision action: {matchedTier.action}
              </p>
            </SpotlightCard>
          </Reveal>

          <div className="hairline-gradient" />

          {/* 04 · Multimodal Detection & RAIC */}
          <Reveal id="multimodal" className="scroll-mt-24 space-y-6">
            <div>
              <span className="label">04 · Multimodal Detection & Multi-Agent Fusion</span>
              <h2 className="font-display mt-2 text-3xl font-semibold text-heading">
                RAIC Orchestrator + Vision, Audio & DistilBERT ONNX
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <SpotlightCard className="p-5">
                <span className="font-mono text-[10px] text-accent">TEXT · ONNX v2.0</span>
                <h3 className="font-display mt-2 text-lg font-semibold text-heading">
                  RakshakCoreClient
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-body">
                  Multi-task DistilBERT ONNX model (Release v2.0.0-model) achieving 94–95% test
                  confidence in Docker mode, gracefully degrading to deterministic heuristics on
                  serverless functions.
                </p>
              </SpotlightCard>

              <SpotlightCard className="p-5">
                <span className="font-mono text-[10px] text-accent">IMAGE & AUDIO</span>
                <h3 className="font-display mt-2 text-lg font-semibold text-heading">
                  VisionAgent & Whisper
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-body">
                  VisionAgent pairs Groq qwen3.8-27b vision + Gemini 2.0 Flash fallback + Docker
                  PyTorch/EasyOCR; WhisperAgent pairs local Whisper base with Groq Audio fallback.
                </p>
              </SpotlightCard>

              <SpotlightCard className="p-5">
                <span className="font-mono text-[10px] text-accent">7-STAGE ORCHESTRATION</span>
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
          <Reveal id="lifecycle" className="scroll-mt-24 space-y-6">
            <div>
              <span className="label">05 · Interactive State Machine</span>
              <h2 className="font-display mt-2 text-3xl font-semibold text-heading">
                8-Stage Fraud Response Lifecycle Engine
              </h2>
            </div>

            <SpotlightCard className="p-6">
              {/* Horizontal step track */}
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {fraudLifecycleStages.map((s, idx) => {
                  const selected = idx === activeStageIdx;
                  const passed = idx < activeStageIdx;
                  return (
                    <button
                      key={s.code}
                      type="button"
                      onClick={() => setActiveStageIdx(idx)}
                      className={`rounded-sm border p-2.5 text-left transition-colors ${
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

              {/* Active stage detail */}
              <motion.div
                key={currentStage.code}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.16, ease: EASE_EDITORIAL }}
                className="mt-5 flex flex-col justify-between gap-4 rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-deep)] p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-accent">
                      {currentStage.stage} · {currentStage.code}
                    </span>
                    <span className="rounded-sm border border-[var(--color-border)] px-2 py-0.5 font-mono text-[10px] text-muted">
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
          <Reveal id="cryptography" className="scroll-mt-24 space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="label">06 · Cryptographic Custody</span>
                <h2 className="font-display mt-2 text-3xl font-semibold text-heading">
                  SHA-256 Chain & Tamper Simulation
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setTamperedBlock2((v) => !v)}
                className={tamperedBlock2 ? 'btn-primary text-xs' : 'btn-ghost text-xs'}
              >
                <Lock size={14} />
                {tamperedBlock2 ? 'Restore Integrity' : 'Simulate Tamper on Block #2'}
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
                    <span className="font-mono text-[10px] text-accent">BLOCK #{block.index}</span>
                    {block.corrupted ? (
                      <AlertTriangle size={14} className="text-[#EF4444]" />
                    ) : (
                      <CheckCircle2 size={14} className="text-[#10B981]" />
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
              Uses canonical JSON serialization (<code className="font-mono">DR-EVIDENCE-V2.3</code>
              ), <code className="font-mono">H_n = SHA256(H_&#123;n-1&#125; || payload)</code>,
              HMAC-SHA256 signed <code className="font-mono">EvidenceCheckpoint</code> records with{' '}
              <code className="font-mono">signing_key_id</code> rotation, and{' '}
              <code className="font-mono">EvidenceAccessEvent</code> logs.
            </p>
          </Reveal>

          <div className="hairline-gradient" />

          {/* 07 · Reliability & Honest Caveats */}
          <Reveal id="reliability" className="scroll-mt-24 space-y-6">
            <div>
              <span className="label">07 · Reliability & Real Trade-offs</span>
              <h2 className="font-display mt-2 text-3xl font-semibold text-heading">
                Transactional Outbox + Deployment Constraints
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
                    • Claims events using PostgreSQL <code className="font-mono text-xs">FOR UPDATE SKIP LOCKED</code>
                  </li>
                  <li>• Enforces 30-second leases via <code className="font-mono text-xs">recover_expired_leases()</code></li>
                  <li>• Exponential backoff (5s–300s, ±10% jitter) up to 5 attempts → <code className="font-mono text-xs">DEAD_LETTER</code></li>
                  <li>• Runs cleanly on both Vercel Cron sweeps and standalone daemon workers</li>
                </ul>
              </SpotlightCard>

              <SpotlightCard className="p-6">
                <div className="flex items-center gap-2 text-[#F59E0B]">
                  <AlertTriangle size={16} />
                  <span className="font-mono text-xs uppercase tracking-wider">
                    Verified Limitations (No Overclaiming)
                  </span>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-body">
                  <li>
                    • PyTorch, ONNX Runtime, EasyOCR, and Whisper stay in Docker mode—excluded from
                    Vercel serverless functions due to bundle limits.
                  </li>
                  <li>
                    • <code className="font-mono text-xs">KnowledgeAgent.retrieve_context()</code> returns
                    empty context stub in serverless mode (<code className="font-mono text-xs">pgvector</code> absent).
                  </li>
                  <li>
                    • Bank escalations target <code className="font-mono text-xs">MockBankReceiverStore</code> / sandbox
                    interfaces rather than live CBS/NPCI switches.
                  </li>
                </ul>
              </SpotlightCard>
            </div>
          </Reveal>

          <div className="hairline-gradient" />

          {/* 08 · Live Screenshots & Repository */}
          <Reveal id="screenshots" className="scroll-mt-24 space-y-6">
            <div>
              <span className="label">08 · Live UI Captures & Source</span>
              <h2 className="font-display mt-2 text-3xl font-semibold text-heading">
                Production Deployment Gallery
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {DIGITAL_RAKSHAK_GALLERY.slice(0, 2).map((shot, idx) => (
                <BrowserFrame
                  key={shot.id}
                  url={shot.url}
                  src={shot.src}
                  alt={shot.title}
                  badge="Verified Live"
                  onExpand={() => setLightboxIdx(idx)}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      <Lightbox
        items={DIGITAL_RAKSHAK_GALLERY}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
    </div>
  );
}
