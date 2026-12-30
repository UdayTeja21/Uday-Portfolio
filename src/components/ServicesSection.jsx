import React from 'react';
import { MessageCircle, Mail } from 'lucide-react';
import { SERVICES, WORKFLOW_STEPS, PROFILE } from '../data/portfolioData';

export default function ServicesSection({ onSpotlightMove }) {
  return (
    <section id="services" className="border-b border-borderline">
      <div className="p-6 sm:p-10 border-b border-borderline flex flex-col md:flex-row md:items-end justify-between gap-6 reveal">
        <div>
          <div className="font-mono text-[11px] text-accent tracking-widest uppercase mb-2">
            [04] Freelance
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Direct help on the build — no agency layers.
          </h2>
        </div>
        <div className="font-mono text-xs text-muted border border-borderline bg-surface px-3 py-2 rounded-sm shrink-0">
          Replies within 24h · {PROFILE.timezone}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-borderline gap-[1px] border-b border-borderline">
        {SERVICES.map((srv) => (
          <div
            key={srv.num}
            onMouseMove={onSpotlightMove}
            className="bg-canvas p-6 spotlight-card reveal"
          >
            <div className="font-mono text-[11px] text-accent mb-3">{srv.num}</div>
            <h3 className="font-semibold mb-2">{srv.title}</h3>
            <p className="text-xs text-muted leading-relaxed mb-4">{srv.desc}</p>
            <ul className="font-mono text-[10px] text-muted space-y-1.5">
              {srv.points.map((pt) => (
                <li key={pt}>+ {pt}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Workflow Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-borderline bg-surface/40 font-mono text-xs border-b border-borderline">
        {WORKFLOW_STEPS.map((w) => (
          <div key={w.step} className="p-5">
            <span className="text-muted text-[10px]">{w.step}</span>
            <div className="font-semibold text-ink mt-1">{w.title}</div>
            <p className="text-[11px] text-muted mt-1 font-sans">{w.desc}</p>
          </div>
        ))}
      </div>

      {/* Quick CTA Banner (from older site reference) */}
      <div className="p-6 sm:p-10 bg-surface/20 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h3 className="text-xl font-semibold tracking-tight">Have something in mind?</h3>
          <p className="text-xs sm:text-sm text-muted mt-1">
            Send a two-line brief on WhatsApp or email and get back a scope, timeline, and fixed estimate — usually within a day.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={PROFILE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-accent text-canvas font-mono text-xs font-medium hover:opacity-90 transition-opacity rounded-sm"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Start on WhatsApp</span>
          </a>
          <a
            href={`${PROFILE.gmailUrl}&su=${encodeURIComponent('Project Brief for Uday Teja')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 border border-borderline bg-surface hover:border-accent/60 font-mono text-xs transition-colors rounded-sm"
          >
            <Mail className="w-3.5 h-3.5 text-muted" />
            <span>Email a brief</span>
          </a>
        </div>
      </div>
    </section>
  );
}
