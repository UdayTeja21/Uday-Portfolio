import React, { useState, useEffect, useRef } from 'react';
import { Search } from 'lucide-react';
import { PROJECTS, CLI_SNIPPETS, PROFILE } from '../data/portfolioData';

export default function CommandPalette({
  isOpen,
  onClose,
  onToggleTheme,
  onCopy,
  onSelectProject,
  onOpenResume,
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const items = [
    {
      group: 'Action',
      label: 'View / Download Resume (PDF)',
      action: onOpenResume,
    },
    {
      group: 'Action',
      label: `Connect on WhatsApp (${PROFILE.phoneDisplay})`,
      action: () => window.open(PROFILE.whatsappUrl, '_blank', 'noopener,noreferrer'),
    },
    {
      group: 'Action',
      label: 'Toggle Light / Dark Theme',
      action: onToggleTheme,
    },
    {
      group: 'Action',
      label: 'Copy whoami.json',
      action: () => onCopy(CLI_SNIPPETS.whoami, 'Copied whoami.json'),
    },
    { group: 'Navigate', label: `Jump to Projects (${PROJECTS.length})`, action: () => (window.location.hash = '#projects') },
    { group: 'Navigate', label: 'Jump to System Architecture', action: () => (window.location.hash = '#architecture') },
    { group: 'Navigate', label: 'Jump to Experience', action: () => (window.location.hash = '#experience') },
    { group: 'Navigate', label: 'Jump to Stack & Credentials', action: () => (window.location.hash = '#stack') },
    { group: 'Navigate', label: 'Jump to Freelance Services', action: () => (window.location.hash = '#services') },
    { group: 'Navigate', label: 'Jump to Contact Brief', action: () => (window.location.hash = '#contact') },
    ...PROJECTS.map((p) => ({
      group: 'Project',
      label: `${p.name} — ${p.category}`,
      action: () => onSelectProject(p),
    })),
  ];

  const q = query.trim().toLowerCase();
  const matches = items.filter(
    (i) => !q || i.label.toLowerCase().includes(q) || i.group.toLowerCase().includes(q)
  );

  return (
    <div className="fixed inset-0 z-50">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/65 backdrop-blur-sm"
      />
      <div className="relative z-10 max-w-xl mx-auto mt-[12vh] px-4">
        <div className="border border-borderline bg-canvas rounded-sm shadow-2xl overflow-hidden">
          <div className="flex items-center gap-3 px-4 py-3 border-b border-borderline bg-surface">
            <Search className="w-4 h-4 text-muted" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Jump to section, project, resume, or WhatsApp..."
              className="w-full bg-transparent text-sm font-mono focus:outline-none placeholder:text-muted"
            />
            <kbd className="font-mono text-[10px] px-1.5 py-0.5 border border-borderline text-muted rounded-sm">
              ESC
            </kbd>
          </div>

          <div className="max-h-80 overflow-y-auto divide-y divide-borderline/50 font-mono text-xs">
            {matches.length === 0 ? (
              <div className="px-4 py-6 text-center text-muted">No commands found.</div>
            ) : (
              matches.map((m, idx) => (
                <button
                  key={`${m.group}-${idx}`}
                  type="button"
                  onClick={() => {
                    onClose();
                    m.action();
                  }}
                  className="w-full px-4 py-2.5 flex items-center justify-between text-left hover:bg-surface transition-colors"
                >
                  <span className="text-ink truncate pr-3">{m.label}</span>
                  <span className="text-[10px] text-muted uppercase shrink-0">{m.group}</span>
                </button>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
