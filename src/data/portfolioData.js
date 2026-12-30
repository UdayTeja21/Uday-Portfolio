export const PROFILE = {
  initials: 'UT',
  shortName: 'Uday Teja',
  fullName: 'Venkata Uday Teja Gajula',
  roleLine: 'Software Engineer · Full Stack (MERN) · Python · FastAPI · AI Systems',
  summary:
    'I build production web applications, RESTful APIs, and AI-integrated workflows—focused on clean architecture, measurable latency drops, and interfaces that feel engineered.',
  resumeSummary:
    'Full Stack Software Engineer (B.Tech CSE, 2025) architecting scalable web applications, RESTful microservices, and AI-driven platforms using React.js, TypeScript, Node.js, FastAPI, and PostgreSQL. Delivered 4+ production systems — cutting API p95 latency by 35–40%, elevating automated test coverage to 85%+, and reducing manual screening overhead by 60% through Docker, CI/CD, and Agile execution.',
  email: 'udayteja3104@gmail.com',
  gmailUrl: 'https://mail.google.com/mail/?view=cm&fs=1&to=udayteja3104@gmail.com',
  phoneDisplay: '+91 93479 73224',
  phoneRaw: '919347973224',
  whatsappUrl:
    'https://wa.me/919347973224?text=Hi%20Uday%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect.',
  location: 'Hyderabad / Kakinada, India',
  homeLocation: 'Kakinada, Andhra Pradesh, India',
  timezone: 'IST (UTC+5:30)',
  linkedin: 'https://linkedin.com/in/uday-teja-248664245',
  github: 'https://github.com/UdayTeja21',
  portfolioUrl: 'https://uday-portfolio.base44.app/',
  education: {
    institution: 'Aditya Engineering College',
    degree: 'B.Tech, Computer Science and Engineering',
    period: '2021 – 2025',
    location: 'Surampalem, Andhra Pradesh',
    gpa: '7.72 / 10',
  },
};

export const PROJECTS = [
  {
    id: 'intellihire-ai',
    name: 'IntelliHire AI',
    slug: 'intellihire-ai',
    category: 'AI Systems',
    status: 'Shipped',
    period: '06/2026 – 08/2026',
    description:
      'Enterprise AI recruitment platform automating resume-to-JD matching, mock interviews, and hiring analytics dashboards.',
    arch: 'Integrated semantic matching, LLM-driven mock interviews, and Recharts dashboards using React.js, Next.js, FastAPI, PostgreSQL, and Tailwind CSS — cutting screening effort by 60% and boosting load speed by 30%. Deployed containerized multi-service backend and frontend apps on Vercel and Render, sustaining 99.9% uptime.',
    tags: ['React.js', 'Next.js', 'FastAPI', 'PostgreSQL', 'Supabase', 'Gemini'],
    demoUrl: 'https://intellihire-ai-eight.vercel.app/',
    srcUrl: 'https://github.com/UdayTeja21',
  },
  {
    id: 'deltatest-ai',
    name: 'DeltaTest AI',
    slug: 'deltatest-ai',
    category: 'AI Systems',
    status: 'Shipped',
    period: '11/2026 – 12/2026',
    description:
      'Autonomous Git-commit test agent that parses diffs and AST context to auto-generate and run pytest suites in Docker sandboxes.',
    arch: 'Authored a $0-cost Python Git-commit agent with hardened Docker sandboxing (--network none, non-root, CPU/memory/PID caps) via git archive, 1-attempt self-correction, and exponential 429 backoff. Shipped a 4-command CLI and web dashboard.',
    tags: ['Python', 'Pytest', 'Docker', 'Gemini AI', 'Git', 'AST'],
    demoUrl: 'https://deltatest-ai.onrender.com/',
    srcUrl: 'https://github.com/UdayTeja21',
  },
  {
    id: 'pravaha-ai',
    name: 'Pravaha AI',
    slug: 'pravaha-ai',
    category: 'AI Systems',
    status: 'In Progress',
    period: '2026',
    description:
      'Telugu-first action assistant turning PDFs, voice notes and instructions into approved actions.',
    arch: 'Sarvam AI speech-to-action pipeline combining Saaras v4 transcription, Sarvam-105B reasoning, and Bulbul v4 Flash voice synthesis with Python workflow orchestration.',
    tags: ['Sarvam AI', 'Saaras v4', 'Sarvam-105B', 'Bulbul v4 Flash', 'Python'],
    demoUrl: null,
    srcUrl: 'https://github.com/UdayTeja21',
  },
  {
    id: 'krikbuzz-live',
    name: 'Krikbuzz Live',
    slug: 'krikbuzz-live',
    category: 'AI Systems',
    status: 'Hackathon',
    period: '2026',
    description:
      'Real-time cricket broadcasting, predictions and a database-grounded AI analyst.',
    arch: 'FastAPI WebSocket broadcast layer with Redis Pub/Sub fan-out and a Gemini AI analyst grounded against live match state. Built at the National-level Build-a-thon with EchoJob India.',
    tags: ['FastAPI', 'WebSockets', 'Redis Pub/Sub', 'Gemini', 'Vercel'],
    demoUrl: null,
    srcUrl: 'https://github.com/UdayTeja21',
  },
  {
    id: 'enterprise-pm-rbac',
    name: 'Enterprise Project & Access Management',
    slug: 'enterprise-pm-rbac',
    category: 'Enterprise & Civic',
    status: 'Production',
    period: '09/2026 – 11/2026',
    description:
      'Project planning, task tracking, attendance workflows and multi-squad RBAC across 3 environments.',
    arch: 'Modular React/TypeScript/Vite frontend inside a Turborepo monorepo with 12+ FastAPI REST APIs, SQLAlchemy, PostgreSQL, Alembic migrations, and Playwright E2E coverage (85%+).',
    tags: ['React', 'TypeScript', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'Alembic'],
    demoUrl: null,
    srcUrl: null,
  },
  {
    id: 'civix',
    name: 'Civix — Civic Engagement',
    slug: 'civix-civic',
    category: 'Enterprise & Civic',
    status: '500+ Users',
    period: '08/2025 – 11/2025',
    description:
      'Digital civic engagement platform for petitions, real-time polls, and citizen-official issue tracking.',
    arch: 'MERN stack platform featuring citizen and official dashboards, compound MongoDB indexing (-40% server response latency), and role-aware authentication.',
    tags: ['React', 'Vite', 'TypeScript', 'Express', 'MongoDB'],
    demoUrl: null,
    srcUrl: 'https://github.com/UdayTeja21',
  },
  {
    id: 'mediflow',
    name: 'MediFlow',
    slug: 'mediflow',
    category: 'Enterprise & Civic',
    status: 'Shipped',
    period: '2025',
    description: 'Healthcare workflow management with role-based access control.',
    arch: 'React UI paired with a Spring Boot REST API, MySQL relational schema, Dockerized deployment, and strict RBAC guards across clinical workflows.',
    tags: ['React', 'Spring Boot', 'MySQL', 'Docker'],
    demoUrl: null,
    srcUrl: 'https://github.com/UdayTeja21',
  },
  {
    id: 'ai-job-board',
    name: 'AI Job Board',
    slug: 'ai-job-board',
    category: 'Full-Stack',
    status: 'Shipped',
    period: '2025',
    description: 'AI-focused job discovery with intelligent role matching.',
    arch: 'Fast client-side job discovery experience built with React and JavaScript, deployed on Vercel for low-latency browsing and filtering.',
    tags: ['JavaScript', 'React', 'Vercel'],
    demoUrl: null,
    srcUrl: 'https://github.com/UdayTeja21',
  },
  {
    id: 'carbon-time-machine',
    name: 'Carbon Time Machine',
    slug: 'carbon-time-machine',
    category: 'Full-Stack',
    status: 'Shipped',
    period: '2025',
    description: 'Carbon intelligence for emissions tracking and sustainability insights.',
    arch: 'Interactive sustainability tracking interface built in React/JavaScript and hosted on Vercel.',
    tags: ['JavaScript', 'React', 'Vercel'],
    demoUrl: null,
    srcUrl: 'https://github.com/UdayTeja21',
  },
  {
    id: 'gogrocery',
    name: 'GoGrocery',
    slug: 'gogrocery',
    category: 'Full-Stack',
    status: 'Shipped',
    period: '2024',
    description: 'Grocery shopping with live order tracking and push notifications.',
    arch: 'Responsive storefront and live order status tracker engineered with React and JavaScript.',
    tags: ['React', 'JavaScript'],
    demoUrl: null,
    srcUrl: 'https://github.com/UdayTeja21',
  },
  {
    id: 'farmerstouch',
    name: 'FarmersTouch',
    slug: 'farmers-touch',
    category: 'Full-Stack',
    status: 'SIH Top 200',
    period: '2024',
    description: 'Agritech solution shortlisted in the Top 200 at Smart India Hackathon 2024.',
    arch: 'Built for SIH 2024 — shortlisted in the top 1% (Top 200 of 20,000+ teams nationwide) using React and JavaScript.',
    tags: ['React', 'JavaScript'],
    demoUrl: null,
    srcUrl: 'https://github.com/UdayTeja21',
  },
];

export const EXPERIENCES = [
  {
    company: 'Globalco',
    role: 'Full Stack Developer',
    badge: 'FULL STACK DEVELOPER',
    isPrimary: true,
    subtitle: 'Enterprise Project Management & RBAC Platform · Production',
    period: '09/2026 – 11/2026',
    location: 'Hyderabad, India',
    metrics: [
      { value: '15+', label: 'UI modules' },
      { value: '-35%', label: 'p95 latency' },
      { value: '85%+', label: 'test coverage' },
      { value: '25+', label: 'incidents resolved' },
    ],
    bullets: [
      'Engineered 15+ modular UI components with React.js, TypeScript and Vite for an enterprise project management and RBAC platform, cutting admin workflow time by 30%.',
      'Architected 12+ RESTful API endpoints with FastAPI, PostgreSQL and SQLAlchemy, cutting permission and attendance p95 query latency by 35%.',
      'Streamlined schema migrations across 3 environments using Alembic, eliminating manual schema drift.',
      'Automated end-to-end UI testing with Playwright and backend tests via Node.js Test Runner, reaching 85%+ coverage on critical workflows.',
      'Accelerated sprint velocity in a Turborepo monorepo with Git, GitHub Actions CI/CD and Agile code reviews, resolving 25+ incidents.',
    ],
    tags: ['React.js', 'TypeScript', 'Vite', 'FastAPI', 'PostgreSQL', 'Alembic', 'Playwright', 'Turborepo'],
  },
  {
    company: 'Infosys Springboard',
    role: 'Full Stack Developer Intern',
    badge: 'FULL STACK DEVELOPER INTERN',
    isPrimary: false,
    subtitle: 'Civix – Digital Civic Engagement Platform',
    period: '08/2025 – 11/2025',
    location: 'Remote',
    metrics: [
      { value: '500+', label: 'active users' },
      { value: '-40%', label: 'API latency' },
      { value: 'Agile', label: 'weekly demos' },
    ],
    bullets: [
      'Implemented Civix, a scalable civic petition and real-time polling platform (React.js, Node.js, Express.js, MongoDB) supporting 500+ active users across citizen and official dashboards.',
      'Diagnosed database query bottlenecks and added MongoDB compound indexing, cutting server response latency by 40%.',
      'Coordinated Git release merges and led weekly Agile sprint demos.',
    ],
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Git'],
  },
];

export const SKILLS = [
  {
    title: 'Languages',
    icon: 'code',
    items: ['JavaScript (ES6+)', 'TypeScript', 'Python', 'Java', 'C', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    title: 'Frontend',
    icon: 'layout',
    items: [
      'React.js',
      'Next.js',
      'React Native',
      'Angular',
      'Vite',
      'Tailwind CSS',
      'Bootstrap',
      'Recharts',
      'Framer Motion',
    ],
  },
  {
    title: 'Backend & APIs',
    icon: 'server',
    items: [
      'Node.js',
      'Express.js',
      'FastAPI',
      'Spring Boot',
      'JPA/Hibernate',
      'SQLAlchemy',
      'RESTful APIs',
      'Microservices',
      'JWT',
      'OAuth 2.0',
    ],
  },
  {
    title: 'Databases & ORMs',
    icon: 'database',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Supabase', 'Alembic'],
  },
  {
    title: 'AI & Integrations',
    icon: 'sparkles',
    items: ['Gemini API', 'OpenAI API', 'LangChain', 'Prompt Engineering', 'Zapier'],
  },
  {
    title: 'Cloud, DevOps & Testing',
    icon: 'container',
    items: [
      'AWS (EC2, S3)',
      'Google Cloud',
      'Firebase',
      'Docker',
      'Docker Compose',
      'Git',
      'GitHub Actions',
      'CI/CD',
      'Playwright',
      'Node.js Test Runner',
      'Postman',
      'Swagger',
      'pnpm',
      'Turborepo',
    ],
  },
  {
    title: 'Core Competencies',
    icon: 'cpu',
    items: ['Data Structures & Algorithms', 'OOP', 'System Design', 'Agile/Scrum', 'RBAC'],
  },
];

export const ACHIEVEMENTS = [
  {
    tag: 'ACHIEVEMENT',
    text: 'Ranked in the Top 1% (Top 200 out of 20,000+ teams) nationwide at Smart India Hackathon (SIH) 2024',
  },
  {
    tag: 'ACHIEVEMENT',
    text: 'Solved 210+ algorithmic and data structure problems across LeetCode and GeeksforGeeks',
  },
  {
    tag: 'HACKERRANK',
    text: 'Earned 5-star proficiency badges in Python and C++ and a 4-star badge in Java on HackerRank',
  },
  {
    tag: 'BUILD-A-THON',
    text: 'Built Krikbuzz Live at the National-level Build-a-thon with EchoJob India',
  },
  {
    tag: 'IN PROGRESS',
    text: 'Currently building Pravaha AI at the Sarvam AI Hackathon',
  },
  {
    tag: 'HACKATHON',
    text: 'Participated in Google Prompt Wars and Google hackathons',
  },
];

export const CLI_SNIPPETS = {
  whoami: `$ whoami --json
{
  "name": "Venkata Uday Teja Gajula",
  "role": "Full Stack Engineer (MERN / FastAPI)",
  "focus": ["Web Architecture", "AI Systems"],
  "location": "Hyderabad / Kakinada, India (UTC+5:30)",
  "phone": "+91 93479 73224",
  "projects_shipped": 11,
  "status": "open_to_freelance"
}`,
  metrics: `$ ./impact.sh --summary
✓ screening_effort   -60% (IntelliHire AI)
✓ api_latency        -40% (MongoDB indexing)
✓ query_times        -35% (FastAPI + SQLAlchemy)
✓ admin_workflows    -30% friction (React + RBAC)
✓ critical_coverage   85%+ (Playwright + Node Test)`,
  edu: `institution: Aditya Engineering College
location: Surampalem, Andhra Pradesh
degree: B.Tech, Computer Science & Engineering
period: 2021 – 2025
gpa: 7.72 / 10
dsa_solved: 210+ (LeetCode & GFG)`,
};

export const ARCH_NODES = {
  client: {
    title: 'Client / React & Next.js',
    tag: 'INTERFACE LAYER',
    desc: 'Modular UI systems engineered with React, Next.js, TypeScript, Vite, Tailwind CSS, and Framer Motion — streamlining enterprise admin & RBAC workflows by 30%.',
  },
  api: {
    title: 'API / FastAPI · Node · Spring Boot',
    tag: 'SERVICE LAYER',
    desc: '12+ RESTful endpoints and real-time WebSocket services with JWT, OAuth 2.0, RBAC guards, and Playwright / Node.js Test Runner automation (85%+ coverage).',
  },
  db: {
    title: 'PostgreSQL · MongoDB · Redis',
    tag: 'DATA LAYER',
    desc: 'Relational & document data modeling with SQLAlchemy, Alembic zero-drift migrations across 3 environments, Supabase, and MongoDB compound indexing (-40% latency).',
  },
  ai: {
    title: 'LLM Pipeline / Gemini · Sarvam',
    tag: 'AI SYSTEMS',
    desc: 'Production scoring, resume parsing, RAG analysts, and Telugu-first voice-to-action pipelines built with Gemini API, LangChain, and Sarvam AI.',
  },
};

export const SERVICES = [
  {
    num: '01',
    title: 'Web app builds',
    desc: 'Product interfaces and the APIs behind them, built end-to-end on React/Next.js with FastAPI, Node or Spring Boot.',
    points: ['Auth, roles & dashboards', 'REST APIs + DB design', 'Deploy, CI/CD & handover'],
  },
  {
    num: '02',
    title: 'AI features that hold up',
    desc: 'Scoring, parsing and assistant features on your own data — measured for cost and latency, not just demoed once.',
    points: ['LLM scoring & resume parsing', 'Chat and RAG assistants', 'Cost and latency tuning'],
  },
  {
    num: '03',
    title: 'Performance sprints',
    desc: 'One focused week on the slowest parts of your product: a measured audit first, then the fixes that move the number.',
    points: ['Lighthouse & API audit', 'Query and caching fixes', 'Before/after report'],
  },
  {
    num: '04',
    title: 'Interface polish',
    desc: 'Design-system level UI work — motion, states and responsive detail that make a product feel considered.',
    points: ['Component & design system', 'Motion & interaction detail', 'Responsive + a11y pass'],
  },
];

export const WORKFLOW_STEPS = [
  { step: 'STEP 01', title: 'Brief', desc: 'Send a short brief on WhatsApp or email — goal, timeline and existing context.' },
  { step: 'STEP 02', title: 'Scope', desc: '30-min call, then a written scope with milestones and a fixed estimate.' },
  { step: 'STEP 03', title: 'Build', desc: 'Weekly demos on a private preview link so you watch real progress.' },
  { step: 'STEP 04', title: 'Handover', desc: 'Code, docs and walkthrough — plus two weeks of post-launch support.' },
];
