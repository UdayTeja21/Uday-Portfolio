import React from 'react';
import { EXPERIENCES } from '../data/portfolioData';

export default function ExperienceSection({ onSpotlightMove }) {
  return (
    <section id="experience" className="border-b border-borderline">
      <div className="p-6 sm:p-10 border-b border-borderline reveal">
        <div className="font-mono text-[11px] text-accent tracking-widest uppercase mb-2">
          [02] Experience
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
          From trainee to production engineer.
        </h2>
      </div>

      <div className="divide-y divide-borderline">
        {EXPERIENCES.map((exp) => (
          <article
            key={exp.company}
            onMouseMove={onSpotlightMove}
            className="p-6 sm:p-10 spotlight-card reveal"
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-5">
              <div>
                <div className="flex items-center gap-3 flex-wrap">
                  <h3 className="text-xl font-semibold tracking-tight">{exp.company}</h3>
                  <span
                    className={`font-mono text-[10px] px-2 py-0.5 border rounded-sm ${
                      exp.isPrimary
                        ? 'border-accent/40 text-accent'
                        : 'border-borderline text-muted'
                    }`}
                  >
                    {exp.badge}
                  </span>
                </div>
                <div className="font-mono text-xs text-muted mt-1">{exp.subtitle}</div>
              </div>
              <div className="font-mono text-xs text-muted md:text-right shrink-0">
                <div>{exp.period}</div>
                <div>{exp.location}</div>
              </div>
            </div>

            <div
              className={`grid grid-cols-2 ${
                exp.metrics.length === 4 ? 'sm:grid-cols-4' : 'sm:grid-cols-3 max-w-lg'
              } gap-2 mb-5 font-mono text-xs`}
            >
              {exp.metrics.map((m) => (
                <div
                  key={m.label}
                  className="p-2.5 border border-borderline bg-surface rounded-sm"
                >
                  <span className="text-accent font-semibold">{m.value}</span>{' '}
                  <span className="text-muted text-[11px]">{m.label}</span>
                </div>
              ))}
            </div>

            <ul className="space-y-2 text-sm text-muted leading-relaxed mb-5 max-w-4xl">
              {exp.bullets.map((b, i) => (
                <li key={i} className="flex gap-2.5">
                  <span className="font-mono text-accent shrink-0">▸</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5 font-mono text-[10px] text-muted">
              {exp.tags.map((t) => (
                <span
                  key={t}
                  className="px-2 py-0.5 border border-borderline bg-surface rounded-sm"
                >
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
