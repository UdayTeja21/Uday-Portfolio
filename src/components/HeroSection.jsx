import React, { useState } from 'react';
import {
  Copy,
  ArrowRight,
  Layers,
  FileText,
  Download,
  MessageCircle,
} from 'lucide-react';
import { PROFILE, CLI_SNIPPETS, ARCH_NODES, PROJECTS } from '../data/portfolioData';

export default function HeroSection({ onCopy, onOpenResume }) {
  const [activeCli, setActiveCli] = useState('whoami');
  const [activeNode, setActiveNode] = useState('client');

  const nodeInfo = ARCH_NODES[activeNode];

  return (
    <section id="architecture" className="grid grid-cols-1 lg:grid-cols-12 border-b border-borderline">
      {/* Left Hero Column */}
      <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-borderline">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 border border-borderline bg-surface font-mono text-[11px] text-muted mb-8 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-accent status-dot" />
            <span>open to freelance &amp; full-time roles</span>
          </div>

          <h1 className="text-4xl sm:text-5xl xl:text-[56px] font-bold tracking-[-0.035em] leading-[1.03] mb-4">
            Venkata Uday
            <br />
            Teja Gajula
          </h1>
          <p className="font-mono text-xs sm:text-[13px] text-muted tracking-wide mb-6">
            {PROFILE.roleLine}
          </p>
          <p className="text-sm sm:text-[15px] text-muted leading-relaxed max-w-lg mb-8">
            {PROFILE.summary}
          </p>

          {/* Interactive Terminal Card */}
          <div className="border border-borderline bg-surface rounded-sm overflow-hidden mb-8">
            <div className="flex items-center justify-between px-3 py-2 border-b border-borderline bg-elevated font-mono text-[11px]">
              <div className="flex items-center gap-1">
                {[
                  { key: 'whoami', label: 'whoami.json' },
                  { key: 'metrics', label: 'impact.sh' },
                  { key: 'edu', label: 'edu.yml' },
                ].map((tab) => {
                  const isOn = activeCli === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setActiveCli(tab.key)}
                      className={`px-2 py-0.5 rounded-sm transition-colors ${
                        isOn
                          ? 'bg-canvas border border-borderline text-ink'
                          : 'text-muted hover:text-ink border border-transparent'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => onCopy(CLI_SNIPPETS[activeCli], `Copied ${activeCli}`)}
                className="flex items-center gap-1 text-muted hover:text-accent transition-colors"
                title="Copy snippet"
              >
                <Copy className="w-3 h-3" />
                <span className="hidden sm:inline">copy</span>
              </button>
            </div>
            <pre className="p-4 font-mono text-xs leading-6 overflow-x-auto text-ink/90">
              {CLI_SNIPPETS[activeCli]}
              <span className="caret text-accent">▊</span>
            </pre>
          </div>
        </div>

        {/* CTAs & Metrics */}
        <div>
          <div className="flex flex-wrap items-center gap-3 mb-8">
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-ink text-canvas font-mono text-xs font-medium hover:opacity-90 transition-opacity rounded-sm"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>view / download resume</span>
              <Download className="w-3.5 h-3.5" />
            </button>

            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-accent/50 bg-accent/10 text-accent hover:bg-accent hover:text-canvas font-mono text-xs font-medium transition-colors rounded-sm"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>connect on WhatsApp</span>
            </a>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-borderline bg-surface hover:border-accent/60 font-mono text-xs transition-colors rounded-sm"
            >
              <span>explore {PROJECTS.length} builds</span>
              <Layers className="w-3.5 h-3.5 text-muted" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-3 py-2.5 font-mono text-xs text-muted hover:text-ink transition-colors"
            >
              <span>start a brief</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-3 border border-borderline bg-surface divide-x divide-borderline rounded-sm">
            <div className="p-3 sm:p-4">
              <div className="font-mono text-xl sm:text-2xl font-semibold tracking-tight">
                {PROJECTS.length}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted mt-0.5">
                Projects
              </div>
            </div>
            <div className="p-3 sm:p-4">
              <div className="font-mono text-xl sm:text-2xl font-semibold tracking-tight">
                3+
              </div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted mt-0.5">
                Months Prod
              </div>
            </div>
            <div className="p-3 sm:p-4">
              <div className="font-mono text-xl sm:text-2xl font-semibold tracking-tight">
                4+
              </div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted mt-0.5">
                Platforms
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Interactive System Architecture Diagram */}
      <div className="lg:col-span-6 arch-grid p-6 sm:p-10 flex flex-col justify-between bg-surface/40 relative">
        <div className="flex items-center justify-between font-mono text-[11px] text-muted mb-6">
          <div className="flex items-center gap-2">
            <span className="text-accent">[00]</span>
            <span>SYSTEM_TOPOLOGY // INTERACTIVE</span>
          </div>
          <span className="px-2 py-0.5 border border-borderline bg-canvas rounded-sm">
            click node to inspect
          </span>
        </div>

        {/* SVG Orthogonal Connector Layer + Nodes */}
        <div className="relative w-full max-w-md mx-auto my-4 select-none">
          {/* Client Node */}
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setActiveNode('client')}
              className={`arch-node w-56 p-3.5 border border-borderline bg-elevated text-left rounded-sm ${
                activeNode === 'client' ? 'active' : ''
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  01 / edge
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              </div>
              <div className="font-mono text-sm font-medium">Client / React &amp; Next.js</div>
              <div className="font-mono text-[10px] text-muted mt-1">
                TypeScript · Vite · Framer Motion
              </div>
            </button>
          </div>

          {/* Connector 1 */}
          <div className="flex justify-center relative h-14">
            <svg className="w-24 h-full overflow-visible" viewBox="0 0 96 56" fill="none">
              <path d="M48 0 V56" stroke="var(--border-line)" strokeWidth="1.2" />
              <path d="M48 0 V56" stroke="var(--accent)" strokeWidth="1.5" className="flow-line" />
            </svg>
            <span className="absolute top-1/2 -translate-y-1/2 font-mono text-[10px] px-2 py-0.5 border border-accent/40 bg-canvas text-accent rounded-sm">
              HTTPS / WS
            </span>
          </div>

          {/* API Node */}
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setActiveNode('api')}
              className={`arch-node w-60 p-3.5 border border-borderline bg-elevated text-left rounded-sm ${
                activeNode === 'api' ? 'active' : ''
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  02 / core service
                </span>
                <span className="font-mono text-[10px] text-accent">-35% query</span>
              </div>
              <div className="font-mono text-sm font-medium">API / FastAPI · Node · Spring</div>
              <div className="font-mono text-[10px] text-muted mt-1">
                REST · JWT · OAuth 2.0 · RBAC
              </div>
            </button>
          </div>

          {/* Branching Connector 2 */}
          <div className="relative h-14 w-full">
            <svg className="w-full h-full" viewBox="0 0 400 56" fill="none" preserveAspectRatio="none">
              <path d="M200 0 V28 H96 V56" stroke="var(--border-line)" strokeWidth="1.2" />
              <path d="M200 0 V28 H304 V56" stroke="var(--border-line)" strokeWidth="1.2" />
              <path
                d="M200 0 V28 H96 V56"
                stroke="var(--accent)"
                strokeWidth="1.5"
                className="flow-line"
              />
              <path
                d="M200 0 V28 H304 V56"
                stroke="var(--accent)"
                strokeWidth="1.5"
                className="flow-line-slow"
              />
            </svg>
            <span className="hidden sm:inline-block absolute top-1/2 -translate-y-1/2 left-[19%] font-mono text-[10px] px-1.5 py-0.5 border border-borderline bg-canvas text-muted rounded-sm">
              SQL / ORM
            </span>
            <span className="hidden sm:inline-block absolute top-1/2 -translate-y-1/2 right-[19%] font-mono text-[10px] px-1.5 py-0.5 border border-accent/40 bg-canvas text-accent rounded-sm">
              RAG / LLM
            </span>
          </div>

          {/* Bottom Nodes */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => setActiveNode('db')}
              className={`arch-node p-3.5 border border-borderline bg-elevated text-left rounded-sm ${
                activeNode === 'db' ? 'active' : ''
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  03 / data
                </span>
                <span className="font-mono text-[10px] text-accent">-40%</span>
              </div>
              <div className="font-mono text-xs sm:text-sm font-medium">Postgres · Mongo</div>
              <div className="font-mono text-[10px] text-muted mt-1">
                Redis · Supabase · Alembic
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveNode('ai')}
              className={`arch-node p-3.5 border border-borderline bg-elevated text-left rounded-sm ${
                activeNode === 'ai' ? 'active' : ''
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  04 / ai
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-amberx" />
              </div>
              <div className="font-mono text-xs sm:text-sm font-medium">LLM Pipeline</div>
              <div className="font-mono text-[10px] text-muted mt-1">
                Gemini · Sarvam · LangChain
              </div>
            </button>
          </div>
        </div>

        {/* Node Inspector Bar */}
        <div className="mt-6 border border-borderline bg-canvas p-4 rounded-sm font-mono text-xs">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-ink font-semibold">{nodeInfo.title}</span>
            <span className="text-[10px] px-2 py-0.5 border border-accent/40 text-accent rounded-sm">
              {nodeInfo.tag}
            </span>
          </div>
          <p className="text-muted text-[11px] leading-relaxed">{nodeInfo.desc}</p>
        </div>
      </div>
    </section>
  );
}
