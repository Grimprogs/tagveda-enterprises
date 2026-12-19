"use client";

import { useState } from "react";
import Link from "next/link";
import { ArchitectureView } from "./ArchitectureView";
import { ENGINEERING_PROJECTS } from "@/lib/site-data";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Mic,
  LayoutDashboard,
  ScanEye,
  Globe,
  CheckCircle2,
} from "lucide-react";
import { RevealBlock } from "@/components/MotionPrimitives";

const projectIds = {
  "ai-voice": "dev-interview-bot",
  dashboards: "ztasks",
  "vision-edge": "zeexai",
  "web-cloud": "hac-builder-backend",
};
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
    title: "Voice assistants",
    headline: "Practise interviews out loud",
    description:
      "Speak to a virtual interviewer and practise answering technical questions. The same voice technology can help customers ask questions about your services.",
    highlights: [
      "Answer spoken questions while writing code.",
      "Use a webcam to animate the interviewer.",
      "Switch to a backup model if the live voice service drops.",
    ],
    liveLabel: "Launch DevInterview.AI",
    liveHref: "https://devinterviewbot.vercel.app",
    icon: Mic,
  },
  {
    id: "dashboards",
    code: "02",
    title: "Dashboards",
    headline: "One view of the work in progress",
    description:
      "Assign tasks, track changes and review reports. Each person sees the information their role requires.",
    highlights: [
      "Assign work from the web or an Android device.",
      "Notify managers when a task needs approval.",
      "Review team performance with role-based access.",
    ],
    liveLabel: "Open ZTasks Live",
    liveHref: "https://project-lilt.vercel.app",
    icon: LayoutDashboard,
  },
  {
    id: "vision-edge",
    code: "03",
    title: "Computer vision",
    headline: "Turn camera feeds into alerts",
    description:
      "Detect missing protective equipment or activity in restricted areas and flag events for a person to review.",
    highlights: [
      "Connect existing industrial cameras.",
      "Check for missing safety gear near the camera.",
      "Search recorded events and review alerts in one dashboard.",
    ],
    liveLabel: "Explore ZeexAI",
    liveHref: "https://zeexai.com",
    icon: ScanEye,
  },
  {
    id: "web-cloud",
    code: "04",
    title: "Web platforms",
    headline: "Create event IDs from photos",
    description:
      "Builder ID turns uploaded photos into framed IDs. Staff can process registrations while large images are resized in the background.",
    highlights: [
      "Upload a photo and choose an ID frame.",
      "Crop around faces and correct image orientation.",
      "Queue uploads and generate thumbnails in the background.",
    ],
    liveLabel: "Visit Builder ID Live",
    liveHref: "https://goa-beige.vercel.app",
    icon: Globe,
  },
];
export function HorizontalSolutionsShowcase() {
  const [activeId, setActiveId] = useState<SolutionId>("ai-voice");
  const current =
    SOLUTION_TABS.find((t) => t.id === activeId) ?? SOLUTION_TABS[0];

  return (
    <section
      id="solutions"
      data-guide={current.description}
      className="scroll-mt-20 bg-white py-14 sm:py-18 border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock>
          <p className="eyebrow">Featured solutions</p>
          <h2 className="display">Explore how our software works</h2>
        </RevealBlock>

        {/* Horizontal 4-Card Solution Strip */}
        <div
          className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
          role="group"
          aria-label="TAGVEDA solution categories"
        >
          {SOLUTION_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = tab.id === activeId;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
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
        <div className="product-panel mt-5 overflow-hidden rounded-xl border border-slate-200/90 bg-[#0A2342] text-white shadow-sm">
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
                  <span>Discuss a similar project</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="min-w-0 p-6 lg:col-span-7 self-center">
              <ArchitectureView
                key={current.id}
                project={
                  ENGINEERING_PROJECTS.find(
                    (p) => p.id === projectIds[current.id],
                  )!
                }
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
