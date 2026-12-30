import React, { useState } from 'react';
import {
  Search,
  Command,
  Sun,
  Moon,
  ArrowUpRight,
  Menu,
  X,
  FileText,
  MessageCircle,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Header({ onOpenCmdk, onToggleTheme, onOpenResume }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#projects', label: 'projects', num: '01' },
    { href: '#architecture', label: 'architecture', num: '02' },
    { href: '#experience', label: 'experience', num: '03' },
    { href: '#stack', label: 'stack', num: '04' },
    { href: '#services', label: 'services', num: '05' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-borderline bg-canvas/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
        {/* Brand */}
        <a href="#top" className="flex items-center gap-3 group shrink-0">
          <span className="w-8 h-8 border border-borderline bg-surface flex items-center justify-center font-mono text-xs font-semibold tracking-tight group-hover:border-accent transition-colors">
            {PROFILE.initials}
          </span>
          <div className="leading-tight hidden sm:block">
            <div className="text-sm font-semibold tracking-tight">{PROFILE.shortName}</div>
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-muted">
              <span className="w-1.5 h-1.5 rounded-full bg-accent status-dot" />
              <span>main</span>
            </div>
          </div>
        </a>

        {/* Center Nav */}
        <nav className="hidden lg:flex items-center gap-1 font-mono text-xs text-muted">
          {navLinks.map((link, idx) => (
            <React.Fragment key={link.href}>
              <a
                href={link.href}
                className="px-2.5 py-1.5 hover:text-ink transition-colors"
              >
                {link.label}
              </a>
              {idx < navLinks.length - 1 && <span className="text-borderline">·</span>}
            </React.Fragment>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-mono text-muted border border-borderline bg-surface hover:border-accent/60 hover:text-ink transition-colors rounded-sm"
            title="View or Download Resume"
          >
            <FileText className="w-3.5 h-3.5 text-accent" />
            <span className="hidden sm:inline">resume</span>
          </button>

          <button
            type="button"
            onClick={onOpenCmdk}
            className="flex items-center gap-2 px-3 py-1.5 text-xs font-mono text-muted border border-borderline bg-surface hover:border-accent/60 hover:text-ink transition-colors rounded-sm"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Search...</span>
            <kbd className="hidden md:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] border border-borderline bg-canvas text-muted rounded-sm">
              <Command className="w-2.5 h-2.5" />K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="p-1.5 border border-borderline bg-surface text-muted hover:text-ink hover:border-accent/60 transition-colors rounded-sm"
          >
            <Sun className="w-4 h-4 hidden dark:block" />
            <Moon className="w-4 h-4 block dark:hidden" />
          </button>

          <a
            href={PROFILE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-medium border border-accent/40 bg-accent/10 text-accent hover:bg-accent hover:text-canvas transition-colors rounded-sm"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>

          <a
            href="#contact"
            className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-medium border border-borderline bg-elevated hover:border-accent hover:text-accent transition-colors rounded-sm"
          >
            <span>contact</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
            className="lg:hidden p-1.5 border border-borderline bg-surface text-muted hover:text-ink rounded-sm"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-borderline bg-surface px-4 py-3 font-mono text-xs">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-muted hover:text-ink border-b border-borderline/60"
              >
                {link.num} / {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
              className="py-2 text-left text-ink hover:text-accent border-b border-borderline/60 flex items-center gap-2"
            >
              <FileText className="w-3.5 h-3.5 text-accent" />
              <span>View / Download Resume</span>
            </button>
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="py-2 text-accent flex items-center gap-2"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Connect on WhatsApp ↗</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
