import React, { useState } from 'react';
import { Send, MessageCircle, Mail, Github, Linkedin, Phone, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ContactSection({ onCopy, onOpenResume }) {
  const [name, setName] = useState('');
  const [engagement, setEngagement] = useState('Web app build');
  const [brief, setBrief] = useState('');
  const [showJson, setShowJson] = useState(false);

  const getPayload = () => ({
    name: name.trim() || 'Guest',
    engagement,
    brief: brief.trim() || '(no details entered yet)',
    timestamp: new Date().toISOString(),
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const jsonStr = JSON.stringify(getPayload(), null, 2);
    setShowJson(true);
    onCopy(jsonStr, 'Brief JSON prepared & copied');
  };

  const whatsappBriefUrl = `https://wa.me/${PROFILE.phoneRaw}?text=${encodeURIComponent(
    `Hi Uday, I'm ${name.trim() || 'reaching out'} regarding: ${engagement}.\n\nBrief: ${
      brief.trim() || 'Would love to discuss a project.'
    }`
  )}`;

  const gmailBriefUrl = `${PROFILE.gmailUrl}&su=${encodeURIComponent(
    `[${engagement}] Project Brief from ${name.trim() || 'Portfolio Visitor'}`
  )}&body=${encodeURIComponent(
    `Hi Uday,\n\nName: ${name.trim() || 'Guest'}\nEngagement: ${engagement}\n\nBrief:\n${
      brief.trim() || '(please add details)'
    }`
  )}`;

  return (
    <section id="contact" className="grid grid-cols-1 lg:grid-cols-12">
      <div className="lg:col-span-5 p-6 sm:p-10 lg:border-r border-b lg:border-b-0 border-borderline reveal">
        <div className="font-mono text-[11px] text-accent tracking-widest uppercase mb-2">
          [05] Contact
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4">
          Let&apos;s build something solid.
        </h2>
        <p className="text-sm text-muted leading-relaxed mb-6">
          Reach out directly on WhatsApp, email, or draft your project brief here and send it in one click.
        </p>

        {/* Direct Action Buttons */}
        <div className="flex flex-wrap gap-2.5 mb-8">
          <a
            href={PROFILE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2 bg-accent text-canvas font-mono text-xs font-medium hover:opacity-90 transition-opacity rounded-sm"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp ({PROFILE.phoneDisplay})</span>
          </a>
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-2 px-3.5 py-2 border border-borderline bg-surface hover:border-accent/60 font-mono text-xs transition-colors rounded-sm"
          >
            <FileText className="w-3.5 h-3.5 text-accent" />
            <span>View / Download Resume</span>
          </button>
        </div>

        <div className="space-y-3 font-mono text-xs border-t border-borderline pt-6">
          <div className="flex justify-between gap-4">
            <span className="text-muted">email (gmail)</span>
            <a
              href={PROFILE.gmailUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-accent transition-colors truncate"
            >
              <Mail className="w-3 h-3 text-accent shrink-0" />
              <span className="truncate">{PROFILE.email}</span>
            </a>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-muted">phone / whatsapp</span>
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
            >
              <Phone className="w-3 h-3 text-accent" />
              <span>{PROFILE.phoneDisplay}</span>
            </a>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-muted">location</span>
            <span>{PROFILE.location}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-muted">education</span>
            <span>B.Tech CSE, 2025 · 7.72 GPA</span>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-borderline/60">
            <span className="text-muted">profiles</span>
            <div className="flex items-center gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-accent transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-accent transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-7 p-6 sm:p-10 bg-surface/30 reveal">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="brief-name" className="block font-mono text-[11px] text-muted mb-1.5">
                name
              </label>
              <input
                id="brief-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Rivera"
                className="w-full px-3 py-2 text-sm border border-borderline bg-canvas focus:border-accent focus:outline-none rounded-sm"
              />
            </div>
            <div>
              <label htmlFor="brief-type" className="block font-mono text-[11px] text-muted mb-1.5">
                engagement
              </label>
              <select
                id="brief-type"
                value={engagement}
                onChange={(e) => setEngagement(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-borderline bg-canvas focus:border-accent focus:outline-none rounded-sm"
              >
                <option value="Web app build">Web app build (fixed scope)</option>
                <option value="AI feature integration">AI feature / RAG assistant</option>
                <option value="Performance sprint">Performance sprint (1 week)</option>
                <option value="Interface polish">Interface &amp; motion polish</option>
                <option value="Full-time role">Full-time engineering role</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="brief-msg" className="block font-mono text-[11px] text-muted mb-1.5">
              brief
            </label>
            <textarea
              id="brief-msg"
              rows="3"
              required
              value={brief}
              onChange={(e) => setBrief(e.target.value)}
              placeholder="Two-line overview of the goal, timeline, and what already exists..."
              className="w-full px-3 py-2 text-sm border border-borderline bg-canvas focus:border-accent focus:outline-none rounded-sm resize-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={whatsappBriefUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-canvas font-mono text-xs font-medium hover:opacity-90 transition-opacity rounded-sm"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>send on WhatsApp</span>
              </a>

              <a
                href={gmailBriefUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 border border-borderline bg-canvas hover:border-accent/60 font-mono text-xs rounded-sm"
              >
                <Mail className="w-3.5 h-3.5 text-muted" />
                <span>email via Gmail</span>
              </a>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-3.5 py-2 bg-ink text-canvas font-mono text-xs font-medium hover:opacity-90 transition-opacity rounded-sm"
              >
                <span>copy json</span>
                <Send className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setShowJson((prev) => !prev)}
                className="px-3 py-2 border border-borderline bg-canvas hover:border-accent/60 font-mono text-xs text-muted hover:text-ink rounded-sm"
              >
                {'{}'} json
              </button>
            </div>
            <span className="font-mono text-[10px] text-muted">no data stored on server</span>
          </div>
        </form>

        {showJson && (
          <pre className="mt-4 p-4 border border-borderline bg-canvas font-mono text-xs text-muted overflow-x-auto rounded-sm">
            {JSON.stringify(getPayload(), null, 2)}
          </pre>
        )}
      </div>
    </section>
  );
}
