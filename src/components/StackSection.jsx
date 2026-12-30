import React from 'react';
import { Code2, Layout, Server, Database, Sparkles, Container, Cpu } from 'lucide-react';
import { SKILLS, ACHIEVEMENTS } from '../data/portfolioData';

const ICON_MAP = {
  code: Code2,
  layout: Layout,
  server: Server,
  database: Database,
  sparkles: Sparkles,
  container: Container,
  cpu: Cpu,
};

export default function StackSection({ onSpotlightMove }) {
  return (
    <section id="stack" className="border-b border-borderline">
      <div className="p-6 sm:p-10 border-b border-borderline flex flex-col sm:flex-row sm:items-end justify-between gap-4 reveal">
        <div>
          <div className="font-mono text-[11px] text-accent tracking-widest uppercase mb-2">
            [03] Stack &amp; Credentials
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            The stack behind the shipped work.
          </h2>
        </div>
        <div className="font-mono text-xs text-muted">
          {SKILLS.length} domains · {ACHIEVEMENTS.length} verified milestones
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-borderline gap-[1px] border-b border-borderline">
        {SKILLS.map((s) => {
          const Icon = ICON_MAP[s.icon] || Code2;
          return (
            <div
              key={s.title}
              onMouseMove={onSpotlightMove}
              className="bg-canvas p-6 spotlight-card reveal"
            >
              <div className="flex items-center gap-2.5 mb-4">
                <Icon className="w-4 h-4 text-accent" />
                <h3 className="font-mono text-xs uppercase tracking-wider font-semibold">
                  {s.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-1.5 font-mono text-[11px] text-muted">
                {s.items.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 border border-borderline bg-surface rounded-sm hover:text-ink hover:border-accent/40 transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Achievements Strip */}
      <div className="p-6 sm:p-10">
        <div className="font-mono text-[11px] uppercase tracking-widest text-muted mb-5">
          Hackathons &amp; Recognition
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {ACHIEVEMENTS.map((a, idx) => {
            const isProg = a.tag === 'IN PROGRESS';
            return (
              <div
                key={idx}
                onMouseMove={onSpotlightMove}
                className="p-4 border border-borderline bg-surface/50 rounded-sm spotlight-card flex flex-col justify-between gap-3"
              >
                <p className="text-xs sm:text-[13px] text-ink/90 leading-relaxed">{a.text}</p>
                <span
                  className={`font-mono text-[10px] tracking-widest ${
                    isProg ? 'text-amberx' : 'text-accent'
                  }`}
                >
                  {a.tag}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
