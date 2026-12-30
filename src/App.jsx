import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import StackSection from './components/StackSection';
import ServicesSection from './components/ServicesSection';
import ContactSection from './components/ContactSection';
import CaseStudyModal from './components/CaseStudyModal';
import ResumeModal from './components/ResumeModal';
import CommandPalette from './components/CommandPalette';
import { PROFILE } from './data/portfolioData';

const MARQUEE_ITEMS = [
  'TypeScript',
  'FastAPI',
  'Spring Boot',
  'PostgreSQL',
  'Docker',
  'AI Systems',
  'Design Systems',
  'React & Next.js',
  'Redis Pub/Sub',
];

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [cmdkOpen, setCmdkOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [scrollPct, setScrollPct] = useState(0);
  const [istClock, setIstClock] = useState('HYD --:--:-- IST');

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
  }, []);

  useEffect(() => {
    if (!toastMsg) return;
    const t = setTimeout(() => setToastMsg(''), 2600);
    return () => clearTimeout(t);
  }, [toastMsg]);

  const copyText = useCallback(
    (text, label = 'Copied to clipboard') => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(() => showToast(label))
          .catch(() => showToast('Copy unavailable'));
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
          showToast(label);
        } catch {
          showToast('Copy unavailable');
        }
        document.body.removeChild(ta);
      }
    },
    [showToast]
  );

  const toggleTheme = useCallback(() => {
    const isDark = document.documentElement.classList.toggle('dark');
    try {
      localStorage.setItem('ut-theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleSpotlightMove = useCallback((e) => {
    const card = e.currentTarget;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, []);

  // Theme initialization
  useEffect(() => {
    try {
      const saved = localStorage.getItem('ut-theme');
      if (saved === 'light') {
        document.documentElement.classList.remove('dark');
      }
    } catch {
      // ignore
    }
  }, []);

  // Reveal observer
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('visible');
            obs.unobserve(en.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  // Live IST clock
  useEffect(() => {
    const tick = () => {
      try {
        const now = new Date();
        const ist = now.toLocaleTimeString('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour12: false,
        });
        setIstClock(`HYD ${ist} IST`);
      } catch {
        // ignore
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  // Scroll progress
  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.round((window.scrollY / max) * 100));
      setScrollPct(pct);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Global keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdkOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setCmdkOpen(false);
        setSelectedProject(null);
        setResumeOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      {/* Top scroll progress hairline */}
      <div
        className="fixed top-0 left-0 h-[2px] bg-accent z-50 transition-all duration-75"
        style={{ width: `${scrollPct}%` }}
      />

      <Header
        onOpenCmdk={() => setCmdkOpen(true)}
        onToggleTheme={toggleTheme}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main id="top" className="max-w-7xl mx-auto border-x border-borderline">
        <HeroSection onCopy={copyText} onOpenResume={() => setResumeOpen(true)} />

        {/* Marquee Strip */}
        <div className="border-b border-borderline bg-surface/60 py-2.5 overflow-hidden font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
          <div className="marquee-track">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <React.Fragment key={`${item}-${idx}`}>
                <span className="px-6">{item}</span>
                <span className="text-borderline">/</span>
              </React.Fragment>
            ))}
          </div>
        </div>

        <ProjectsSection
          onSelectProject={setSelectedProject}
          onSpotlightMove={handleSpotlightMove}
        />

        <ExperienceSection onSpotlightMove={handleSpotlightMove} />

        <StackSection onSpotlightMove={handleSpotlightMove} />

        <ServicesSection onSpotlightMove={handleSpotlightMove} />

        <ContactSection onCopy={copyText} onOpenResume={() => setResumeOpen(true)} />

        {/* Main Footer */}
        <footer className="border-t border-borderline px-6 sm:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] text-muted">
          <div>© 2026 {PROFILE.fullName}</div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="hover:text-accent transition-colors"
            >
              Resume
            </button>
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              WhatsApp
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink transition-colors"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.gmailUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink transition-colors"
            >
              Email
            </a>
          </div>
        </footer>
      </main>

      {/* Fixed IDE-Style Bottom Status Bar */}
      <div className="fixed bottom-0 inset-x-0 z-30 border-t border-borderline bg-canvas/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-8 flex items-center justify-between font-mono text-[10px] text-muted">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-ink">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span>main</span>
            </span>
            <span className="hidden sm:inline">available</span>
            <span className="text-borderline">|</span>
            <span>{istClock}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline">{scrollPct}%</span>
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="hover:text-accent transition-colors"
            >
              resume
            </button>
            <span className="text-borderline">|</span>
            <button
              type="button"
              onClick={() => setCmdkOpen(true)}
              className="hover:text-accent transition-colors"
            >
              ⌘K palette
            </button>
          </div>
        </div>
      </div>

      {/* Modals */}
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
        onCopy={copyText}
      />

      <CommandPalette
        isOpen={cmdkOpen}
        onClose={() => setCmdkOpen(false)}
        onToggleTheme={toggleTheme}
        onCopy={copyText}
        onSelectProject={setSelectedProject}
        onOpenResume={() => setResumeOpen(true)}
      />

      {/* Toast */}
      {toastMsg && (
        <div className="fixed bottom-12 right-4 z-50 px-4 py-2.5 border border-accent/50 bg-elevated font-mono text-xs text-ink shadow-lg rounded-sm">
          {toastMsg}
        </div>
      )}
    </>
  );
}
