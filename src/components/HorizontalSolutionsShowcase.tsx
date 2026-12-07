"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Mic,
  LayoutDashboard,
  ScanEye,
  Globe,
  CheckCircle2,
  ShieldCheck,
  Activity,
  Sparkles,
} from "lucide-react";
import { RevealBlock } from "@/components/MotionPrimitives";

type SolutionId = "ai-voice" | "dashboards" | "vision-edge" | "web-cloud";

interface SolutionTab {
  id: SolutionId;
  code: string;
  title: string;
  headline: string;
  description: string;
  highlights: string[];
  liveLabel: string;
  liveHref: string;
  icon: typeof Mic;
}

const SOLUTION_TABS: SolutionTab[] = [
  {
    id: "ai-voice",
    code: "01",
    title: "AI & Voice Chatbots",
    headline: "Multilingual Voice RAG & Conversational AI Systems",
    description:
      "Production voice-to-voice assistants and RAG pipelines—built with Sarvam AI STT, in-process ONNX embeddings, ChromaDB, and multi-model Gemini/Ollama failover.",
    highlights: [
      "HH Goa Voice RAG across 6 Indian languages + English",
      "DevInterview.AI 3D VRM voice simulator with fallback",
      "Offline-capable GyaanSetu 6-layer RAG + Ollama stack",
    ],
    liveLabel: "Launch DevInterview.AI",
    liveHref: "https://devinterviewbot.vercel.app",
    icon: Mic,
  },
  {
    id: "dashboards",
    code: "02",
    title: "Enterprise Dashboards",
    headline: "Role-Scoped Operations, CRM & Audit Consoles",
    description:
      "Data-driven internal platforms and mobile operations suites backed by PostgreSQL Row-Level Security, Prisma ledgers, and OAuth integrations.",
    highlights: [
      "ZTasks web + Capacitor Android suite with RLS policies",
      "Zmail unified Gmail OAuth communication & lead CRM",
      "ZAudit AI & Serverless Terraform audio audit pipeline",
    ],
    liveLabel: "Open ZTasks Live",
    liveHref: "https://project-lilt.vercel.app",
    icon: LayoutDashboard,
  },
  {
    id: "vision-edge",
    code: "03",
    title: "Computer Vision & Edge",
    headline: "Real-Time RTSP Surveillance & Jetson Hardware AI",
    description:
      "Industrial camera analytics, PPE compliance, drone dataset pipelines, and C++17 NVIDIA Jetson inference built for low-latency reliability.",
    highlights: [
      "ZeexAI industrial PPE, zone monitoring & pgvector search",
      "Traffic_MVP C++17 Jetson Xavier NX radar + LED display",
      "Zero-shot dataset auto-annotation & ONNX edge deployment",
    ],
    liveLabel: "Explore ZeexAI",
    liveHref: "https://zeexai.com",
    icon: ScanEye,
  },
  {
    id: "web-cloud",
    code: "04",
    title: "Web & Cloud Platforms",
    headline: "High-Throughput Web Apps, Custom CMS & Equity Tools",
    description:
      "Fast Next.js and React platforms engineered with transactional SQL RPCs, BullMQ async media queues, and clean global edge deployments.",
    highlights: [
      "Builder ID & Media Platform (Fastify, Sharp, BullMQ)",
      "SORT Literary CMS with focal-point framing & SQL RPC",
      "Stock Valuation Analyzer & Government Scheme Recommender",
    ],
    liveLabel: "Visit Builder ID Live",
    liveHref: "https://goa-beige.vercel.app",
    icon: Globe,
  },
];

const SOLUTION_PREVIEW_IMAGES: Record<
  SolutionId,
  { primary: { src: string; alt: string; caption: string }; secondary: { src: string; alt: string; caption: string } }
> = {
  "ai-voice": {
    primary: {
      src: "/projects/dev-interview-bot.jpg",
      alt: "DevInterview.AI live voice coding interview workspace",
      caption: "DevInterview.AI · Live Code & Voice Simulator",
    },
    secondary: {
      src: "/projects/notification-generator.jpg",
      alt: "AI Notification Generator live web app",
      caption: "Notification Engine · FastAPI + Gemini",
    },
  },
  dashboards: {
    primary: {
      src: "/projects/ztasks.jpg",
      alt: "ZTasks operations and sprint dashboard",
      caption: "ZTasks · Role-Isolated Operations Suite",
    },
    secondary: {
      src: "/projects/jan-connect-tall.jpg",
      alt: "JanConnect civic intelligence dashboard",
      caption: "JAN-CONNECT · Civic Issue Tracking",
    },
  },
  "vision-edge": {
    primary: {
      src: "/projects/zeexai.webp",
      alt: "ZeexAI industrial computer vision telemetry",
      caption: "ZeexAI · Real-Time RTSP Vision Analytics",
    },
    secondary: {
      src: "/projects/drone-cv.jpg",
      alt: "Drone and Jetson edge computer vision pipeline",
      caption: "Drone & Jetson CV · Edge ONNX Detection",
    },
  },
  "web-cloud": {
    primary: {
      src: "/projects/stock-analyzer.jpg",
      alt: "Stock Valuation Analyzer Next.js web platform",
      caption: "Stock Valuation · Next.js + Finnhub",
    },
    secondary: {
      src: "/projects/hac-builder-backend.webp",
      alt: "Hacker House Goa Builder ID live platform",
      caption: "Builder ID · Fastify + BullMQ + Sharp",
    },
  },
};

function DashboardPreview({ activeId }: { activeId: SolutionId }) {
  if (activeId === "ai-voice") {
    return (
      <div className="space-y-4">
        {/* Top telemetry strip */}
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-md border border-white/10 bg-[#0A2342]/90 p-3">
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              STT Engine
            </p>
            <p className="mt-1 text-sm font-semibold text-white">Sarvam AI</p>
            <p className="mt-0.5 text-[11px] text-[#D3AF3E]">6 Indic + EN</p>
          </div>
          <div className="rounded-md border border-white/10 bg-[#0A2342]/90 p-3">
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Vector Retrieval
            </p>
            <p className="mt-1 text-sm font-semibold text-white">ONNX RRF</p>
            <p className="mt-0.5 text-[11px] text-emerald-400">42ms latency</p>
          </div>
          <div className="rounded-md border border-white/10 bg-[#0A2342]/90 p-3">
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Failover Chain
            </p>
            <p className="mt-1 text-sm font-semibold text-white">Multi-Model</p>
            <p className="mt-0.5 text-[11px] text-sky-300">Auto-Route</p>
          </div>
        </div>

        {/* Simulated Chatbot + Voice Waveform Card */}
        <div className="rounded-md border border-white/10 bg-[#0A2342]/80 p-4 space-y-3">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="font-mono text-xs font-medium text-slate-200">
                HH Goa Voice RAG · Active Session
              </span>
            </div>
            <span className="rounded bg-[#D3AF3E]/15 px-2 py-0.5 font-mono text-[10px] text-[#D3AF3E]">
              Guardrail &lt;3ms
            </span>
          </div>

          {/* Voice waveform graphic */}
          <div className="flex items-center gap-3 rounded bg-[#071930] px-3 py-2.5 border border-white/5">
            <Mic className="h-4 w-4 shrink-0 text-[#D3AF3E]" />
            <div className="flex flex-1 items-center gap-1 h-6">
              {[35, 65, 90, 50, 80, 100, 60, 40, 85, 70, 45, 95, 55, 75, 40, 60, 80, 45, 30, 50].map(
                (h, i) => (
                  <span
                    key={i}
                    className="flex-1 rounded-full bg-[#D3AF3E]/75"
                    style={{ height: `${h}%` }}
                  />
                )
              )}
            </div>
            <span className="font-mono text-[10px] text-slate-400">16kHz PCM</span>
          </div>

          {/* Sample grounded exchange */}
          <div className="space-y-2 text-xs">
            <div className="ml-auto max-w-[85%] rounded-md bg-white/10 px-3 py-2 text-slate-200">
              &ldquo;Explain how the RAG context fusion handles offline fallback?&rdquo;
            </div>
            <div className="max-w-[90%] rounded-md border border-[#D3AF3E]/25 bg-[#071930] px-3 py-2 text-slate-200">
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#D3AF3E] mb-1">
                <Sparkles className="h-3 w-3" /> Grounded Vector Match · 94.6%
              </span>
              <p className="text-slate-300 leading-relaxed">
                Queries embed via in-process ONNX MiniLM, rank via RRF fusion, and
                route seamlessly to local Ollama or Gemini Flash if cloud endpoints
                throttle.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeId === "dashboards") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-md border border-white/10 bg-[#0A2342]/90 p-3">
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Access Control
            </p>
            <p className="mt-1 text-sm font-semibold text-white">Postgres RLS</p>
            <p className="mt-0.5 text-[11px] text-emerald-400">Enforced</p>
          </div>
          <div className="rounded-md border border-white/10 bg-[#0A2342]/90 p-3">
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Platforms
            </p>
            <p className="mt-1 text-sm font-semibold text-white">Web + Android</p>
            <p className="mt-0.5 text-[11px] text-[#D3AF3E]">Capacitor Sync</p>
          </div>
          <div className="rounded-md border border-white/10 bg-[#0A2342]/90 p-3">
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Audit Pipeline
            </p>
            <p className="mt-1 text-sm font-semibold text-white">Terraform IaC</p>
            <p className="mt-0.5 text-[11px] text-sky-300">Multi-Stage</p>
          </div>
        </div>

        <div className="rounded-md border border-white/10 bg-[#0A2342]/80 p-4 space-y-3">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <span className="font-mono text-xs font-medium text-slate-200">
              ZTasks &amp; ZAudit Operations Console
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400">
              <ShieldCheck className="h-3.5 w-3.5" /> Role Isolated
            </span>
          </div>

          <div className="space-y-2.5">
            {[
              { team: "Engineering Sprint Queue", pct: 92, status: "On Track" },
              { team: "Field Mobile Check-ins (QR)", pct: 86, status: "Synced" },
              { team: "Gemini Call Audit Coverage", pct: 97, status: "Verified" },
            ].map((row) => (
              <div key={row.team} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-200">{row.team}</span>
                  <span className="font-mono text-[11px] text-[#D3AF3E]">
                    {row.pct}% · {row.status}
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#071930]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#D3AF3E] to-amber-300"
                    style={{ width: `${row.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (activeId === "vision-edge") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-md border border-white/10 bg-[#0A2342]/90 p-3">
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Edge Target
            </p>
            <p className="mt-1 text-sm font-semibold text-white">Jetson NX</p>
            <p className="mt-0.5 text-[11px] text-[#D3AF3E]">C++17 / ONNX</p>
          </div>
          <div className="rounded-md border border-white/10 bg-[#0A2342]/90 p-3">
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Stream Input
            </p>
            <p className="mt-1 text-sm font-semibold text-white">RTSP + Radar</p>
            <p className="mt-0.5 text-[11px] text-emerald-400">28.4 FPS</p>
          </div>
          <div className="rounded-md border border-white/10 bg-[#0A2342]/90 p-3">
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Vector Index
            </p>
            <p className="mt-1 text-sm font-semibold text-white">pgvector</p>
            <p className="mt-0.5 text-[11px] text-sky-300">HNSW SSL</p>
          </div>
        </div>

        {/* Simulated Camera Vision Telemetry Frame */}
        <div className="relative overflow-hidden rounded-md border border-white/10 bg-[#071930] p-4">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-300 mb-3">
            <span className="inline-flex items-center gap-1.5">
              <Activity className="h-3.5 w-3.5 text-emerald-400" />
              CAM-04 · INDUSTRIAL BAY
            </span>
            <span className="text-[#D3AF3E]">14ms INFERENCE</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="relative rounded border border-emerald-400/50 bg-[#0A2342]/70 p-3">
              <span className="font-mono text-[10px] text-emerald-300">
                [DETECTION 0.96]
              </span>
              <p className="mt-1 text-xs font-semibold text-white">
                PPE Verified: Helmet &amp; Vest
              </p>
              <p className="mt-0.5 text-[11px] text-slate-400">
                Zone A · Compliant
              </p>
            </div>
            <div className="relative rounded border border-[#D3AF3E]/50 bg-[#0A2342]/70 p-3">
              <span className="font-mono text-[10px] text-[#D3AF3E]">
                [CAN-BUS RADAR]
              </span>
              <p className="mt-1 text-xs font-semibold text-white">
                RS4D080 Speed Telemetry
              </p>
              <p className="mt-0.5 text-[11px] text-slate-400">
                P10 LED Display Synced
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-md border border-white/10 bg-[#0A2342]/90 p-3">
          <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
            Edge Delivery
          </p>
          <p className="mt-1 text-sm font-semibold text-white">Vercel &amp; CDN</p>
          <p className="mt-0.5 text-[11px] text-emerald-400">TLS 1.3 Live</p>
        </div>
        <div className="rounded-md border border-white/10 bg-[#0A2342]/90 p-3">
          <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
            Queue Scale
          </p>
          <p className="mt-1 text-sm font-semibold text-white">Fastify + BullMQ</p>
          <p className="mt-0.5 text-[11px] text-[#D3AF3E]">100K+ Ready</p>
        </div>
        <div className="rounded-md border border-white/10 bg-[#0A2342]/90 p-3">
          <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
            CMS Engine
          </p>
          <p className="mt-1 text-sm font-semibold text-white">SQL RPC</p>
          <p className="mt-0.5 text-[11px] text-sky-300">Atomic Publish</p>
        </div>
      </div>

      <div className="rounded-md border border-white/10 bg-[#0A2342]/80 p-4 space-y-2.5">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <span className="font-mono text-xs font-medium text-slate-200">
            Production Web Deployments (12 Live)
          </span>
          <span className="text-[11px] text-emerald-400">All HTTP 200</span>
        </div>
        {[
          { name: "tagveda.com", stack: "Next.js 16 + Turbopack + SMTP" },
          { name: "goa-beige.vercel.app", stack: "Fastify + Sharp + BullMQ" },
          { name: "stock-analyzer-seven-taupe.vercel.app", stack: "EV/EBITDA + Finnhub" },
        ].map((site) => (
          <div
            key={site.name}
            className="flex items-center justify-between rounded bg-[#071930] px-3 py-2 text-xs border border-white/5"
          >
            <span className="font-mono text-slate-200">{site.name}</span>
            <span className="text-[11px] text-[#D3AF3E]">{site.stack}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function HorizontalSolutionsShowcase() {
  const [activeId, setActiveId] = useState<SolutionId>("ai-voice");
  const current =
    SOLUTION_TABS.find((t) => t.id === activeId) ?? SOLUTION_TABS[0];

  return (
    <section
      id="solutions"
      className="scroll-mt-20 bg-white py-14 sm:py-18 border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#9A7818]">
              SOLUTIONS &amp; PRODUCT GRAPHICS
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-[#0A2342] sm:text-3xl">
              Explore What We Build Across AI, SaaS, Vision &amp; Web
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-md border border-slate-200 bg-white p-1">
              <Image
                src="/logo.png"
                alt="TAGVEDA emblem"
                width={32}
                height={32}
                unoptimized
                className="h-full w-full object-contain"
              />
            </div>
            <span className="text-xs font-medium text-[#4A586B]">
              12 Live Deployments &bull; 25+ Production Systems
            </span>
          </div>
        </RevealBlock>

        {/* Horizontal 4-Card Solution Strip */}
        <div
          className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
          role="tablist"
          aria-label="TAGVEDA solution categories"
        >
          {SOLUTION_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = tab.id === activeId;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(tab.id)}
                className={`group flex items-start gap-3 rounded-lg border p-4 text-left transition-all cursor-pointer ${
                  active
                    ? "border-[#0A2342] bg-[#0A2342] text-white shadow-sm"
                    : "border-slate-200/90 bg-slate-50/50 text-[#0A2342] hover:border-slate-300 hover:bg-white"
                }`}
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md border ${
                    active
                      ? "border-[#D3AF3E]/40 bg-[#071930] text-[#D3AF3E]"
                      : "border-slate-200 bg-white text-[#0A2342]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <span
                    className={`font-mono text-[10px] font-semibold tracking-wider ${
                      active ? "text-[#D3AF3E]" : "text-[#9A7818]"
                    }`}
                  >
                    SOLUTION {tab.code}
                  </span>
                  <p className="mt-0.5 text-sm font-semibold">{tab.title}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Wide Horizontal Interactive Product & Visual Stage */}
        <div className="mt-5 overflow-hidden rounded-xl border border-slate-200/90 bg-[#0A2342] text-white shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Solution Brief + Branded Visual Card */}
            <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-5 border-b lg:border-b-0 lg:border-r border-white/10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-4"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D3AF3E]/40 bg-[#071930] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#D3AF3E]">
                    Solution {current.code} · {current.title}
                  </span>
                  <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                    {current.headline}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-300">
                    {current.description}
                  </p>

                  <ul className="space-y-2 pt-1">
                    {current.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-slate-200 sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D3AF3E]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={current.liveHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#D3AF3E] px-4 py-2.5 text-xs font-semibold text-[#0A2342] transition-colors hover:bg-[#C29D2E]"
                >
                  <span>{current.liveLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#D3AF3E] hover:text-[#D3AF3E]"
                >
                  <span>Build Similar System</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Interactive Dashboard Graphic + Brand Artwork */}
            <div className="bg-[#071930]/80 p-6 sm:p-8 lg:col-span-7 flex flex-col justify-between gap-5">
              {/* Mockup Window Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                  <span className="ml-2 font-mono text-[11px] text-slate-400">
                    tagveda.com / solutions / {current.id}
                  </span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#D3AF3E]">
                  Interactive Preview
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                >
                  <DashboardPreview activeId={current.id} />
                </motion.div>
              </AnimatePresence>

              {/* Real Live Production Screenshots & Animated Reels Strip */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="relative overflow-hidden rounded-md border border-white/10 bg-[#0A2342]">
                  <div className="relative h-32 w-full overflow-hidden">
                    <motion.div
                      animate={
                        SOLUTION_PREVIEW_IMAGES[current.id].primary.src.includes("-tall")
                          ? { y: ["0%", "-40%", "0%"] }
                          : SOLUTION_PREVIEW_IMAGES[current.id].primary.src.endsWith(".webp")
                            ? undefined
                            : { scale: [1, 1.04, 1] }
                      }
                      transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                      className="h-full w-full"
                    >
                      <Image
                        src={SOLUTION_PREVIEW_IMAGES[current.id].primary.src}
                        alt={SOLUTION_PREVIEW_IMAGES[current.id].primary.alt}
                        width={1280}
                        height={1480}
                        unoptimized
                        className="h-full min-h-full w-full object-cover object-top"
                      />
                    </motion.div>
                    {SOLUTION_PREVIEW_IMAGES[current.id].primary.src.endsWith(".webp") && (
                      <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded bg-[#071930]/85 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#D3AF3E] border border-[#D3AF3E]/30">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        REEL
                      </span>
                    )}
                  </div>
                  <div className="border-t border-white/10 px-3 py-2">
                    <p className="truncate font-mono text-[10px] font-medium text-[#D3AF3E]">
                      {SOLUTION_PREVIEW_IMAGES[current.id].primary.caption}
                    </p>
                  </div>
                </div>

                <div className="relative overflow-hidden rounded-md border border-white/10 bg-[#0A2342]">
                  <div className="relative h-32 w-full overflow-hidden">
                    <motion.div
                      animate={
                        SOLUTION_PREVIEW_IMAGES[current.id].secondary.src.includes("-tall")
                          ? { y: ["0%", "-45%", "0%"] }
                          : SOLUTION_PREVIEW_IMAGES[current.id].secondary.src.endsWith(".webp")
                            ? undefined
                            : { scale: [1, 1.04, 1] }
                      }
                      transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
                      className="h-full w-full"
                    >
                      <Image
                        src={SOLUTION_PREVIEW_IMAGES[current.id].secondary.src}
                        alt={SOLUTION_PREVIEW_IMAGES[current.id].secondary.alt}
                        width={1280}
                        height={2160}
                        unoptimized
                        className="h-full min-h-full w-full object-cover object-top"
                      />
                    </motion.div>
                    {SOLUTION_PREVIEW_IMAGES[current.id].secondary.src.endsWith(".webp") && (
                      <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded bg-[#071930]/85 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#D3AF3E] border border-[#D3AF3E]/30">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        REEL
                      </span>
                    )}
                  </div>
                  <div className="border-t border-white/10 px-3 py-2">
                    <p className="truncate font-mono text-[10px] font-medium text-slate-200">
                      {SOLUTION_PREVIEW_IMAGES[current.id].secondary.caption}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
