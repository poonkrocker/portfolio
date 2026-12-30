// =============================================================================
// SINGLE SOURCE OF TRUTH — Edit all personal details, links, dates & copy here.
// Search for "EDIT THIS" to personalize your portfolio in under 2 minutes.
// =============================================================================

export type ProjectStatus = 'Production' | 'Live-Piloted' | 'Built & Hardened';

export type DiagramId =
  | 'rdu-ai-pipeline'
  | 'arrabbiata-direct-ordering'
  | 'pizzalog-saas'
  | 'pizzalog-cost-billing';

export interface ProfileData {
  name: string;
  shortMark: string;
  role: string;
  eyebrow: string;
  tagline: string;
  location: string;
  timezone: string;
  availability: string;
  email: string;
  linkedin: string;
  linkedinLabel: string;
  github: string;
  githubLabel: string;
  websiteLabel: string;
  languages: string;
  education: string;
  credentials: {
    label: string;
    value: string;
  }[];
  resumeSummary: string;
  coreCompetencies: {
    group: string;
    items: string;
  }[];
}

export interface CaseStudyMetric {
  value: string;
  label: string;
}

export interface CaseStudyDecision {
  title: string;
  detail: string;
}

export interface CaseStudy {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  status: ProjectStatus;
  domain: string;
  summary: string;
  stack: string[];
  metrics: CaseStudyMetric[];
  productionScope: string;
  problem: string;
  solution: string[];
  decisions: CaseStudyDecision[];
  impact: string[];
  diagramId: DiagramId;
  diagramCaption: string;
  loomUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
  repoLabel?: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
  bullets: string[];
}

export interface PrincipleItem {
  number: string;
  title: string;
  description: string;
}

export interface ExperimentItem {
  id: string;
  name: string;
  language: string;
  description: string;
  url?: string;
  linkLabel?: string;
}

export const profile: ProfileData = {
  // EDIT THIS: Your full name & initials mark
  name: 'Ezequiel Urquidi',
  shortMark: 'YN',
  eyebrow: 'Córdoba, Argentina · GMT-3 · Remote-Ready',
  role: 'Operations, Product & AI Automation Builder',
  tagline:
    'I design and ship production workflows, internal tools, and vertical SaaS systems that turn messy business operations into reliable software.',
  location: 'Córdoba, Argentina',
  timezone: 'GMT-3 · Full US Overlap (EST / CST / PST)',
  availability: 'Open to Remote Roles — US / EU (Contractor)',

  // EDIT THIS: Your real email & public profile links
  email: 'ezeurquidi@gmail.com',
  linkedin: 'https://www.linkedin.com/in/your-handle',
  linkedinLabel: 'linkedin.com/in/your-handle',
  github: 'https://github.com/poonkrocker',
  githubLabel: 'github.com/poonkrocker',
  websiteLabel: 'yourdomain.com',

  languages: 'Spanish (Native) · English (Upper-Intermediate — Reading/Writing & Conversational)',
  education: 'B.A. in Social Communication (Advanced Student) — Universidad Nacional de Córdoba (UNC)',

  credentials: [
    {
      label: 'Institutional & Data Ops',
      value: '11 yrs at Universidad Nacional de Córdoba (UNC)',
    },
    {
      label: 'SMB & Product Builder',
      value: 'Founder at Arrabbiata Pizza & Pizzalog SaaS',
    },
    {
      label: 'CX & Compliance',
      value: 'Ex-American Express · AML & Policy Foundations',
    },
    {
      label: 'Communication',
      value: 'Social Communication (Advanced, UNC)',
    },
  ],

  resumeSummary:
    'Operations and systems builder with 11+ years in high-volume institutional operations, financial services CX and compliance training (American Express), and SMB ownership—combining business rigor with hands-on software, REST APIs, webhooks, and AI workflow automation.',

  coreCompetencies: [
    {
      group: 'Operations & Product',
      items: 'Workflow Design, Document QA, RevOps / CRM Concepts, Compliance & AML Foundations, Unit Economics',
    },
    {
      group: 'Technical & Automation',
      items: 'Python, TypeScript / React, PHP / MySQL, REST APIs, Webhooks, Playwright, GitHub Actions, SQL',
    },
    {
      group: 'AI & Integrations',
      items: 'LLM Pipelines (DeepSeek / Claude APIs), DSpace API, Google Sheets API, Paddle & Mercado Pago Billing',
    },
  ],
};

export const caseStudies: CaseStudy[] = [
  {
    id: 'rdu-ai-pipeline',
    index: '01',
    title: 'RDU AI Quality & Automation Pipeline',
    subtitle:
      'Automated academic document auditing, LLM affiliation verification, and DSpace API integration running on GitHub Actions.',
    status: 'Production',
    domain: 'AI Operations · Data Quality · DSpace API',
    summary:
      'Connects directly to UNC’s institutional DSpace repository API via GitHub Actions to structure publications, audit PDF relevance, cross-check authors against metadata, verify institutional affiliations with DeepSeek, detect broken attachments, and sync audit statuses to Google Sheets.',
    stack: ['Python', 'DSpace API', 'DeepSeek LLM', 'Playwright', 'Google Sheets API', 'GitHub Actions'],
    metrics: [
      { value: '~300 PDFs', label: 'Audited in 6 months (100% of queue)' },
      { value: 'API + Cron', label: 'Scalable GitHub Actions runs' },
      { value: '4 checks', label: 'Authors, scope, affiliations, files' },
    ],
    productionScope:
      'Active daily production tool used to process ~300 academic PDFs across the last 6 months (the full volume of the active operational queue). Built on direct DSpace API calls and GitHub Actions so throughput can scale far beyond current queue volume without manual effort. Source repository is kept private to protect institutional identifiers.',
    problem:
      'Curating scientific publications for an institutional digital repository (DSpace) demanded repetitive, error-prone manual QA on every submission: verifying institutional affiliations, comparing authors listed inside PDFs against repository metadata, checking topical relevance, and catching empty, corrupted, or mis-uploaded attachments.',
    solution: [
      'Connected directly to the DSpace API inside fast, automated GitHub Actions workflows triggered on schedule or on demand.',
      'Structured and standardized publication metadata formatting automatically before repository upload/review.',
      'Used DeepSeek LLM to identify and verify institutional affiliations and assess whether submitted PDFs match repository scope.',
      'Cross-checked authors extracted from the PDF content against repository metadata fields to flag discrepancies early.',
      'Automated attachment integrity verification to detect broken, empty, or improperly loaded files and pushed standardized status records to a Google Sheets Service Account log.',
    ],
    decisions: [
      {
        title: 'API-first over brittle browser scraping alone',
        detail:
          'Using the DSpace API for batch data access keeps runs fast and reliable inside GitHub Actions while reserving Playwright only for UI workflows that require browser context.',
      },
      {
        title: 'Human-in-the-loop Google Sheets control plane',
        detail:
          'Publishing explicit audit statuses (approved, attachment issue, pending review, error) to Google Sheets avoids silent auto-mutations and lets staff focus exclusively on flagged exceptions.',
      },
      {
        title: 'Privacy and operational security hygiene',
        detail:
          'Credentials and service account JSON stay inside GitHub Actions Secrets, and institutional repository data is excluded from public portfolio views.',
      },
    ],
    impact: [
      'Processed ~300 academic PDFs over 6 months, covering 100% of assigned workload with consistent QA criteria.',
      'Eliminated repetitive manual attachment checks and reduced metadata mismatches across authors and affiliations.',
      'Delivered an architecture capable of running high-volume repository audits at near-zero hosting cost.',
    ],
    diagramId: 'rdu-ai-pipeline',
    diagramCaption:
      'DSpace API ingestion → GitHub Actions runner (Python + DeepSeek LLM QA) → Structured Google Sheets audit log.',
    // EDIT THIS: Paste your 2-minute Loom walkthrough URL when recorded
    loomUrl: '',
  },
  {
    id: 'arrabbiata-direct-ordering',
    index: '02',
    title: 'Arrabbiata Direct Ordering & Live Catalog Sync',
    subtitle:
      'Production web-order webhook routing and automatic catalog synchronization between existing PHP storefronts and Pizzalog.',
    status: 'Production',
    domain: 'Webhooks · Operations Integration · Direct Growth',
    summary:
      'Powers real online orders at carta.arrabbiata.com.ar with dual-path dispatch—sending each customer order simultaneously to WhatsApp and into Pizzalog’s Orders Panel—while editor.arrabbiata.com.ar automatically registers new products into Pizzalog.',
    stack: ['PHP', 'Webhooks', 'REST API', 'WhatsApp Dispatch', 'Catalog Sync', 'Channel Analytics'],
    metrics: [
      { value: 'Live Daily', label: 'Production web-order intake' },
      { value: 'Dual Path', label: 'WhatsApp + Pizzalog Panel' },
      { value: 'Auto Sync', label: 'Editor → Pizzalog products' },
    ],
    productionScope:
      'Running in real daily production for Arrabbiata Pizza. Customer orders submitted on carta.arrabbiata.com.ar route simultaneously to WhatsApp and Pizzalog’s Orders Panel, and products added via editor.arrabbiata.com.ar sync directly into Pizzalog.',
    problem:
      'Small food-service operators lose steep margins to third-party delivery commissions while juggling disconnected tools: updating a menu item in one system meant re-entering it in another, and incoming web orders arrived solely as unstructured chat messages without centralized tracking.',
    solution: [
      'Wired a live webhook integration from carta.arrabbiata.com.ar into Pizzalog’s backend so every online order reaches the Orders Panel structured and ready to manage.',
      'Kept WhatsApp checkout active in parallel so customers keep their familiar confirmation experience without risking dropped orders.',
      'Connected editor.arrabbiata.com.ar to Pizzalog so adding a product in the storefront editor automatically creates and syncs the matching record in Pizzalog.',
      'Built an owned direct ordering channel with full visibility into product mix and order channels.',
    ],
    decisions: [
      {
        title: 'Dual-path reliability during transition',
        detail:
          'Routing orders to both WhatsApp and Pizzalog let the restaurant run production online orders immediately while testing and adopting the newer back-office panel safely.',
      },
      {
        title: 'Zero double-entry catalog workflow',
        detail:
          'Hooking product creation in editor.arrabbiata.com.ar into Pizzalog kept existing staff habits intact while maintaining a synchronized backend catalog.',
      },
    ],
    impact: [
      'Active production direct-ordering channel at carta.arrabbiata.com.ar without marketplace commissions.',
      'Structured order visibility inside Pizzalog alongside familiar WhatsApp customer communication.',
      'Eliminated manual duplicate product entry between the storefront editor and the management system.',
    ],
    diagramId: 'arrabbiata-direct-ordering',
    diagramCaption:
      'Production integration: storefront orders fire dual-path to WhatsApp & Pizzalog; editor updates sync products directly.',
    loomUrl: '',
    liveUrl: 'https://carta.arrabbiata.com.ar',
    liveLabel: 'Visit Live Menu',
  },
  {
    id: 'pizzalog-saas',
    index: '03',
    title: 'Pizzalog — Multi-Tenant POS & Hospitality SaaS',
    subtitle:
      'Modular hospitality operations platform covering offline-first Android POS, salon/bar tabs, kitchen rounds, delivery dispatch, and analytics.',
    status: 'Live-Piloted',
    domain: 'Product Architecture · Full-Stack SaaS · Offline-First',
    summary:
      'Architected a pnpm monorepo (React 18 / TypeScript apps + shared domain package) backed by a PHP 8.1+ REST API and MySQL (42 versioned migrations), including an Android Capacitor POS with idempotent offline queueing, Bluetooth ESC/POS printing, and 4 years of imported Loyverse sales history.',
    stack: [
      'React 18',
      'TypeScript',
      'Vite / pnpm',
      'PHP 8.1+ API',
      'MySQL (42 migrations)',
      'Capacitor',
      'Dexie (IndexedDB)',
    ],
    metrics: [
      { value: '4 apps', label: 'panel · pos · carta · tools' },
      { value: '42 SQL', label: 'Incremental DB migrations' },
      { value: '2022–2026', label: 'Loyverse history imported' },
    ],
    productionScope:
      'Tested and piloted internally against real Arrabbiata Pizza workflows (while web-order intake and catalog sync from Arrabbiata run in daily production). Built as a multi-tenant SaaS foundation using real operational constraints rather than toy specs.',
    problem:
      'Peak-hour restaurant operations break fragile software: Wi-Fi drops interrupt checkout, bar tabs require multiple open accounts per spot, delivery drivers need quick WhatsApp route sheets with shift cash settlement, and operators lack clean ingredient-level margin data.',
    solution: [
      'Built a modular pnpm monorepo separating framework-agnostic domain logic (packages/shared) from web panel, Android POS, public menu (La Carta), and standalone tools.',
      'Implemented an offline-first Android POS with Capacitor + Dexie (IndexedDB) using an idempotent Outbox queue (client_uuid) so queued sales sync without duplicates on reconnect, plus Bluetooth ESC/POS thermal printing.',
      'Modeled full hospitality workflows: combinable variants (size × dough, half-and-half pizzas), multi-tab bars, salon table floor plans, KDS kitchen rounds, QR self-ordering, and delivery driver dispatch with WhatsApp route sheets.',
      'Imported and normalized historical Loyverse POS catalog and sales data (2022–2026) and added hybrid local dictionary + DeepSeek fallback ingredient extraction for consumption analytics.',
    ],
    decisions: [
      {
        title: 'Framework-agnostic shared package',
        detail:
          'Keeping API clients, auth storage abstractions, types, and the offline Outbox outside React prevented web bundles from pulling Capacitor dependencies and kept one source of truth.',
      },
      {
        title: 'Idempotency via client_uuid',
        detail:
          'Generating UUIDs client-side before enqueueing offline sales eliminates duplicate transactions during flaky network retries.',
      },
      {
        title: 'Zero-composer shared-hosting PHP backend',
        detail:
          'A lean PHP 8.1+ REST API with JWT auth and ordered SQL migrations runs reliably on affordable hosting while preserving clean Controller / Service / Repository separation.',
      },
    ],
    impact: [
      'Complete, coherent SaaS architecture validated against 4 years of real restaurant data and workflows.',
      'Demonstrates end-to-end ownership across database modeling, offline resilience, API design, and operator UX.',
      'Forms the core backend receiving live production webhooks from Arrabbiata’s ordering storefront.',
    ],
    diagramId: 'pizzalog-saas',
    diagramCaption:
      'Modular monorepo consuming a shared TS domain layer over a multi-tenant PHP/MySQL REST API with offline Outbox sync.',
    loomUrl: '',
    repoUrl: 'https://github.com/poonkrocker/pizzalog',
    repoLabel: 'View Repository',
  },
  {
    id: 'pizzalog-cost-billing',
    index: '04',
    title: 'Pizzalog Tools — Cost Engine & Dual-Gateway Billing',
    subtitle:
      'Isolated recipe unit-economics engine paired with hardened subscription billing for Paddle (international) and Mercado Pago (LATAM).',
    status: 'Built & Hardened',
    domain: 'Unit Economics · Payments & Billing · Fintech Ops',
    summary:
      'Combines isolated TypeScript calculation packages (cost-engine, price-list, fixtures) for dynamic food-cost margins with production-hardened dual payment gateway billing featuring atomic webhook processing, staging/production parity, and daily CLI reconciliation.',
    stack: [
      'TypeScript',
      'Cost Engine',
      'Paddle API',
      'Mercado Pago API',
      'Atomic Webhooks',
      'Cron Reconciliation',
    ],
    metrics: [
      { value: '2 gateways', label: 'Paddle + Mercado Pago' },
      { value: 'Atomic', label: 'Idempotent webhook events' },
      { value: 'Daily CLI', label: 'Automated billing reconcile' },
    ],
    productionScope:
      'Engineered and migration-hardened (migration_031 through migration_037) with strict environment separation between staging and production secrets. Designed to safely handle international and regional SaaS subscriptions.',
    problem:
      'In volatile inflation environments, static spreadsheets hide shrinking product margins. Meanwhile, selling a SaaS across both international and LATAM markets demands billing infrastructure that survives retried webhooks, avoids runtime DDL surprises, and reconciles payment state reliably.',
    solution: [
      'Extracted recipe costing and pricing logic into testable, isolated TypeScript packages (cost-engine, price-list, cost-engine-fixtures) mapping dough profiles, ingredient yields, and cost validity dates.',
      'Architected dual payment gateway support—Paddle for global billing and Mercado Pago for LATAM—with environment-scoped keys (staging vs. production) strictly excluded from client code and databases.',
      'Added atomic webhook event logging, checkout session tracking, and workspace activation hardening via idempotent SQL migrations.',
      'Built a daily CLI reconciliation cron script (reconcile_tools_billing_cli.php) to detect and repair drift between gateway states and local subscription records.',
    ],
    decisions: [
      {
        title: 'Strict staging / production parity & no HTTP DDL',
        detail:
          'Schema updates live strictly inside idempotent migrations executed before rollout; the runtime API never executes CREATE TABLE during HTTP requests.',
      },
      {
        title: 'Fixture-tested pricing engine',
        detail:
          'Isolating unit-economics math into dedicated packages with fixture datasets prevents rounding drift and makes margin calculations reusable across panel and tools apps.',
      },
      {
        title: 'Reconciliation as a first-class workflow',
        detail:
          'Webhooks can fail or arrive out of order; pairing atomic event storage with a scheduled CLI reconciliation job protects revenue integrity.',
      },
    ],
    impact: [
      'Clear demonstration of SaaS monetization rigor, payment lifecycle handling, and financial risk discipline.',
      'Connects directly with prior American Express compliance/AML training and SMB unit-economics ownership.',
    ],
    diagramId: 'pizzalog-cost-billing',
    diagramCaption:
      'Isolated cost engine + dual-gateway subscription flow (Paddle & Mercado Pago) with atomic webhooks and daily reconciliation.',
    loomUrl: '',
    repoUrl: 'https://github.com/poonkrocker/pizzalog',
    repoLabel: 'View Repository',
  },
];

export const principles: PrincipleItem[] = [
  {
    number: '01',
    title: 'Operations before code',
    description:
      'Every system starts from a real operational bottleneck—intake queues, manual PDF QA, duplicate menu entry, or flaky peak-hour connectivity—not from chasing a trend.',
  },
  {
    number: '02',
    title: 'Honest scope & resilient edges',
    description:
      'Idempotent UUIDs, atomic webhook logs, Google Sheets human-in-the-loop review, and clear staging vs. production boundaries keep tools dependable after launch.',
  },
  {
    number: '03',
    title: 'Clear communication across teams',
    description:
      'Combining 11+ years of institutional processes, Amex customer-experience training, and Social Communication studies makes translating business needs into working specs natural.',
  },
];

export const experience: ExperienceItem[] = [
  {
    id: 'arrabbiata-pizzalog',
    // EDIT THIS: Adjust start year if needed
    period: '2022 – Present',
    role: 'Founder, Operator & Product Builder',
    organization: 'Arrabbiata Pizza & Pizzalog SaaS',
    location: 'Córdoba, Argentina',
    summary:
      'End-to-end ownership of a food-service business used as a live testbed for production web ordering, automation, and hospitality SaaS engineering.',
    bullets: [
      'Operate daily business functions across unit economics, supplier coordination, delivery logistics, and local digital acquisition.',
      'Run live production web ordering at carta.arrabbiata.com.ar with dual-path webhook routing to WhatsApp and Pizzalog, plus automatic product sync from editor.arrabbiata.com.ar.',
      'Architected Pizzalog (React/TS monorepo, PHP/MySQL API with 42 migrations, Capacitor Android offline-first POS, recipe cost-engine, and Paddle + Mercado Pago billing hardening).',
      'Imported and structured 4 years of historical Loyverse POS data (2022–2026) for margin and ingredient analytics.',
    ],
  },
  {
    id: 'unc-rdu',
    // EDIT THIS: Replace [YYYY] with the year you started in the library/RDU role
    period: '[YYYY] – Present',
    role: 'Digital Repository & AI Automation Specialist',
    organization: 'Universidad Nacional de Córdoba (UNC)',
    location: 'Córdoba, Argentina',
    summary:
      'Curate, validate, and standardize scientific and academic digital assets for the Institutional Digital Repository (DSpace).',
    bullets: [
      'Designed and deployed an automated Python + DSpace API + GitHub Actions QA pipeline assisted by DeepSeek LLM.',
      'Audited ~300 academic PDFs in the last 6 months (100% of active queue), cross-checking authors, institutional affiliations, PDF scope, and broken/empty attachments.',
      'Standardized reporting workflows syncing structured audit results directly to Google Sheets via Service Account API.',
    ],
  },
  {
    id: 'unc-ops',
    // EDIT THIS: Replace [YYYY] with your exact years in Mesa de Entradas & Student Affairs
    period: '[YYYY] – [YYYY] · 10 yrs',
    role: 'Operations & Case Management Coordinator',
    organization: 'Universidad Nacional de Córdoba (Legal, Technical & Student Services)',
    location: 'Córdoba, Argentina',
    summary:
      'High-volume administrative intake, regulatory document routing, and stakeholder service across two core institutional departments.',
    bullets: [
      'Spent 8 years in Mesa de Entradas & Legal/Technical Operations managing formal case intake, compliance routing, and cross-department workflows.',
      'Spent 2 years in Student Affairs (Despacho de Alumnos) resolving complex academic record requests and improving procedural clarity.',
    ],
  },
  {
    id: 'amex',
    // EDIT THIS: Replace [YYYY] with your exact years at American Express
    period: '[YYYY] – [YYYY]',
    role: 'Customer Service Representative',
    organization: 'American Express',
    location: 'Argentina',
    summary:
      'Delivered high-standard customer experience inside a regulated global financial services environment.',
    bullets: [
      'Resolved cardmember account, billing, and service inquiries under strict quality and accuracy standards.',
      'Completed internal corporate training in Compliance and Anti-Money Laundering (AML), building lasting risk and policy discipline.',
    ],
  },
];

export const experiments: ExperimentItem[] = [
  {
    id: 'cleanyourtv',
    name: 'CleanYourTV',
    language: 'Python',
    description:
      'Open-source utility to debloat Android / Google TV devices over Wi-Fi and achieve a cleaner Apple TV-style home screen.',
    url: 'https://github.com/poonkrocker/cleanyourtv',
    linkLabel: 'View on GitHub',
  },
  {
    id: 'game-prototype',
    name: 'Interactive Web Game Prototype',
    language: 'Frontend / Logic',
    description:
      'Creative sandbox exploring interactive state management, physics/timing loops, and responsive canvas UI.',
  },
];
