"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface HeroPreviewItem {
  id: string;
  label: string;
  domain: string;
  href: string;
  image: string;
  caption: string;
  category: string;
}

const HERO_PREVIEWS: HeroPreviewItem[] = [
  {
    id: "zeexai",
    label: "ZeexAI",
    domain: "zeexai.com",
    href: "https://zeexai.com",
    image: "/projects/zeexai.jpg",
    caption: "Industrial AI surveillance, PPE compliance & real-time RTSP analytics.",
    category: "AI & Computer Vision",
  },
  {
    id: "ztasks",
    label: "ZTasks",
    domain: "project-lilt.vercel.app",
    href: "https://project-lilt.vercel.app",
    image: "/projects/ztasks.jpg",
    caption: "Cross-platform enterprise task allocation & mobile ops with Postgres RLS.",
    category: "Full-Stack SaaS",
  },
  {
    id: "devinterview",
    label: "DevInterview.AI",
    domain: "devinterviewbot.vercel.app",
    href: "https://devinterviewbot.vercel.app",
    image: "/projects/dev-interview-bot.jpg",
    caption: "3D avatar voice-to-voice coding interview simulator with live editor.",
    category: "Voice & LLM",
  },
  {
    id: "janconnect",
    label: "JAN-CONNECT",
    domain: "jan-connect.vercel.app",
    href: "https://jan-connect.vercel.app",
    image: "/projects/jan-connect.jpg",
    caption: "Smart city civic issue reporting and municipal accountability dashboard.",
    category: "Civic Platform",
  },
];

export function HeroArchitectureDiagram() {
  const [activeId, setActiveId] = useState<string>(HERO_PREVIEWS[0].id);
  const current =
    HERO_PREVIEWS.find((item) => item.id === activeId) ?? HERO_PREVIEWS[0];

  return (
    <div className="space-y-3">
      {/* Switcher Tabs */}
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Featured live products"
      >
        {HERO_PREVIEWS.map((item) => {
          const active = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveId(item.id)}
              className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                active
                  ? "border-[#D3AF3E] bg-[#D3AF3E] text-[#0A2342] font-semibold"
                  : "border-white/15 bg-[#071930]/70 text-slate-300 hover:border-white/30 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Realistic Browser Frame Preview */}
      <div className="overflow-hidden rounded-xl border border-white/15 bg-[#071930] shadow-2xl">
        {/* Browser Top Bar */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#0A2342]/90 px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <a
            href={current.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded bg-[#071930] px-3 py-1 font-mono text-[11px] text-slate-300 border border-white/10 hover:border-[#D3AF3E]/60 hover:text-[#D3AF3E] transition-colors"
          >
            <span>{current.domain}</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Live
          </span>
        </div>

        {/* Real Live Product Screenshot */}
        <a
          href={current.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative block aspect-16/9 w-full overflow-hidden bg-[#0F172A]"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0.25 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.25 }}
              transition={{ duration: 0.2 }}
              className="relative h-full w-full"
            >
              <Image
                src={current.image}
                alt={`${current.label} live application screenshot`}
                fill
                unoptimized
                priority
                className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
              />
            </motion.div>
          </AnimatePresence>
        </a>

        {/* Clean Footer Caption */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#0A2342]/90 px-4 py-3">
          <div className="min-w-0">
            <span className="text-[11px] font-medium text-[#D3AF3E]">
              {current.category}
            </span>
            <p className="truncate text-xs text-slate-300">{current.caption}</p>
          </div>
          <a
            href={current.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#D3AF3E]/40 bg-[#071930] px-3 py-1.5 text-xs font-semibold text-[#D3AF3E] transition-colors hover:bg-[#D3AF3E] hover:text-[#0A2342]"
          >
            <span>Open App</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Grounded Thumbnail Strip of Additional Real Builds */}
      <div className="grid grid-cols-3 gap-2.5">
        {[
          {
            title: "Stock Valuation",
            img: "/projects/stock-analyzer.jpg",
            href: "https://stock-analyzer-seven-taupe.vercel.app",
          },
          {
            title: "Jetson Radar CV",
            img: "/projects/traffic-mvp.jpg",
            href: "https://github.com/Grimprogs/Traffic_MVP",
          },
          {
            title: "Drone Edge AI",
            img: "/projects/drone-cv.jpg",
            href: "#projects",
          },
        ].map((thumb) => (
          <a
            key={thumb.title}
            href={thumb.href}
            target={thumb.href.startsWith("http") ? "_blank" : undefined}
            rel={thumb.href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="group overflow-hidden rounded-lg border border-white/10 bg-[#071930] transition-colors hover:border-[#D3AF3E]/50"
          >
            <div className="relative aspect-16/9 w-full overflow-hidden">
              <Image
                src={thumb.img}
                alt={thumb.title}
                fill
                unoptimized
                className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <p className="truncate px-2.5 py-1.5 text-[11px] font-medium text-slate-300 group-hover:text-white">
              {thumb.title}
            </p>
          </a>
        ))}
      </div>
    </div>
  );
}
