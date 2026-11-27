import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight, Cpu, Database, Lock, Layers } from 'lucide-react';
import { EASE_EDITORIAL } from '../animations/presets.js';
import { SpotlightCard } from './SpotlightCard.jsx';

const NODES = [
  {
    id: 'ai',
    code: '01',
    label: 'AI & Inference',
    sub: 'ONNX · Gemini · Ollama',
    detail: 'Multi-agent RAIC orchestrator + cloud-local hybrid LLM routing with heuristic fallbacks.',
    link: '/projects/digital-rakshak',
    linkText: 'Inspect RAIC pipeline',
    icon: Cpu,
    pos: { x: 102, y: 82 },
    path: 'M 102 82 L 220 82 L 220 156',
  },
  {
    id: 'security',
    code: '02',
    label: 'Integrity & Risk',
    sub: 'Merkle · Risk Friction',
    detail: 'Tamper-evident hash chaining (H_n = SHA256(H_{n-1} || data)) & 5-tier ISO 8583 gating.',
    link: '/projects/digital-rakshak',
    linkText: 'Inspect friction simulator',
    icon: Lock,
    pos: { x: 338, y: 82 },
    path: 'M 338 82 L 220 82 L 220 156',
  },
  {
    id: 'backend',
    code: '03',
    label: 'Distributed Core',
    sub: 'Outbox · Neo4j · Redis',
    detail: 'Transactional Outbox via FOR UPDATE SKIP LOCKED, graph intelligence & Redis Streams.',
    link: '/projects/digital-rakshak',
    linkText: 'Inspect system reliability',
    icon: Database,
    pos: { x: 102, y: 274 },
    path: 'M 102 274 L 220 274 L 220 200',
  },
  {
    id: 'delivery',
    code: '04',
    label: 'Product Delivery',
    sub: 'React 19 · Next.js · API',
    detail: 'Role-isolated workspaces, responsive UI telemetry, and Vercel Services deployment.',
    link: '/projects',
    linkText: 'Explore shipped systems',
    icon: Layers,
    pos: { x: 338, y: 274 },
    path: 'M 338 274 L 220 274 L 220 200',
  },
];

/** Interactive architecture blueprint showing Harshit's 4 core engineering pillars. */
export function HeroSchematic() {
  const [activeId, setActiveId] = useState('ai');
  const [focusedId, setFocusedId] = useState(null);
  const active = NODES.find((n) => n.id === activeId) || NODES[0];

  return (
    <SpotlightCard className="p-4 sm:p-5">
      {/* Top chrome */}
      <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-3">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="pulse-dot absolute inline-flex h-full w-full rounded-full bg-[#3B82F6]" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#3B82F6]" />
          </span>
          <span className="font-mono text-[10px] tracking-widest uppercase text-muted">
            SYS // ARCHITECTURE MAP
          </span>
        </div>
        <span className="font-mono text-[10px] text-accent">INTERACTIVE</span>
      </div>

      {/* SVG circuit topology */}
      <div className="relative mt-3 overflow-hidden rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-deep)] p-3">
        <svg
          viewBox="0 0 440 356"
          className="mx-auto w-full max-w-[440px]"
          role="img"
          aria-label="Interactive system architecture diagram with four clickable engineering nodes"
        >
          {/* Background subtle concentric guides */}
          <circle
            cx="220"
            cy="178"
            r="142"
            fill="none"
            stroke="var(--color-border)"
            strokeWidth="0.75"
            strokeDasharray="3 6"
            opacity="0.55"
          />
          <circle
            cx="220"
            cy="178"
            r="72"
            fill="none"
            stroke="var(--color-border)"
            strokeWidth="0.75"
            opacity="0.5"
          />

          {/* Orthogonal routing traces */}
          {NODES.map((node, index) => {
            const isSelected = node.id === activeId;
            return (
              <g key={node.id}>
                <motion.path
                  d={node.path}
                  fill="none"
                  stroke={isSelected ? 'var(--color-accent)' : 'var(--color-border-strong)'}
                  strokeWidth={isSelected ? 2 : 1.1}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: isSelected ? 1 : 0.55 }}
                  transition={{
                    pathLength: { duration: 0.7, delay: index * 0.08, ease: EASE_EDITORIAL },
                    opacity: { duration: 0.2 },
                  }}
                />
                {isSelected && (
                  <motion.path
                    d={node.path}
                    fill="none"
                    stroke="var(--color-sky)"
                    strokeWidth="2.5"
                    strokeDasharray="8 24"
                    initial={{ strokeDashoffset: 0 }}
                    animate={{ strokeDashoffset: -64 }}
                    transition={{
                      repeat: Infinity,
                      duration: 1.6,
                      ease: 'linear',
                    }}
                  />
                )}
              </g>
            );
          })}

          {/* Central orchestrator hub */}
          <g transform="translate(220, 178)">
            <motion.rect
              x="-48"
              y="-22"
              width="96"
              height="44"
              rx="3"
              fill="var(--color-surface-solid)"
              stroke="var(--color-accent)"
              strokeWidth="1.25"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
            />
            <text
              y="-3"
              textAnchor="middle"
              fill="var(--color-text)"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="600"
            >
              HS · ENGINE
            </text>
            <text
              y="11"
              textAnchor="middle"
              fill="var(--color-accent)"
              fontSize="7.5"
              fontFamily="JetBrains Mono, monospace"
            >
              {active.code} / ACTIVE
            </text>
          </g>

          {/* 4 interactive corner nodes — 172px wide with generous text padding */}
          {NODES.map((node) => {
            const isSelected = node.id === activeId;
            const isFocused = node.id === focusedId;
            return (
              <g
                key={node.id}
                transform={`translate(${node.pos.x}, ${node.pos.y})`}
                onClick={() => setActiveId(node.id)}
                onMouseEnter={() => setActiveId(node.id)}
                onFocus={() => setFocusedId(node.id)}
                onBlur={() => setFocusedId(null)}
                className="cursor-pointer outline-none"
                role="button"
                tabIndex={0}
                aria-label={`Select ${node.label}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveId(node.id);
                  }
                }}
              >
                {isFocused && (
                  <rect
                    x="-89"
                    y="-31"
                    width="178"
                    height="62"
                    rx="5"
                    fill="none"
                    stroke="var(--color-accent)"
                    strokeWidth="1.25"
                    strokeDasharray="3 2"
                  />
                )}
                <rect
                  x="-86"
                  y="-28"
                  width="172"
                  height="56"
                  rx="3"
                  fill={isSelected ? 'var(--color-surface-hover)' : 'var(--color-surface-solid)'}
                  stroke={isSelected ? 'var(--color-accent)' : 'var(--color-border)'}
                  strokeWidth={isSelected ? 1.5 : 1}
                />
                <text
                  x="-72"
                  y="-7"
                  fill="var(--color-accent)"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.code}
                </text>
                <text
                  x="-52"
                  y="-7"
                  fill="var(--color-text)"
                  fontSize="10.5"
                  fontFamily="Space Grotesk, sans-serif"
                  fontWeight="600"
                >
                  {node.label}
                </text>
                <text
                  x="-72"
                  y="12"
                  fill="var(--color-muted)"
                  fontSize="8"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.sub}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Live readout footer */}
      <div className="mt-3 flex flex-col gap-2 rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-deep)] p-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <active.icon size={13} className="shrink-0 text-accent" />
            <span className="font-mono text-[11px] font-medium text-heading">
              {active.code} · {active.label}
            </span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-muted">{active.detail}</p>
        </div>

        <Link
          to={active.link}
          className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-accent transition-colors hover:text-[var(--color-accent-hover)]"
        >
          {active.linkText} <ArrowUpRight size={13} />
        </Link>
      </div>
    </SpotlightCard>
  );
}
