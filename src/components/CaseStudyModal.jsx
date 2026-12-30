import React, { useEffect } from 'react';
import { X, ExternalLink, Github } from 'lucide-react';

export default function CaseStudyModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [project]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/65 backdrop-blur-sm"
      />
      <div className="relative z-10 max-w-2xl mx-auto my-8 sm:my-16 px-4">
        <div className="border border-borderline bg-canvas rounded-sm shadow-2xl overflow-hidden">
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-borderline bg-surface font-mono text-xs">
            <span className="text-accent uppercase tracking-wider">{project.category}</span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="p-1 text-muted hover:text-ink"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-6 sm:p-8 space-y-5 max-h-[75vh] overflow-y-auto">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-2xl font-bold tracking-tight">{project.name}</h3>
                {project.period && (
                  <span className="font-mono text-xs text-muted">{project.period}</span>
                )}
              </div>
              <p className="font-mono text-xs text-muted mt-1">repo://{project.slug}</p>
            </div>

            <p className="text-sm text-muted leading-relaxed">{project.description}</p>

            <div className="border-t border-borderline pt-4">
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted mb-2">
                Architecture &amp; Scope
              </div>
              <p className="text-sm text-ink/90 leading-relaxed">{project.arch}</p>
            </div>

            <div className="border-t border-borderline pt-4">
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted mb-2">
                Stack
              </div>
              <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                {project.tags.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 border border-borderline bg-surface rounded-sm text-ink"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-borderline pt-4 font-mono text-xs">
              <div className="flex items-center gap-3">
                <span className="text-muted">status: {project.status.toLowerCase()}</span>
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-accent hover:underline"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Live Demo</span>
                  </a>
                )}
                {project.srcUrl && (
                  <a
                    href={project.srcUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-ink hover:text-accent"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>Source</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="px-3 py-1.5 border border-borderline bg-surface hover:border-accent hover:text-accent rounded-sm"
              >
                close [esc]
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
