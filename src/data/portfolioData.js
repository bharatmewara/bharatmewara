export const flagshipProjects = [
  {
    id: 'watchman',
    title: 'Watchman',
    subtitle: 'Infrastructure & Smart Metering Monitoring Platform',
    badge: 'Built Personally · Genus Power',
    period: '2024 – Present',
    summary:
      'Centralized observability, alerting, and automated recovery system built for large-scale smart metering infrastructure (HES, MDM, WFM, and AMISP deployments). Aggregates Grafana and Prometheus telemetry into live operational dashboards backed by SQLite snapshots and Redis state.',
    metrics: [
      { label: 'Grafana Clusters', value: '22' },
      { label: 'Node Exporters', value: '450+' },
      { label: 'pg_cron Jobs Tracked', value: '500+' },
      { label: 'SSL Endpoints', value: '24+' },
    ],
    highlights: [
      'Integrated Grafana datasource APIs and Prometheus queries across 22 project clusters to surface server CPU/RAM/disk health, meter communication rates, DAS gateway status, and HES/MDM sync gaps.',
      'Built 39 Express endpoints, 9 operational HTML dashboards, and a Server-Sent Events (/metrics/refresh-stream) pipeline for live metric updates.',
      'Implemented database, job, and API observability covering PostgreSQL replication lag, slow queries, stuck/failed pg_cron jobs, AMISP JWT-authenticated API checks, and TLS/SSL certificate expiry tracking.',
      'Engineered automated recovery workflows via multi-port SSH (node-ssh) for down services and node_exporter restarts, guarded by Redis (ioredis) 24-hour failure cooldowns and threshold-triggered log cleanup.',
      'Built a sustained-alert correlation engine (sustained-alert.js) analyzing 7 days of SQLite snapshots to flag instances exceeding 90% CPU, RAM, or disk continuously for 3+ hours.',
    ],
    techStack: [
      'Node.js',
      'Express 5',
      'SQLite (better-sqlite3)',
      'Redis (ioredis)',
      'Grafana APIs',
      'Prometheus',
      'node-ssh',
      'node-cron',
      'SSE',
      'Nodemailer',
    ],
    visibilityNote: 'Internal enterprise deployment (source & host details kept confidential)',
    readmePath: '/readmes/watchman-README.md',
    readmeText: `# Watchman — Infrastructure & Smart Metering Monitoring Platform

Watchman is a centralized infrastructure monitoring, alerting, and automated recovery platform built personally for large-scale smart metering operations (HES, MDM, WFM, and AMISP deployments) at Genus Power Infrastructure Pvt Ltd.

> Note: Internal hostnames, server credentials, and project-specific endpoints are intentionally omitted from this public documentation.

## Scale & Architecture Snapshot

- Infrastructure Coverage: 22 Grafana project clusters, 450+ server node exporters, 500+ scheduled pg_cron jobs, 370+ data sync gap streams, and 24+ TLS/SSL certificate endpoints
- Backend Surface: 39 Express API and dashboard endpoints, 11 collector/remediation modules, and 9 scheduled cron loops
- Persistence & State: 8 SQLite (better-sqlite3) tables with 9 indexes + Redis (ioredis) for cooldown state and deduplication
- UI & Live Streaming: 9 operational dashboard views with Server-Sent Events (/metrics/refresh-stream)

## Key Capabilities

1. Grafana & Prometheus Telemetry Aggregation
   - Concurrent project polling across Grafana datasource APIs and Prometheus queries (grafana-metrics.js)
   - Tracks CPU, RAM, disk utilization, down/hung servers, down services, and node_exporter availability
   - Monitors meter communication rates, HES/MDM/WFM endpoint health, DAS gateway status, and file processing delays

2. Database, Job & API Observability
   - Tracks PostgreSQL replication lag, slow queries, active connections, and partition ranges
   - Detects stuck and failed pg_cron jobs with daily and weekly operational reports
   - Probes authenticated AMISP APIs and TLS/SSL certificate expiry across 24+ endpoints

3. Automated Recovery & Self-Healing Workflows
   - Multi-port SSH service restart (serviceRestart.js) and node_exporter recovery (nodeExporterRestart.js)
   - Redis-backed 24-hour failure cooldown prevents repeated restart loops
   - Threshold-triggered /var/log cleanup automation (logCleanup.js)

4. Sustained-Alert Correlation Engine
   - Evaluates 7 days of SQLite snapshots to isolate instances continuously above 90% CPU/RAM/disk for 3+ hours`,
  },
  {
    id: 'attendify',
    title: 'Attendify',
    subtitle: 'Multi-Tenant SaaS HRMS',
    badge: 'Solo Build · In Production',
    period: '2025 – Present',
    summary:
      'End-to-end multi-tenant Human Resource Management System built solo with React, Material UI, Node.js, Express, and PostgreSQL. Actively used in production by two companies and client operations to run daily attendance, shift policies, incentive approvals, and payroll workflows.',
    metrics: [
      { label: 'Active Tenants', value: '2 Companies + Client' },
      { label: 'API Endpoints', value: '181' },
      { label: 'PostgreSQL Tables', value: '52' },
      { label: 'Role-Based Views', value: '44' },
    ],
    highlights: [
      'Developed employee attendance workflows with online punch-in/out, office IP/network-policy checks, configurable shift grace periods, half-day/early-leave rules, overtime tracking, and regularization approvals.',
      'Built rule-driven incentive management (incentive_rules.js, financialCalculationService.js) with 18% GST gross/net normalization, duplicate submission detection, and hierarchical client analytics.',
      'Implemented separate SuperAdmin, CompanyAdmin, and Employee portals across 44 React/MUI pages backed by JWT auth, bcrypt hashing, and tenant-isolated middleware.',
      'Designed 52 PostgreSQL tables across 17 ordered SQL migrations alongside 8 domain services (attendance, deductions, payroll, statutory, leave policy, and financial calculations) and 9 backend test suites.',
      'Added automated payslip generation with company seal/signature support, HR letter templates, and multi-level leave approval workflows.',
    ],
    techStack: [
      'React 19',
      'Material UI',
      'Node.js',
      'Express',
      'PostgreSQL',
      'JWT & RBAC',
      'REST APIs',
      'Vite',
    ],
    githubLink: 'https://github.com/bharatmewara/Attendify',
    readmePath: '/readmes/attendify-README.md',
    readmeText: `# Attendify — Multi-Tenant SaaS HRMS

Attendify is a solo-built, multi-tenant Human Resource Management System (HRMS) built with React, Node.js, Express, and PostgreSQL. It is actively used in production by two companies and client teams for daily attendance tracking, shift rules, leave approvals, incentive workflows, and payroll processing.

## Scale & Architecture Snapshot

- Production Usage: Actively used by 2 companies and client operations
- Database Layer: 52 PostgreSQL tables across 17 SQL migrations (backend/migrations/)
- Backend API: 13 Express route modules exposing 181 route handlers + 8 domain calculation/policy services
- Frontend: 44 React + Material UI pages segmented into 3 RBAC portals (SuperAdmin, CompanyAdmin, Employee)
- Automated Tests: 9 backend test suites covering attendance, regularization, incentives, shift policies, deductions, and payslip formatting

## Core Modules

1. Attendance & Shift Policy Engine
   - Online punch-in / punch-out with configurable office IP / network policy enforcement
   - Shift assignment with grace periods, late-arrival thresholds, half-day rules, early-leave evaluation, and overtime computation
   - Attendance regularization approval flow and automated absent marking

2. Incentive & Performance Management
   - Rule-driven incentive engine supporting configurable product slabs and formula rules
   - 18% GST gross/net pricing normalization and duplicate pending submission detection
   - Hierarchical client analytics, employee submissions, and admin approval tracking

3. Payroll, Deductions & Statutory Processing
   - Salary structure templates, deduction engine, statutory rules, and payroll preview simulator
   - Printable payslips with company seal/signature support

4. Leave, Holidays, HR Documents & Multi-Tenant Admin
   - Multi-type leave balances, approvals, holiday calendars, and auto-filled HR letters
   - Tenant-isolated middleware with JWT auth and audit trails`,
  },
];

export const secondaryProjects = [
  {
    id: 'athlistar',
    title: 'Athlistar',
    summary:
      'Sports gear consultation and athlete community platform featuring profile management, a structured shoe-matching flow, and search/filtering.',
    highlights: [
      'Built athlete profile management and multi-criteria shoe matching logic.',
      'Implemented filtering, coaching content views, and Firestore-backed data workflows.',
    ],
    techStack: ['React', 'Firebase Auth', 'Firestore', 'Tailwind CSS'],
    githubLink: 'https://github.com/bharatmewara/Athlistar',
    demoLink: 'https://athlistar.vercel.app/',
  },
  {
    id: 'wonderlust',
    title: 'WonderLust',
    summary:
      'Full-stack travel destination and listing web app built on server-rendered Express templates and MongoDB with user authentication and map views.',
    highlights: [
      'Implemented session-based user authentication and listing CRUD.',
      'Integrated interactive map coordinates and destination sharing.',
    ],
    techStack: ['Node.js', 'Express.js', 'MongoDB', 'EJS'],
    githubLink: 'https://github.com/bharatmewara/Wonderlust',
    demoLink: 'https://wonderlust-one.vercel.app/',
  },
  {
    id: 'biba-store',
    title: 'Biba Ecommerce Store',
    summary:
      'E-commerce storefront prototype with product catalog browsing, Redux cart state management, checkout flow, and order tracking views.',
    highlights: [
      'Built product catalog filtering and persistent cart state using Redux.',
      'Connected REST endpoints for order creation and status tracking.',
    ],
    techStack: ['React', 'Redux', 'Node.js', 'MongoDB'],
    githubLink: 'https://github.com/bharatmewara/BibaDemo',
    demoLink: 'https://biba-demo.vercel.app/',
  },
];

export const experiences = [
  {
    role: 'Full Stack MERN Developer — L2 Support Team',
    company: 'Genus Power Infrastructure Pvt Ltd (Third-Party Software Developer)',
    period: 'Aug 2025 – Present',
    points: [
      'Built Watchman, a centralized monitoring and automated recovery platform supporting 22 Grafana clusters and 450+ server node exporters across smart metering deployments.',
      'Automated health checks across meter communication pipelines, HES/MDM/WFM sites, PostgreSQL replication & slow queries, 500+ pg_cron jobs, AMISP APIs, and 24+ SSL certificates.',
      'Reduced repetitive manual intervention by implementing SSH-based service/exporter recovery workflows with Redis 24-hour cooldown guards and sustained-alert filtering.',
    ],
  },
  {
    role: 'Technical Consultant – Application Engineering',
    company: 'DataAbsolute Technologies Pvt Ltd',
    period: 'May 2024 – Aug 2025',
    points: [
      'Consulted on application architecture and full-stack implementation to improve system reliability and scalability.',
      'Translated business requirements into maintainable backend workflows and frontend modules across client applications.',
    ],
  },
  {
    role: 'Full Stack Developer',
    company: 'Craact Technology',
    period: 'Sept 2020 – Oct 2023',
    points: [
      'Owned end-to-end feature development across React frontends and Node.js/Express backend services.',
      'Improved UI performance by 30% using route-level code splitting and lazy loading.',
    ],
  },
  {
    role: 'Frontend Developer Intern',
    company: 'Digilogious',
    period: 'May 2020 – Aug 2020',
    points: [
      'Built responsive UI components and layouts in React, focusing on cross-browser consistency and component reuse.',
    ],
  },
  {
    role: 'Digital Marketing Manager',
    company: 'Tradefixa',
    period: 'Aug 2019 – Jan 2020',
    points: [
      'Managed search and social acquisition campaigns and tracked funnel metrics with web analytics.',
    ],
  },
];

export const skillGroups = [
  {
    category: 'Backend & Systems',
    items: ['Node.js', 'Express.js', 'REST APIs', 'JWT & RBAC', 'Server-Sent Events', 'Cron Automation', 'GraphQL', 'Socket.io'],
  },
  {
    category: 'Monitoring & Infrastructure',
    items: ['Grafana APIs', 'Prometheus', 'Linux', 'SSH Automation (node-ssh)', 'SSL/TLS Monitoring', 'Docker', 'AWS', 'Git / CI-CD'],
  },
  {
    category: 'Databases & Caching',
    items: ['PostgreSQL', 'SQLite (better-sqlite3)', 'Redis (ioredis)', 'MongoDB', 'MySQL'],
  },
  {
    category: 'Frontend',
    items: ['React (18/19)', 'Next.js', 'TypeScript', 'Material UI', 'Tailwind CSS', 'Redux Toolkit', 'Vite'],
  },
  {
    category: 'Growth & Marketing',
    items: ['SEO', 'Digital Marketing', 'Web Analytics'],
  },
];
