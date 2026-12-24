export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://tagveda.com";

export const COMPANY = {
  name: "Tagveda",
  shortName: "TAGVEDA",
  type: "IT & ITES",
  ceo: "Anurag Gupta",
  cto: "Aniket Patil",
  domain: "https://tagveda.com",
  email: "tagvedaenterprises@gmail.com",
  phone: "+91 8591102194",
  phoneHref: "tel:+918591102194",
  location: {
    city: "Navi Mumbai",
    state: "Maharashtra",
    country: "India",
    full: "Navi Mumbai, Maharashtra, India",
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
] as const;

export type ServiceOverviewItem = {
  id: string;
  title: string;
  summary: string;
  highlights: string[];
  href: string;
  iconName: "server" | "code" | "cpu";
};

export const SERVICES_OVERVIEW: ServiceOverviewItem[] = [
  {
    id: "it-services",
    title: "Hardware & IT Services",
    summary:
      "We connect physical devices to your applications. Scan a label, capture an image or take a reading and see the result on your dashboard.",
    highlights: [
      "Device selection and compatibility checks",
      "Camera, barcode and sensor integration",
      "Networking, cloud hosting and support",
    ],
    href: "/services#it-services",
    iconName: "server",
  },
  {
    id: "web-app-development",
    title: "Web & App Development",
    summary:
      "We build websites, mobile apps and the systems that keep your data in sync.",
    highlights: [
      "Business websites & web applications",
      "Mobile applications & custom software",
      "Backend systems, APIs & database integration",
    ],
    href: "/services#web-app-development",
    iconName: "code",
  },
  {
    id: "ai-solutions",
    title: "AI Solutions",
    summary:
      "We build AI tools that can read documents, transcribe calls and flag events in video.",
    highlights: [
      "AI-powered applications & integration",
      "Intelligent workflow automation",
      "Data-driven & custom AI development",
    ],
    href: "/services#ai-solutions",
    iconName: "cpu",
  },
];

export type ProjectCategory =
  | "All"
  | "Live Deployments"
  | "AI & Computer Vision"
  | "Full-Stack & SaaS"
  | "Web Platforms"
  | "Edge & Embedded";

export type ArchitectureTier = "client" | "api" | "ai" | "data" | "edge";

export type ArchitectureNode = {
  label: string;
  detail: string;
  tier: ArchitectureTier;
};

export type EngineeringProject = {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All" | "Live Deployments">;
  summary: string;
  stack: string[];
  architecture: {
    summary: string;
    nodes: ArchitectureNode[];
  };
  liveUrl?: string;
  githubUrl?: string;
  secondaryUrl?: { label: string; href: string };
  previewImage?: string;
  scrollImage?: string;
  reelImages?: string[];
};

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Live Deployments",
  "AI & Computer Vision",
  "Full-Stack & SaaS",
  "Web Platforms",
  "Edge & Embedded",
];

export const ENGINEERING_PROJECTS: EngineeringProject[] = [
  {
    id: "ztasks",
    title: "ZTasks",
    subtitle: "Enterprise Task Allocation & Mobile Ops",
    category: "Full-Stack & SaaS",
    summary:
      "Cross-platform task allocation and performance tracking suite for web and Android, secured with PostgreSQL Row-Level Security and hierarchical workflows.",
    stack: ["React 18", "TypeScript", "Supabase RLS", "Capacitor"],
    architecture: {
      summary: "Single TypeScript codebase compiled for web and Android with database-enforced RLS and edge functions.",
      nodes: [
        { label: "Web & Android App", detail: "React + Capacitor", tier: "client" },
        { label: "Edge Functions", detail: "Approvals & notifications", tier: "api" },
        { label: "Supabase Postgres", detail: "Row-Level Security & RPC", tier: "data" },
        { label: "Admin Console", detail: "Hierarchy & KPI analytics", tier: "client" },
      ],
    },
    liveUrl: "https://project-lilt.vercel.app",
    githubUrl: "https://github.com/Grimprogs/project-lilt",
    secondaryUrl: {
      label: "Test login",
      href: "/ztasks-demo.html",
    },
    previewImage: "/projects/ztasks.jpg",
    reelImages: ["/projects/ztasks.jpg", "/projects/ztasks-admin.jpg"],
  },
  {
    id: "fitsync",
    title: "FitSync",
    subtitle: "Adaptive Fitness Coaching & Multi-Tenant Gym Platform",
    category: "Full-Stack & SaaS",
    summary:
      "Multi-tenant personal fitness coaching and gym platform with adaptive workout and nutrition tracking, buddy challenges, coach workspaces, and Gemini AI insights.",
    stack: ["Next.js 15", "TypeScript", "Supabase RLS", "Gemini AI"],
    architecture: {
      summary:
        "Multi-tenant Next.js App Router PWA backed by Supabase Postgres RLS, adaptive fitness/nutrition engines, and Gemini AI coaching.",
      nodes: [
        { label: "Next.js PWA", detail: "Member & coach portals", tier: "client" },
        { label: "Adaptive Engine", detail: "Workouts, nutrition & habits", tier: "api" },
        { label: "Gemini AI Coach", detail: "Cached AI insights & plans", tier: "ai" },
        { label: "Supabase RLS", detail: "Multi-tenant Postgres & Auth", tier: "data" },
      ],
    },
    liveUrl: "https://fitsync-chi-ten.vercel.app",
    githubUrl: "https://github.com/Anii5123/FitSync",
  },
  {
    id: "smartcrm",
    title: "SmartCRM",
    subtitle: "Multi-Tenant AI Real Estate CRM",
    category: "Full-Stack & SaaS",
    summary:
      "Multi-tenant AI-assisted CRM for real estate agencies with lead scoring, deal pipelines, property showcases, follow-up automation, and PII-redacted Gemini intelligence.",
    stack: ["Next.js 15", "TypeScript", "Supabase RLS", "Gemini AI"],
    architecture: {
      summary:
        "Multi-tenant Next.js App Router CRM with Supabase RLS isolation, automated follow-up rules, and PII-redacted Gemini AI scoring.",
      nodes: [
        { label: "CRM Workspace", detail: "Leads, deals & property UI", tier: "client" },
        { label: "Pipeline & Rules", detail: "Scoring, tasks & automation", tier: "api" },
        { label: "Gemini AI Guard", detail: "PII-redacted drafts & summaries", tier: "ai" },
        { label: "Supabase RLS", detail: "Tenant-isolated Postgres", tier: "data" },
      ],
    },
    liveUrl: "https://smartcrm-six.vercel.app",
    githubUrl: "https://github.com/Anii5123/SmartCRM",
  },
  {
    id: "dev-interview-bot",
    title: "DevInterview.AI",
    subtitle: "3D Avatar Voice-to-Voice Interview Simulator",
    category: "AI & Computer Vision",
    summary:
      "Interactive coding interview platform with a 3D VRM avatar, MediaPipe face tracking, live code editor, and automatic multi-model Gemini fallback.",
    stack: ["React", "TypeScript", "Three.js VRM", "Gemini Live"],
    architecture: {
      summary: "Browser webcam/audio capture driving a 3D VRM avatar synced with Gemini Live and fallback LLM/TTS models.",
      nodes: [
        { label: "Code Editor + Mic", detail: "WebAudio & MediaPipe", tier: "client" },
        { label: "Three.js VRM", detail: "Lip-sync 3D avatar", tier: "client" },
        { label: "Model Fallback", detail: "Gemini Live / Flash / TTS", tier: "ai" },
        { label: "Session State", detail: "Real-time tool calls", tier: "api" },
      ],
    },
    liveUrl: "https://devinterviewbot.vercel.app",
    githubUrl: "https://github.com/Grimprogs/devinterviewbot",
    previewImage: "/projects/dev-interview-bot.jpg",
  },
  {
    id: "jan-connect",
    title: "JAN-CONNECT",
    subtitle: "Smart City Intelligence & Civic Accountability",
    category: "Full-Stack & SaaS",
    summary:
      "Smart city platform connecting residents and civic teams with structured issue reporting, status tracking, and transparent accountability.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    architecture: {
      summary: "Citizen issue submission routed through Next.js serverless handlers into structured civic tracking workflows.",
      nodes: [
        { label: "Citizen Portal", detail: "Next.js responsive UI", tier: "client" },
        { label: "API Layer", detail: "Validation & routing", tier: "api" },
        { label: "Civic Records", detail: "Status & accountability log", tier: "data" },
      ],
    },
    liveUrl: "https://jan-connect.vercel.app",
    previewImage: "/projects/jan-connect.jpg",
    scrollImage: "/projects/jan-connect-tall.jpg",
  },
  {
    id: "stock-analyzer",
    title: "Stock Valuation Analyzer",
    subtitle: "EV/EBITDA & Cash Flow Equity Screening",
    category: "Full-Stack & SaaS",
    summary:
      "Financial analysis web app computing EV/EBITDA and cash flow multiples from live Alpha Vantage and Finnhub market feeds.",
    stack: ["Next.js 14", "TypeScript", "Alpha Vantage", "Finnhub"],
    architecture: {
      summary: "Ticker queries aggregated from dual market APIs and evaluated through EV/EBITDA and cash-flow multiple models.",
      nodes: [
        { label: "Ticker Search UI", detail: "Next.js 14 App Router", tier: "client" },
        { label: "Market Aggregator", detail: "Alpha Vantage + Finnhub", tier: "api" },
        { label: "Valuation Engine", detail: "EV/EBITDA & DCF multiples", tier: "data" },
      ],
    },
    liveUrl: "https://stock-analyzer-seven-taupe.vercel.app",
    githubUrl: "https://github.com/Grimprogs/stock_analyzer",
    previewImage: "/projects/stock-analyzer.jpg",
  },
  {
    id: "notification-generator",
    title: "AI Notification Generator",
    subtitle: "Parallel Gemini Notification Pipeline",
    category: "AI & Computer Vision",
    summary:
      "Automated notification engine connecting a React frontend with FastAPI, Supabase Postgres, and 5 parallel Gemini API calls.",
    stack: ["React", "FastAPI", "Supabase", "Gemini API"],
    architecture: {
      summary: "React client triggers FastAPI endpoints that read user profiles, run parallel Gemini calls, and persist outputs.",
      nodes: [
        { label: "Vercel React UI", detail: "GET /notify/{user_id}", tier: "client" },
        { label: "FastAPI Backend", detail: "Async orchestration", tier: "api" },
        { label: "5x Gemini Calls", detail: "Parallel generation", tier: "ai" },
        { label: "Supabase Postgres", detail: "Profiles & message log", tier: "data" },
      ],
    },
    liveUrl: "https://notification-generator-gilt.vercel.app",
    githubUrl: "https://github.com/Grimprogs/NotificationGenerator",
    previewImage: "/projects/notification-generator.jpg",
  },
  {
    id: "sort-literary-cms",
    title: "SORT & Literary Club Platform",
    subtitle: "Full-Stack Web Platform & Custom CMS",
    category: "Web Platforms",
    summary:
      "Single-page editorial platform with a custom CMS featuring dynamic image focal points, JSONB event tagging, and transactional SQL RPC publishing.",
    stack: ["React 18", "TypeScript", "Supabase", "SQL RPC"],
    architecture: {
      summary: "Editorial SPA paired with an admin CMS executing atomic PostgreSQL RPC transactions for issue publishing.",
      nodes: [
        { label: "Editorial SPA", detail: "Dynamic focal framing", tier: "client" },
        { label: "Admin CMS", detail: "JSONB event tagging", tier: "api" },
        { label: "SQL RPC Store", detail: "Atomic issue publishing", tier: "data" },
      ],
    },
    liveUrl: "https://meek-douhua-e39c53.netlify.app/",
    previewImage: "/projects/sort-literary-cms.webp",
  },
  {
    id: "yogeshwar-dairy",
    previewImage: "/projects/yogeshwar-dairy.jpg",
    title: "Yogeshwar Dairy",
    subtitle: "Promotional Storefront & Customer Portal",
    category: "Web Platforms",
    summary:
      "Promotional dairy storefront with user login, customer feedback collection, and direct WhatsApp chat ordering.",
    stack: ["React", "Vite", "Feedback Portal", "WhatsApp Chat"],
    architecture: {
      summary: "Fast Vite React storefront integrating customer authentication, feedback persistence, and WhatsApp order handoff.",
      nodes: [
        { label: "Storefront UI", detail: "Product catalog & auth", tier: "client" },
        { label: "Feedback Flow", detail: "Customer review store", tier: "data" },
        { label: "WhatsApp Bridge", detail: "Direct order chat", tier: "api" },
      ],
    },
    liveUrl: "https://yogeshwardairy.netlify.app/",
    githubUrl: "https://github.com/Grimprogs/Yogeshwardairy",
  },
  {
    id: "hac-builder-backend",
    title: "Builder ID & Media Platform",
    subtitle: "Hacker House Goa '26 — 100K-User Fastify & Sharp Pipeline",
    category: "Full-Stack & SaaS",
    summary:
      "Production profile frame & builder ID platform powered by Fastify, Zod, Sharp face-aware cropping, BullMQ/Redis queues, and Supabase storage.",
    stack: ["Node 22", "Fastify", "BullMQ / Redis", "Sharp"],
    architecture: {
      summary: "API requests queued via BullMQ/Redis for asynchronous Sharp/HEIC image processing and stored in Supabase buckets.",
      nodes: [
        { label: "Builder ID UI", detail: "Frame & ID upload", tier: "client" },
        { label: "Fastify + Zod", detail: "OpenAPI /documentation", tier: "api" },
        { label: "BullMQ + Sharp", detail: "Face-aware EXIF crop", tier: "ai" },
        { label: "Supabase Buckets", detail: "Uploads & thumbnails", tier: "data" },
      ],
    },
    liveUrl: "https://goa-beige.vercel.app",
    githubUrl: "https://github.com/Grimprogs/hac",
    previewImage: "/projects/hac-builder-backend.webp",
  },
  {
    id: "gov-scheme-recommender",
    title: "Government Scheme Recommender",
    subtitle: "Graph-Based Eligibility Filtering & Ranking",
    category: "Full-Stack & SaaS",
    summary:
      "Matches citizens with public welfare schemes using Neo4j graph relationships, trending usage signals, and multi-criteria filtering.",
    stack: ["Neo4j", "Python", "Flask", "Graph Queries"],
    architecture: {
      summary: "User eligibility attributes traverse Neo4j relationship graphs to rank and filter relevant government schemes.",
      nodes: [
        { label: "Filter & Search UI", detail: "Flask web templates", tier: "client" },
        { label: "Query Connector", detail: "Python graph ranking", tier: "api" },
        { label: "Neo4j Graph DB", detail: "Eligibility & usage links", tier: "data" },
      ],
    },
    liveUrl: "https://scheme-recommendation-system.onrender.com/",
    githubUrl: "https://github.com/Grimprogs/Scheme_Recommendation_System",
    previewImage: "/projects/gov-scheme-recommender.jpg",
  },
  {
    id: "rang-e-alfaz",
    title: "Rang-E-Alfaz: Darpan",
    subtitle: "Scroll-Controlled Storytelling Platform",
    category: "Web Platforms",
    summary:
      "Cinematic single-page React + Vite web experience for poetry and storytelling built with scroll-snap zoom scenes and IntersectionObserver.",
    stack: ["React 18", "Vite", "CSS Scroll-Snap", "Netlify"],
    architecture: {
      summary: "React + Vite IntersectionObserver scene controller delivering responsive scroll-snap zoom transitions on Netlify.",
      nodes: [
        { label: "React 18 UI", detail: "Scroll-snap scenes", tier: "client" },
        { label: "Observer Engine", detail: "IntersectionObserver", tier: "api" },
        { label: "Audio & CTA", detail: "Ambient & form bridge", tier: "data" },
        { label: "Netlify CDN", detail: "Static edge delivery", tier: "edge" },
      ],
    },
    liveUrl: "https://rangealfaz.netlify.app",
    githubUrl: "https://github.com/Grimprogs/Range-alfaz",
    previewImage: "/projects/rang-e-alfaz.webp",
  },
  {
    id: "gyaansetu",
    title: "GyaanSetu AI",
    subtitle: "Offline Neural Education Ecosystem",
    category: "AI & Computer Vision",
    summary:
      "Offline-first AI study companion and interview engine uniting a React frontend, FastAPI backend, ChromaDB RAG, local Ollama models, and Piper TTS.",
    stack: ["React", "FastAPI", "ChromaDB", "Ollama"],
    architecture: {
      summary: "Local-first 6-layer cognitive pipeline with ChromaDB retrieval, Ollama inference, and Whisper/Piper voice I/O.",
      nodes: [
        { label: "LearnSphere UI", detail: "10-route React client", tier: "client" },
        { label: "FastAPI Engine", detail: "Intent / CAG / KAG / RAG", tier: "api" },
        { label: "ChromaDB + Ollama", detail: "Local vectors & LLM", tier: "ai" },
        { label: "Whisper + Piper", detail: "Offline voice STT/TTS", tier: "edge" },
      ],
    },
  },
  {
    id: "zmail",
    title: "Zmail",
    subtitle: "Unified Gmail OAuth & Email CRM",
    category: "Full-Stack & SaaS",
    summary:
      "Internal communication dashboard unifying Gmail/Google Workspace OAuth threads with categorized business CRM contacts in Supabase.",
    stack: ["React", "TypeScript", "Gmail API", "Supabase"],
    architecture: {
      summary: "OAuth-authenticated Gmail thread synchronization mapped onto categorized lead and vendor CRM tables.",
      nodes: [
        { label: "Unified Inbox UI", detail: "Threaded React view", tier: "client" },
        { label: "Google OAuth", detail: "Gmail API sync", tier: "api" },
        { label: "Supabase CRM", detail: "Leads, vendors & clients", tier: "data" },
      ],
    },
    githubUrl: "https://github.com/Grimprogs/Zmail",
  },
  {
    id: "aegis-x-nidps",
    previewImage: "/projects/aegis-x-nidps.jpg",
    title: "AEGIS-X (AI-NIDPS)",
    subtitle: "Explainable AI Network Intrusion Prevention",
    category: "AI & Computer Vision",
    summary:
      "AI-powered network intrusion detection and prevention system featuring live packet monitoring, SHAP explainability, and automated threat blocking.",
    stack: ["TypeScript", "Node.js", "SHAP XAI", "Gemini API"],
    architecture: {
      summary: "Streaming packet analyzer scoring anomalies with ML classifiers, SHAP attribution, and automated response rules.",
      nodes: [
        { label: "Packet Stream", detail: "Live traffic telemetry", tier: "edge" },
        { label: "ML + SHAP Engine", detail: "Explainable threat score", tier: "ai" },
        { label: "Mitigation Policy", detail: "Automated rule blocking", tier: "api" },
        { label: "Security Console", detail: "Real-time SOC dashboard", tier: "client" },
      ],
    },
    githubUrl: "https://github.com/Grimprogs/AINPDS",
  },
  {
    id: "traffic-mvp",
    title: "Traffic Speed Violation System",
    subtitle: "Embedded Jetson C++17 Radar & LED Pipeline",
    category: "Edge & Embedded",
    summary:
      "Standalone C++17 embedded application on NVIDIA Jetson Xavier NX reading RS4D080 radar speeds over CAN-USB and driving a P10 LED display.",
    stack: ["C++17", "NVIDIA Jetson", "CAN Bus", "RS4D080 Radar"],
    architecture: {
      summary: "Hardware-level radar telemetry decoded over CAN-to-USB on Jetson Xavier NX and rendered on roadside P10 LED panels.",
      nodes: [
        { label: "RS4D080 Radar", detail: "Vehicle speed capture", tier: "edge" },
        { label: "GCAN USB-CAN", detail: "Hardware bus bridge", tier: "edge" },
        { label: "Jetson Xavier NX", detail: "C++17 violation logic", tier: "api" },
        { label: "P10 LED Sign", detail: "Real-time speed alert", tier: "client" },
      ],
    },
    githubUrl: "https://github.com/Grimprogs/Traffic_MVP",
  },
  {
    id: "hhgoa-rag",
    previewImage: "/projects/hhgoa-rag.jpg",
    title: "HH Goa Voice RAG Chatbot",
    subtitle: "Multilingual Voice-Enabled RAG Pipeline (HH Goa '26)",
    category: "AI & Computer Vision",
    summary:
      "Multilingual voice chatbot combining Sarvam AI STT across 6 Indian languages + English, in-process ONNX MiniLM embeddings, hybrid RRF search, and sub-3ms guardrails.",
    stack: ["Sarvam AI STT", "ONNX MiniLM", "RRF Fusion", "MSMARCO-XI"],
    architecture: {
      summary: "Voice input transcribed via Sarvam AI saarika:v2.5 into an in-process <200ms ONNX embedding, RRF vector search, and guarded RAG response.",
      nodes: [
        { label: "Sarvam AI STT", detail: "6 Indian langs + EN", tier: "edge" },
        { label: "ONNX MiniLM-L6", detail: "384-dim in-process", tier: "ai" },
        { label: "Hybrid RRF Search", detail: "MSMARCO-XI chunks", tier: "data" },
        { label: "Guarded Voice Bot", detail: "<200ms RAG reply", tier: "client" },
      ],
    },
    githubUrl: "https://github.com/Grimprogs/HHGOARAG",
  },
  {
    id: "uprise-bot",
    previewImage: "/projects/uprise-bot.jpg",
    title: "UPRISE Bot & Community Console",
    subtitle: "Discord Verification & Auditable XP Ledger",
    category: "Full-Stack & SaaS",
    summary:
      "Discord community automation bot and web console managing invite tracking, member verification, an auditable XP ledger, and leaderboards.",
    stack: ["TypeScript", "Discord.js", "Prisma", "Express"],
    architecture: {
      summary: "Discord bot events synchronized with a Prisma-backed auditable XP ledger and web management console.",
      nodes: [
        { label: "Discord Bot", detail: "Invites & verification", tier: "api" },
        { label: "Prisma Ledger", detail: "Auditable XP records", tier: "data" },
        { label: "Web Console", detail: "Global leaderboard UI", tier: "client" },
      ],
    },
    githubUrl: "https://github.com/Grimprogs/Uprise_Bot",
  },
  {
    id: "incubs",
    title: "INCUBS",
    subtitle: "Startup & Investor Matching Mobile App",
    category: "Full-Stack & SaaS",
    summary:
      "React Native Expo mobile platform connecting founders and investors with campaign discovery, swipe matching, and admin moderation.",
    stack: ["React Native", "Expo", "TypeScript", "Supabase"],
    architecture: {
      summary: "Expo mobile client backed by Supabase authentication, relational matching tables, and admin review controls.",
      nodes: [
        { label: "Expo Mobile App", detail: "Startup & investor flows", tier: "client" },
        { label: "Auth & Matching", detail: "Campaign discovery", tier: "api" },
        { label: "Supabase DB", detail: "Profiles & pitch data", tier: "data" },
      ],
    },
    githubUrl: "https://github.com/Grimprogs/INCUBS",
  },
  {
    id: "reeliq",
    title: "ReelIQ Insights",
    subtitle: "Short-Form Content Scraper & AI Scorer",
    category: "AI & Computer Vision",
    summary:
      "Python analysis CLI and React insights dashboard that scrapes short-form content metrics and runs structured LLM evaluation prompts.",
    stack: ["Python", "React", "TypeScript", "LLM Scoring"],
    architecture: {
      summary: "Automated scraper feeds structured metadata into Python prompt pipelines and renders scores in a Vite dashboard.",
      nodes: [
        { label: "Content Scraper", detail: "Metadata extraction", tier: "edge" },
        { label: "Python Analyzer", detail: "Prompt scoring engine", tier: "ai" },
        { label: "Insights UI", detail: "React + Vitest metrics", tier: "client" },
      ],
    },
    githubUrl: "https://github.com/Grimprogs/ReelIQ",
  },
  {
    id: "vts-classifier",
    title: "Vehicle Type Classifier (VTS)",
    subtitle: "Multi-Class Road Vehicle ML Pipeline",
    category: "AI & Computer Vision",
    summary:
      "Computer vision and Random Forest feature pipeline classifying cars, bikes, and buses with reproducible training diagnostics and web templates.",
    stack: ["Python", "Scikit-Learn", "Feature Extraction", "ML"],
    architecture: {
      summary: "Image feature extractor transforms vehicle frames into embeddings scored by a serialized Random Forest classifier.",
      nodes: [
        { label: "Vehicle Image", detail: "Input preprocessing", tier: "edge" },
        { label: "Feature Extractor", detail: "Descriptor vector", tier: "ai" },
        { label: "RF Classifier", detail: "Car / Bike / Bus output", tier: "data" },
      ],
    },
    githubUrl: "https://github.com/Grimprogs/VTS",
  },
  {
    id: "ami-audit-pipeline",
    title: "ZAudit AI & Serverless ASR Pipeline",
    subtitle: "Terraform AWS Lambda, Gemini ASR & Call Coverage Mapping",
    category: "AI & Computer Vision",
    summary:
      "Multi-stage containerized audio auditing system orchestrated via Terraform & AWS Lambda—chunking calls through Gemini ASR, compliance mapping, and RDS persistence.",
    stack: ["Terraform", "Docker", "Gemini ASR", "PostgreSQL RDS"],
    architecture: {
      summary: "Terraform-provisioned Lambda triggers Dockerized Stage-1 Gemini ASR, Stage-2 coverage mapping, and Stage-3 RDS validation.",
      nodes: [
        { label: "Terraform + Lambda", detail: "Event trigger & IaC", tier: "edge" },
        { label: "Stage 1: Gemini ASR", detail: "Audio chunking & text", tier: "ai" },
        { label: "Stage 2: Mapper", detail: "Coverage & Gemini audit", tier: "ai" },
        { label: "RDS + Notifier", detail: "Validated audit store", tier: "data" },
      ],
    },
    githubUrl: "https://github.com/Grimprogs/AMI2",
  },
  {
    id: "zaudit-portal",
    title: "ZAudit Django Web Portal",
    subtitle: "Enterprise Audit Management & Account Controls",
    category: "Full-Stack & SaaS",
    summary:
      "Full-stack Django audit administration portal managing client accounts, audit histories, Gemini evaluation tests, and structured review templates.",
    stack: ["Python", "Django", "ASGI", "Gemini API"],
    architecture: {
      summary: "Django ASGI application serving role-scoped account controls, audit detail views, and AI scoring workflows.",
      nodes: [
        { label: "Audit Portal UI", detail: "Django templates", tier: "client" },
        { label: "Accounts & Audits", detail: "Django views & ORM", tier: "api" },
        { label: "Gemini Scorer", detail: "Automated QA checks", tier: "ai" },
        { label: "Relational DB", detail: "Audit trail persistence", tier: "data" },
      ],
    },
    githubUrl: "https://github.com/Grimprogs/AMI1",
  },
  {
    id: "arc-intent-hpns",
    title: "ARC Intent (HPNS)",
    subtitle: "Hyper-Personalized Intent & Comparison Dashboard",
    category: "Web Platforms",
    summary:
      "Interactive TanStack Start & TypeScript web platform showcasing live intent routing demos, comparative analytics, and real-time dashboards.",
    stack: ["TanStack Start", "TypeScript", "Tailwind CSS", "Live Demo"],
    architecture: {
      summary: "SSR-capable TanStack Start application rendering interactive intent comparison graphs and live telemetry panels.",
      nodes: [
        { label: "HPNS Hero & Demo", detail: "Interactive comparison", tier: "client" },
        { label: "Intent Engine", detail: "Workflow simulation", tier: "api" },
        { label: "Analytics View", detail: "Dashboard metrics", tier: "data" },
      ],
    },
  },
  {
    id: "zero-shot-auto-annotation",
    title: "Zero-Shot Auto-Annotation",
    subtitle: "Automated Vision Dataset Labeling",
    category: "AI & Computer Vision",
    summary:
      "Computer vision pipeline pairing open-vocabulary detection with promptable segmentation to export bounding boxes and masks without manual labeling.",
    stack: ["Python", "Vision Transformers", "Async API", "Dataset Export"],
    architecture: {
      summary: "Two-stage open-vocabulary detection and segmentation pipeline exporting COCO/YOLO annotations via async API.",
      nodes: [
        { label: "Raw Images", detail: "Batch upload", tier: "data" },
        { label: "Open-Vocab Detector", detail: "Bounding box proposals", tier: "ai" },
        { label: "Segmentation Mask", detail: "Polygon refinement", tier: "ai" },
        { label: "Dataset Exporter", detail: "Multi-format output", tier: "api" },
      ],
    },
  },
];

export const VALUE_PILLARS = [
  {
    number: "01",
    title: "Business-Focused Solutions",
    description:
      "Every technical decision starts with operational clarity, cost discipline, and measurable business utility rather than unnecessary complexity.",
  },
  {
    number: "02",
    title: "Scalable Development Approach",
    description:
      "Modular codebases, typed interfaces, and clean database schemas built so systems remain maintainable as requirements expand.",
  },
  {
    number: "03",
    title: "Practical Technology Implementation",
    description:
      "Proven architectures chosen for uptime, security, and maintainability—avoiding fragile abstractions or over-engineered stacks.",
  },
  {
    number: "04",
    title: "AI-Enabled Innovation",
    description:
      "Targeted integration of LLMs, retrieval pipelines, and computer vision where automation and intelligence solve real workflow bottlenecks.",
  },
] as const;

export const CAPABILITY_MATRIX = [
  {category:"Hardware & connectivity",tag:"DEVICES",items:["QR and barcode scanners","Camera feeds","Sensor data","Local gateways","Offline queues and sync"]},
  {
    category: "Frontend & Mobile",
    tag: "CLIENT LAYER",
    items: [
      "Next.js (App Router)",
      "React 18 & TypeScript",
      "Tailwind CSS",
      "Capacitor Android",
      "WebRTC & Real-Time UI",
      "Responsive Accessible Systems",
    ],
  },
  {
    category: "Backend & Databases",
    tag: "CORE SERVICES",
    items: [
      "FastAPI & Python",
      "Node.js & Express",
      "PostgreSQL & Row-Level Security",
      "pgvector & JSONB Indexing",
      "Supabase & Edge Functions",
      "REST APIs & Socket.io",
    ],
  },
  {
    category: "AI / ML & Computer Vision",
    tag: "INTELLIGENCE",
    items: [
      "RAG, CAG & KAG Orchestration",
      "ChromaDB Vector Stores",
      "Gemini API & Local Ollama",
      "Open-Vocabulary Detection",
      "Whisper STT & Piper TTS",
      "RTSP Video Inference",
    ],
  },
  {
    category: "Cloud & DevOps",
    tag: "INFRASTRUCTURE",
    items: [
      "AWS EC2 & Amazon RDS",
      "SSL/TLS & IMDSv2 Hardening",
      "Vercel Serverless Deployments",
      "Stream & DB Health Gating",
      "DNS & Redirect Architecture",
      "Environment-Isolated Configs",
    ],
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discover",
    description:
      "Analyze business workflows, technical constraints, data sources, and user requirements to define a clear problem statement.",
  },
  {
    step: "02",
    title: "Plan",
    description:
      "Design system architecture, database schemas, API contracts, security boundaries, and realistic delivery milestones.",
  },
  {
    step: "03",
    title: "Develop",
    description:
      "Build modular frontend, backend, and AI components with strict typing, validation, and iterative verification.",
  },
  {
    step: "04",
    title: "Deliver",
    description:
      "Deploy to production with domain configuration, health checks, documentation, and structured technical handover.",
  },
] as const;

export const SERVICE_SECTIONS = [
  {
    id: "it-services",
    code: "CAPABILITY 01",
    title: "Hardware & IT Services",
    lead: "Connect equipment, business software and cloud infrastructure.",
    items: [
      {
        title: "Hardware selection and integration",
        description: "Start with the device model, connection type and operating environment. We check sample readings, test compatibility and connect one device to a working screen before a wider rollout."
      },{
        title:"Cameras, scanners and sensors",
        description:"Send barcode scans to an inventory system, turn camera feeds into counts or display sensor readings on a phone. We define how to handle missing signals and repeated events."
      },{
        title:"Local processing and cloud sync",
        description:"Choose what runs on site and what goes to the cloud. For locations with unreliable connectivity, we can queue events locally and sync them when the connection returns."
      },{
        title: "Technology Consulting",
        description:
          "Architecture evaluations, stack selection, technical feasibility assessments, and practical roadmaps aligned with your operational goals and budget.",
      },
      {
        title: "IT Infrastructure & Digital Solutions",
        description:
          "Cloud environment setup, database provisioning, SSL/TLS security configuration, domain and DNS routing, and modern digital workplace tooling.",
      },
      {
        title: "Technical Implementation & Support",
        description:
          "Hands-on system integration, deployment hardening, troubleshooting, and ongoing technical maintenance for business-critical software.",
      },
    ],
  },
  {
    id: "web-app-development",
    code: "CAPABILITY 02",
    title: "Web & App Development",
    lead: "Full-stack engineering across web, mobile, APIs, and relational databases with strict attention to performance and maintainability.",
    items: [
      {
        title: "Business Websites",
        description:
          "Fast, SEO-structured corporate and brand websites engineered with semantic HTML, responsive layouts, and clean metadata architecture.",
      },
      {
        title: "Web Applications",
        description:
          "Interactive portals, dashboards, custom CMS platforms, and SaaS workflows built with React, Next.js, and TypeScript.",
      },
      {
        title: "Mobile Applications",
        description:
          "Cross-platform and Android-ready mobile solutions designed to keep field operations and business workflows synchronized.",
      },
      {
        title: "Backend Systems & APIs",
        description:
          "Reliable REST APIs, real-time WebSocket/WebRTC services, authentication layers, and serverless edge functions using Node.js and Python FastAPI.",
      },
      {
        title: "Database Integration",
        description:
          "Structured PostgreSQL data modeling, Row-Level Security (RLS), transactional RPCs, and vector-enabled indexing for modern workloads.",
      },
      {
        title: "Custom Software Development",
        description:
          "Tailored internal tools, assessment engines, and workflow systems engineered to match exact business processes.",
      },
    ],
  },
  {
    id: "ai-solutions",
    code: "CAPABILITY 03",
    title: "AI Solutions",
    lead: "Grounded, production-oriented AI engineering—combining cloud models, local inference, retrieval systems, and computer vision.",
    items: [
      {
        title: "AI-Powered Applications",
        description:
          "Domain-specific assistants, interactive tutoring and interview systems, and multimodal voice or vision interfaces built for real users.",
      },
      {
        title: "Intelligent Automation",
        description:
          "Automated document processing, zero-shot dataset labeling pipelines, and smart operational workflows that eliminate repetitive manual tasks.",
      },
      {
        title: "AI Integration",
        description:
          "Seamless integration of Gemini API, local Ollama models, Whisper STT, and Piper TTS into existing applications with structured failover.",
      },
      {
        title: "Data-Driven Solutions",
        description:
          "Retrieval-Augmented Generation (RAG), ChromaDB, and PostgreSQL pgvector similarity search pipelines grounded in your verified knowledge base.",
      },
      {
        title: "Custom AI Development",
        description:
          "Bespoke multi-layer orchestration, RTSP vision inference pipelines, and evaluation-ready AI architectures tailored to your constraints.",
      },
    ],
  },
] as const;
