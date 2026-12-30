import React, { useEffect } from 'react';
import {
  X,
  Printer,
  Download,
  MessageCircle,
  Mail,
  Github,
  Linkedin,
  ExternalLink,
  MapPin,
  Globe,
} from 'lucide-react';
import { PROFILE, SKILLS } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handlePrintPdf = () => {
    document.body.classList.add('printing-resume');
    const cleanup = () => {
      document.body.classList.remove('printing-resume');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    window.print();
    setTimeout(cleanup, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />

      <div className="relative z-10 w-full max-w-4xl border border-borderline bg-canvas rounded-sm shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-borderline bg-surface font-mono text-xs shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <span className="text-ink font-medium">Venkata_Uday_Teja_Gajula_Resume.pdf</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-accent text-canvas font-medium hover:opacity-90 transition-opacity rounded-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Save / Print PDF</span>
            </button>
            <button
              type="button"
              onClick={handlePrintPdf}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-borderline bg-canvas hover:border-accent/60 text-muted hover:text-ink rounded-sm"
              title="Print Resume"
            >
              <Printer className="w-3.5 h-3.5" />
            </button>
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-accent/40 bg-accent/10 text-accent hover:bg-accent hover:text-canvas transition-colors rounded-sm"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume"
              className="p-1.5 text-muted hover:text-ink"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Exact Resume Document Body */}
        <div className="overflow-y-auto p-4 sm:p-8 bg-surface/40">
          <div
            id="resume-printable"
            className="bg-white text-[#0F1115] p-6 sm:p-10 rounded-sm border border-[#D2CFC6] shadow-sm max-w-[820px] mx-auto font-sans text-[12.5px] leading-relaxed"
          >
            {/* Header */}
            <header className="border-b border-[#D2CFC6] pb-3.5 mb-3.5">
              <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#0F1115]">
                Venkata Uday Teja Gajula
              </h1>
              <p className="text-xs sm:text-[13px] font-medium text-[#1F2937] mt-0.5">
                Full Stack Software Engineer | React, TypeScript, Node.js, FastAPI, PostgreSQL
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#1F2937] mt-2.5">
                <a
                  href={PROFILE.gmailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#0A7B4F] underline-offset-2 hover:underline"
                >
                  <Mail className="w-3 h-3" />
                  {PROFILE.email}
                </a>
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#0A7B4F] underline-offset-2 hover:underline"
                >
                  <MessageCircle className="w-3 h-3" />
                  {PROFILE.phoneDisplay}
                </a>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  Kakinada, Andhra Pradesh, India
                </span>
                <a
                  href={PROFILE.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#0A7B4F] underline-offset-2 hover:underline"
                >
                  <Globe className="w-3 h-3" />
                  uday-portfolio.base44.app/
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#0A7B4F] underline-offset-2 hover:underline"
                >
                  <Linkedin className="w-3 h-3" />
                  linkedin.com/in/uday-teja-248664245
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#0A7B4F] underline-offset-2 hover:underline"
                >
                  <Github className="w-3 h-3" />
                  github.com/UdayTeja21
                </a>
              </div>
            </header>

            {/* Profile Summary */}
            <section className="mb-3.5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#0F1115] border-b border-[#D1D5DB] pb-1 mb-1.5">
                Profile Summary
              </h2>
              <p className="text-xs text-[#1F2937] leading-relaxed">
                Full Stack Software Engineer (B.Tech CSE, 2025) architecting scalable web applications, RESTful microservices, and AI-driven platforms using React.js, TypeScript, Node.js, FastAPI, and PostgreSQL. Delivered 4+ production systems - cutting API p95 latency by 35–40%, elevating automated test coverage to 85%+, and reducing manual screening overhead by 60% through Docker, CI/CD, and Agile execution.
              </p>
            </section>

            {/* Experience */}
            <section className="mb-3.5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#0F1115] border-b border-[#D1D5DB] pb-1 mb-2">
                Experience
              </h2>
              <div className="space-y-3">
                {/* Globalco */}
                <div>
                  <div className="flex flex-wrap justify-between items-baseline gap-2">
                    <div className="text-xs">
                      <span className="font-bold text-[#0F1115]">Full Stack Developer</span>,{' '}
                      <span className="italic">Globalco</span>
                    </div>
                    <div className="text-[11px] text-[#374151]">
                      09/2026 – 11/2026 · Hyderabad
                    </div>
                  </div>
                  <div className="text-xs font-semibold text-[#0F1115] mt-0.5">
                    Project: Enterprise Project Management &amp; RBAC Platform
                  </div>
                  <div className="text-xs text-[#1F2937] mb-1">
                    <span className="font-semibold">Description:</span> Delivered an enterprise RBAC platform to streamline multi-squad workflows, security permissions, and releases across 3 environments.
                  </div>
                  <ul className="list-disc pl-4 space-y-0.5 text-xs text-[#1F2937]">
                    <li>
                      Engineered 15+ UI components (<span className="font-semibold">React.js, TypeScript, Vite</span>) and 12+ REST APIs (<span className="font-semibold">FastAPI, PostgreSQL, Alembic</span>), cutting p95 latency by 35% and admin workflow time by 30%.
                    </li>
                    <li>
                      Automated tests (<span className="font-semibold">Playwright, Node.js Test Runner</span>) to 85%+ coverage, set up GitHub Actions CI/CD pipelines, and resolved 25+ incidents in Agile sprints.
                    </li>
                  </ul>
                </div>

                {/* Infosys Springboard */}
                <div>
                  <div className="flex flex-wrap justify-between items-baseline gap-2">
                    <div className="text-xs">
                      <span className="font-bold text-[#0F1115]">Full Stack Developer Intern</span>,{' '}
                      <span className="italic">Infosys Springboard</span>
                    </div>
                    <div className="text-[11px] text-[#374151]">
                      08/2025 – 11/2025 · Remote
                    </div>
                  </div>
                  <div className="text-xs font-semibold text-[#0F1115] mt-0.5">
                    Project: Civix – Digital Civic Engagement Platform
                  </div>
                  <div className="text-xs text-[#1F2937] mb-1">
                    <span className="font-semibold">Description:</span> Created a civic platform where citizens submit petitions, vote in real-time polls, and track issues with officials via role-based dashboards.
                  </div>
                  <ul className="list-disc pl-4 space-y-0.5 text-xs text-[#1F2937]">
                    <li>
                      Implemented full-stack modules (<span className="font-semibold">React.js, Node.js, Express.js, MongoDB</span>) supporting 500+ active users across citizen and official dashboards.
                    </li>
                    <li>
                      Optimized queries with MongoDB compound indexing to cut server response latency by 40%, coordinated Git releases, and led weekly <span className="font-semibold">Agile</span> sprint demos.
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Personal Projects */}
            <section className="mb-3.5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#0F1115] border-b border-[#D1D5DB] pb-1 mb-2">
                Personal Projects
              </h2>
              <div className="space-y-3">
                {/* DeltaTest AI */}
                <div>
                  <div className="flex flex-wrap justify-between items-baseline gap-2">
                    <div className="text-xs font-bold text-[#0F1115] flex items-center gap-1.5">
                      <span>DeltaTest AI – Autonomous Git-Commit Test Agent</span>
                      <a
                        href="https://deltatest-ai.onrender.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#0A7B4F] hover:underline inline-flex items-center gap-0.5 text-[11px] font-normal"
                      >
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </div>
                    <span className="text-[11px] text-[#374151]">11/2026 – 12/2026</span>
                  </div>
                  <div className="text-[11px] italic text-[#374151] mb-0.5">
                    Python | Docker | pytest | Gemini AI APIs | Git | AST |{' '}
                    <a
                      href="https://deltatest-ai.onrender.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0A7B4F] hover:underline"
                    >
                      https://deltatest-ai.onrender.com/
                    </a>
                  </div>
                  <div className="text-xs text-[#1F2937] mb-1">
                    <span className="font-semibold">Description:</span> Authored a $0-cost <span className="font-semibold">Python</span> Git-commit agent that parses diffs and AST context to auto-generate and run <span className="font-semibold">pytest</span> suites using Gemini AI.
                  </div>
                  <ul className="list-disc pl-4 space-y-0.5 text-xs text-[#1F2937]">
                    <li>
                      <span className="font-semibold">Hardened Docker</span> sandboxing (--network none, non-root, CPU/memory/PID caps) via git archive with 1-attempt self-correction and exponential 429 backoff.
                    </li>
                    <li>
                      <span className="font-semibold">Shipped</span> a 4-command CLI and web dashboard for streamlined local developer workflows.
                    </li>
                  </ul>
                </div>

                {/* IntelliHire AI */}
                <div>
                  <div className="flex flex-wrap justify-between items-baseline gap-2">
                    <div className="text-xs font-bold text-[#0F1115] flex items-center gap-1.5">
                      <span>IntelliHire AI – Enterprise AI Recruitment Platform</span>
                      <a
                        href="https://intellihire-ai-eight.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#0A7B4F] hover:underline inline-flex items-center gap-0.5 text-[11px] font-normal"
                      >
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </div>
                    <span className="text-[11px] text-[#374151]">06/2026 – 08/2026</span>
                  </div>
                  <div className="text-[11px] italic text-[#374151] mb-0.5">
                    React.js | Next.js | FastAPI | PostgreSQL | Tailwind CSS | Gemini AI APIs |{' '}
                    <a
                      href="https://intellihire-ai-eight.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0A7B4F] hover:underline"
                    >
                      https://intellihire-ai-eight.vercel.app/
                    </a>
                  </div>
                  <div className="text-xs text-[#1F2937] mb-1">
                    <span className="font-semibold">Description:</span> Launched an AI recruitment platform automating resume-to-JD matching, mock interviews, and hiring analytics dashboards.
                  </div>
                  <ul className="list-disc pl-4 space-y-0.5 text-xs text-[#1F2937]">
                    <li>
                      <span className="font-semibold">Integrated</span> semantic matching, mock interviews, and Recharts dashboards (<span className="font-semibold">React.js, Next.js, FastAPI, PostgreSQL, Tailwind CSS</span>), cutting screening effort by 60% and boosting load speed by 30%.
                    </li>
                    <li>
                      <span className="font-semibold">Deployed</span> containerized multi-service backend and frontend apps on <span className="font-semibold">Vercel</span> and <span className="font-semibold">Render</span>, sustaining 99.9% uptime.
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Technical Skills */}
            <section className="mb-3.5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#0F1115] border-b border-[#D1D5DB] pb-1 mb-1.5">
                Technical Skills
              </h2>
              <div className="space-y-0.5 text-xs text-[#1F2937]">
                {SKILLS.map((s) => (
                  <div key={s.title}>
                    <span className="font-bold text-[#0F1115]">{s.title} —</span>{' '}
                    <span>{s.items.join(', ')}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Education */}
            <section className="mb-3.5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#0F1115] border-b border-[#D1D5DB] pb-1 mb-1.5">
                Education
              </h2>
              <div className="flex flex-wrap justify-between items-baseline gap-2 text-xs">
                <div>
                  <span className="font-bold text-[#0F1115]">
                    B.Tech, Computer Science and Engineering
                  </span>
                  , <span className="italic">Aditya Engineering College</span>
                  <div>GPA: 7.72/10</div>
                </div>
                <div className="text-[11px] text-[#374151] text-right">
                  <div>2021 – 2025</div>
                  <div>Surampalem, Andhra Pradesh</div>
                </div>
              </div>
            </section>

            {/* Achievements */}
            <section>
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#0F1115] border-b border-[#D1D5DB] pb-1 mb-1.5">
                Achievements
              </h2>
              <ul className="list-disc pl-4 space-y-0.5 text-xs text-[#1F2937]">
                <li>
                  Ranked in the <span className="font-semibold">Top 1%</span> (Top 200 out of 20,000+ teams) nationwide at Smart India Hackathon (SIH) 2024.
                </li>
                <li>
                  Solved <span className="font-semibold">210+</span> algorithmic and data structure problems across LeetCode and GeeksforGeeks.
                </li>
                <li>
                  Earned 5-star proficiency badges in <span className="font-semibold">Python</span> and <span className="font-semibold">C++</span> and a 4-star badge in <span className="font-semibold">Java</span> on HackerRank.
                </li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
