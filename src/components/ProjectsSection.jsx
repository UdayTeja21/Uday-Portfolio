import React, { useState, useMemo } from 'react';
import { Filter, ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

const CATEGORIES = ['All', 'AI Systems', 'Full-Stack', 'Enterprise & Civic'];

export default function ProjectsSection({ onSelectProject, onSpotlightMove }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const catOk = activeCategory === 'All' || p.category === activeCategory;
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return catOk && qOk;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="projects" className="border-b border-borderline">
      <div className="p-6 sm:p-10 border-b border-borderline flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="reveal">
          <div className="font-mono text-[11px] text-accent tracking-widest uppercase mb-2">
            [01] Selected Builds
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Systems built to be used, not just demoed.
          </h2>
          <p className="text-sm text-muted mt-2 max-w-xl">
            Click any card to inspect architecture notes, tech stack, and build constraints.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 reveal">
          <div className="relative">
            <Filter className="w-3.5 h-3.5 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by tech or name..."
              className="w-full sm:w-48 pl-8 pr-3 py-1.5 font-mono text-xs border border-borderline bg-surface focus:border-accent focus:outline-none rounded-sm"
            />
          </div>
          <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
            {CATEGORIES.map((cat) => {
              const count =
                cat === 'All'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === cat).length;
              const active = cat === activeCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-2.5 py-1.5 border rounded-sm transition-colors ${
                    active
                      ? 'border-accent bg-accent/10 text-accent'
                      : 'border-borderline bg-surface text-muted hover:text-ink hover:border-accent/40'
                  }`}
                >
                  {cat} <span className="opacity-60">{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="p-12 text-center font-mono text-xs text-muted">
          No matching projects found. Clear your filter to view all {PROJECTS.length} builds.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-borderline gap-[1px]">
          {filteredProjects.map((p) => {
            const badgeClass =
              p.status === 'In Progress'
                ? 'text-amberx border-amberx/40 bg-amberx/5'
                : 'text-muted border-borderline';

            return (
              <article
                key={p.id}
                onClick={() => onSelectProject(p)}
                onMouseMove={onSpotlightMove}
                className="bg-canvas p-6 flex flex-col justify-between spotlight-card cursor-pointer group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                      {p.category}
                    </span>
                    <span
                      className={`font-mono text-[10px] px-1.5 py-0.5 border rounded-sm ${badgeClass}`}
                    >
                      {p.status}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight group-hover:text-accent transition-colors mb-2">
                    {p.name}
                  </h3>
                  <p className="text-xs text-muted leading-relaxed mb-5">{p.description}</p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-5 font-mono text-[10px] text-muted">
                    {p.tags.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 border border-borderline bg-surface rounded-sm"
                      >
                        {t}
                      </span>
                    ))}
                    {p.tags.length > 4 && (
                      <span className="px-1.5 py-0.5 text-muted">+{p.tags.length - 4}</span>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-borderline/70 font-mono text-[11px]">
                    <span className="text-ink group-hover:text-accent transition-colors flex items-center gap-1">
                      case study <ArrowUpRight className="w-3 h-3" />
                    </span>

                    <div className="flex items-center gap-3 text-muted">
                      {p.demoUrl && (
                        <a
                          href={p.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 hover:text-accent transition-colors"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span>live</span>
                        </a>
                      )}
                      {p.srcUrl && (
                        <a
                          href={p.srcUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 hover:text-ink transition-colors"
                        >
                          <Github className="w-3 h-3" />
                          <span>src</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
