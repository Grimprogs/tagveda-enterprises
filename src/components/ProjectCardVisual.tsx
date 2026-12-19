"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Mail,
  MessageCircle,
  ShieldCheck,
  TrendingUp,
  Smartphone,
  Film,
  Car,
  AudioWaveform,
  Award,
  Mic,
  BookOpen,
  Terminal,
  Camera,
  Tag,
} from "lucide-react";
import type { EngineeringProject } from "@/lib/site-data";

function CustomProjectVisual({ project }: { project: EngineeringProject }) {
  switch (project.id) {
    case "gyaansetu":
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#F8FAFC] p-3.5 text-[#0A2342]">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold">
              <BookOpen className="h-3.5 w-3.5 text-[#9A7818]" /> LearnSphere Tutor
            </span>
            <span className="inline-flex items-center gap-1 rounded bg-slate-200/80 px-2 py-0.5 font-mono text-[9px] text-slate-700">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
              Ollama + ChromaDB
            </span>
          </div>
          <div className="grid grid-cols-12 gap-2 my-auto">
            <div className="col-span-6 rounded border border-slate-200 bg-white p-2 space-y-1.5">
              <p className="text-[9px] font-semibold text-slate-400">TUTOR CHAT</p>
              <div className="rounded bg-slate-100 px-2 py-1 text-[10px] text-slate-700">
                Explain binary search bounds
              </div>
              <motion.div
                animate={{ opacity: [0.75, 1, 0.75] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="rounded bg-[#0A2342] px-2 py-1 text-[10px] text-white"
              >
                Use left &lt;= right with mid +/- 1
              </motion.div>
            </div>
            <div className="col-span-6 rounded border border-slate-200 bg-[#0F172A] p-2 font-mono text-[9px] text-slate-200">
              <p className="text-slate-400 mb-1">solution.py</p>
              <p>def search(nums, t):</p>
              <p className="text-amber-300 pl-2">l, r = 0, len(nums)-1</p>
              <p className="text-emerald-300 pl-2">
                return mid<span className="animate-pulse">_</span>
              </p>
            </div>
          </div>
          <div className="flex justify-between text-[10px] text-slate-500">
            <span>Whisper STT · Piper TTS</span>
            <span className="font-medium text-[#0A2342]">10 Study Routes</span>
          </div>
        </div>
      );

    case "hhgoa-rag":
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#F8FAFC] p-3.5 text-[#0A2342]">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold">
              <Mic className="h-3.5 w-3.5 text-[#9A7818]" /> HH Goa Voice RAG
            </span>
            <span className="rounded bg-emerald-100 px-2 py-0.5 font-mono text-[9px] font-medium text-emerald-800">
              Sarvam AI · &lt;200ms
            </span>
          </div>
          <div className="space-y-1.5 my-auto">
            <div className="flex items-center gap-2 rounded border border-slate-200 bg-white px-2.5 py-1.5 text-[10px]">
              <div className="flex items-center gap-0.5 h-3.5">
                {[45, 90, 60, 100, 50, 85, 40].map((h, i) => (
                  <motion.span
                    key={i}
                    animate={{ scaleY: [0.4, 1, 0.4] }}
                    transition={{
                      duration: 1.1,
                      repeat: Infinity,
                      delay: i * 0.12,
                    }}
                    className="w-1 origin-center rounded-full bg-[#9A7818]"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
              <span className="truncate font-medium text-slate-700">
                &ldquo;MSMARCO-XI Hindi Voice Query&rdquo;
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 text-[9px]">
              <div className="rounded border border-slate-200 bg-white p-1.5 text-center">
                <p className="font-semibold text-[#0A2342]">ONNX MiniLM</p>
                <p className="text-slate-500">384-dim · 3ms</p>
              </div>
              <div className="rounded border border-slate-200 bg-white p-1.5 text-center">
                <p className="font-semibold text-[#0A2342]">RRF Search</p>
                <p className="text-slate-500">4 strategies</p>
              </div>
              <div className="rounded border border-slate-200 bg-white p-1.5 text-center">
                <p className="font-semibold text-[#0A2342]">Guardrail</p>
                <p className="text-slate-500">Sub-3ms pass</p>
              </div>
            </div>
          </div>
          <div className="flex justify-between text-[10px] text-slate-500">
            <span>6 Indian Languages + EN</span>
            <span>Dockerized RAG</span>
          </div>
        </div>
      );

    case "aegis-x-nidps":
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#F8FAFC] p-3.5 text-[#0A2342]">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold">
              <ShieldCheck className="h-3.5 w-3.5 text-[#9A7818]" /> AEGIS-X Security Monitor
            </span>
            <span className="inline-flex items-center gap-1 rounded bg-[#0A2342] px-2 py-0.5 font-mono text-[9px] text-white">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              SHAP XAI
            </span>
          </div>
          <div className="rounded border border-slate-200 bg-white p-2.5 my-auto space-y-1.5">
            <div className="flex justify-between text-[10px] font-semibold text-slate-600">
              <span>Feature Attribution (SHAP)</span>
              <span className="text-emerald-700">Mitigated</span>
            </div>
            {[
              { feat: "SYN Flag Rate", val: "+0.42", w: "78%" },
              { feat: "Packet Entropy", val: "+0.31", w: "58%" },
              { feat: "Port Variance", val: "+0.19", w: "38%" },
            ].map((row, idx) => (
              <div key={row.feat} className="space-y-0.5 text-[9px]">
                <div className="flex justify-between text-slate-600">
                  <span>{row.feat}</span>
                  <span className="font-mono font-semibold text-[#0A2342]">{row.val}</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded bg-slate-100">
                  <motion.div
                    animate={{ width: ["40%", row.w, "65%", row.w] }}
                    transition={{ duration: 4, repeat: Infinity, delay: idx * 0.3 }}
                    className="h-full rounded bg-[#0A2342]"
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-[10px] text-slate-500">
            <span>Live Packet Inspection</span>
            <span>Auto-Block Policy</span>
          </div>
        </div>
      );

    case "traffic-mvp":
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#0F172A] p-3.5 text-slate-100">
          <div className="flex items-center justify-between border-b border-slate-700/80 pb-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold">
              <Terminal className="h-3.5 w-3.5 text-[#D3AF3E]" /> Jetson Xavier NX · C++17
            </span>
            <span className="rounded bg-amber-500/20 px-2 py-0.5 font-mono text-[9px] text-amber-300">
              CAN-USB Active
            </span>
          </div>
          <div className="rounded border border-slate-700 bg-[#020617] p-2.5 font-mono text-[10px] space-y-1 my-auto">
            <p className="text-slate-400">[RS4D080] frame_id=0x2A1 rate=20Hz</p>
            <p className="text-emerald-400">[SPEED] target_01: 62.4 km/h (OK)</p>
            <p className="text-amber-300">[VIOLATION] target_02: 94.0 km/h &gt; 80</p>
            <p className="text-sky-300">[P10_LED] display_updated: &quot;SLOW DOWN&quot;</p>
          </div>
          <div className="flex justify-between font-mono text-[9px] text-slate-400">
            <span>Radar → GCAN → Jetson</span>
            <span>P10 LED Output</span>
          </div>
        </div>
      );

    case "drone-cv":
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#F8FAFC] p-3.5 text-[#0A2342]">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold">
              <Camera className="h-3.5 w-3.5 text-[#9A7818]" /> Jetson Drone CV (ONNX)
            </span>
            <span className="rounded bg-slate-200 px-2 py-0.5 font-mono text-[9px] text-slate-700">
              best.onnx
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 my-auto">
            <div className="rounded border border-slate-200 bg-white p-2.5">
              <p className="text-[9px] font-semibold text-slate-400">DATASET BUILDER</p>
              <p className="mt-1 text-xs font-bold text-[#0A2342]">Frame Extractor</p>
              <p className="mt-0.5 text-[10px] text-slate-500">Drone + Site MP4s</p>
              <p className="mt-1 font-mono text-[9px] text-emerald-700">config.yaml ready</p>
            </div>
            <div className="rounded border border-slate-200 bg-white p-2.5">
              <p className="text-[9px] font-semibold text-slate-400">EDGE INFERENCE</p>
              <p className="mt-1 text-xs font-bold text-[#0A2342]">Person Detector</p>
              <p className="mt-0.5 text-[10px] text-slate-500">C++ / Python ONNX</p>
              <p className="mt-1 font-mono text-[9px] text-[#9A7818]">Jetson Deployed</p>
            </div>
          </div>
          <div className="flex justify-between text-[10px] text-slate-500">
            <span>Aerial Site Monitoring</span>
            <span>On-Device Weights</span>
          </div>
        </div>
      );

    case "zero-shot-auto-annotation":
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#F8FAFC] p-3.5 text-[#0A2342]">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold">
              <Tag className="h-3.5 w-3.5 text-[#9A7818]" /> Dataset Auto-Labeler
            </span>
            <span className="rounded bg-slate-200 px-2 py-0.5 font-mono text-[9px] text-slate-700">
              COCO · YOLO JSON
            </span>
          </div>
          <div className="rounded border border-slate-200 bg-white p-2.5 my-auto space-y-2">
            <div className="flex items-center justify-between text-[10px]">
              <span className="font-medium">batch_site_04.zip (240 frames)</span>
              <span className="font-mono text-emerald-700">Auto-Labeling</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
              <motion.div
                animate={{ width: ["20%", "100%"] }}
                transition={{ duration: 3.5, repeat: Infinity }}
                className="h-full rounded-full bg-emerald-600"
              />
            </div>
            <div className="grid grid-cols-3 gap-1.5 text-center text-[9px]">
              <div className="rounded border border-sky-200 bg-sky-50 py-1 font-medium text-sky-800">
                Bounding Boxes
              </div>
              <div className="rounded border border-amber-200 bg-amber-50 py-1 font-medium text-amber-800">
                Polygon Masks
              </div>
              <div className="rounded border border-emerald-200 bg-emerald-50 py-1 font-medium text-emerald-800">
                Export Ready
              </div>
            </div>
          </div>
          <div className="flex justify-between text-[10px] text-slate-500">
            <span>Open-Vocab Detection</span>
            <span>Async REST API</span>
          </div>
        </div>
      );

    case "yogeshwar-dairy":
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#FFFDF8] p-3.5 text-[#0A2342]">
          <div className="flex items-center justify-between border-b border-amber-200/60 pb-2">
            <span className="text-[11px] font-bold text-[#0A2342]">
              Yogeshwar Dairy Storefront
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2 py-0.5 text-[9px] font-semibold text-white">
              <MessageCircle className="h-2.5 w-2.5" /> WhatsApp Chat
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-auto py-1">
            {[
              { name: "Fresh A2 Milk", tag: "Daily" },
              { name: "Pure Desi Ghee", tag: "Artisanal" },
              { name: "Paneer & Curd", tag: "Farm Fresh" },
            ].map((p, idx) => (
              <motion.div
                key={p.name}
                animate={{ y: [0, -2, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, delay: idx * 0.45, ease: "easeInOut" }}
                className="rounded-md border border-slate-200 bg-white p-2 shadow-2xs"
              >
                <div className="h-5 rounded bg-amber-50 mb-1 flex items-center justify-center text-[9px] font-semibold text-[#9A7818]">
                  {p.tag}
                </div>
                <p className="truncate text-[10px] font-semibold text-[#0A2342]">
                  {p.name}
                </p>
              </motion.div>
            ))}
          </div>
          <div className="flex items-center justify-between text-[10px] text-slate-600">
            <span>Customer Feedback Portal</span>
            <span className="font-medium text-[#0A2342]">User Login</span>
          </div>
        </div>
      );

    case "zmail":
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#F8FAFC] p-3.5 text-[#0A2342]">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold">
              <Mail className="h-3.5 w-3.5 text-[#9A7818]" /> Zmail CRM Inbox
            </span>
            <span className="inline-flex items-center gap-1 rounded bg-emerald-100 px-2 py-0.5 font-mono text-[9px] text-emerald-800">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-600" />
              Gmail OAuth
            </span>
          </div>
          <div className="space-y-1.5 my-auto">
            {[
              { from: "Enterprise Lead", tag: "Hot Lead", color: "bg-amber-100 text-amber-800" },
              { from: "Cloud Infra Partner", tag: "Vendor", color: "bg-sky-100 text-sky-800" },
              { from: "Client Onboarding", tag: "Client", color: "bg-emerald-100 text-emerald-800" },
            ].map((row) => (
              <div
                key={row.from}
                className="flex items-center justify-between rounded border border-slate-200 bg-white px-2.5 py-1.5 text-[10px]"
              >
                <span className="font-medium text-slate-700">{row.from}</span>
                <span className={`rounded px-1.5 py-0.5 font-mono text-[9px] ${row.color}`}>
                  {row.tag}
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between text-[10px] text-slate-500">
            <span>Supabase Contact Sync</span>
            <span>Threaded Inbox</span>
          </div>
        </div>
      );

    case "ami-audit-pipeline":
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#F8FAFC] p-3.5 text-[#0A2342]">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold">
              <AudioWaveform className="h-3.5 w-3.5 text-[#9A7818]" /> Serverless ASR Audit
            </span>
            <span className="rounded bg-slate-200 px-2 py-0.5 font-mono text-[9px] text-slate-700">
              Terraform AWS
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-auto">
            {[
              { step: "Stage 1", title: "Gemini ASR", metric: "Audio Chunks" },
              { step: "Stage 2", title: "QA Mapper", metric: "Coverage" },
              { step: "Stage 3", title: "RDS Audit", metric: "Validated" },
            ].map((s) => (
              <div
                key={s.step}
                className="rounded-md border border-slate-200 bg-white p-2 text-center"
              >
                <p className="font-mono text-[9px] text-[#9A7818]">{s.step}</p>
                <p className="mt-0.5 text-[11px] font-semibold text-[#0A2342]">{s.title}</p>
                <p className="mt-0.5 text-[9px] text-slate-500">{s.metric}</p>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-1 h-3">
            {[40, 75, 50, 90, 60, 85, 45, 95, 65, 80].map((h, i) => (
              <motion.span
                key={i}
                animate={{ scaleY: [0.4, 1, 0.4] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.1 }}
                className="flex-1 origin-bottom rounded-full bg-[#0A2342]/75"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      );

    case "zaudit-portal":
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#F8FAFC] p-3.5 text-[#0A2342]">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold">
              <ShieldCheck className="h-3.5 w-3.5 text-[#9A7818]" /> ZAudit Portal
            </span>
            <span className="rounded bg-[#0A2342] px-2 py-0.5 font-mono text-[9px] text-white">
              Django ASGI
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 my-auto">
            <div className="rounded-md border border-slate-200 bg-white p-2.5">
              <p className="text-[10px] text-slate-500">Compliance Score</p>
              <p className="mt-0.5 text-lg font-bold text-[#0A2342]">96.4%</p>
              <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-100">
                <motion.div
                  animate={{ width: ["65%", "96%"] }}
                  transition={{ duration: 2.5, repeat: Infinity, repeatType: "reverse" }}
                  className="h-full rounded-full bg-emerald-600"
                />
              </div>
            </div>
            <div className="rounded-md border border-slate-200 bg-white p-2.5">
              <p className="text-[10px] text-slate-500">Audit Records</p>
              <p className="mt-0.5 text-lg font-bold text-[#0A2342]">142</p>
              <p className="mt-1 text-[9px] font-medium text-[#9A7818]">
                Gemini QA Checked
              </p>
            </div>
          </div>
          <div className="flex justify-between text-[10px] text-slate-500">
            <span>Role Scoped Accounts</span>
            <span>Audit Detail Views</span>
          </div>
        </div>
      );

    case "arc-intent-hpns":
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#F8FAFC] p-3.5 text-[#0A2342]">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold">
              <TrendingUp className="h-3.5 w-3.5 text-[#9A7818]" /> ARC Intent (HPNS)
            </span>
            <span className="font-mono text-[9px] text-slate-500">TanStack Start</span>
          </div>
          <div className="rounded-md border border-slate-200 bg-white p-2.5 my-auto">
            <div className="flex justify-between text-[10px] text-slate-600 mb-1.5">
              <span>HPNS Routing Comparison</span>
              <span className="text-emerald-700 font-semibold">+41.8% Lift</span>
            </div>
            <svg viewBox="0 0 220 48" className="w-full h-11" fill="none">
              <motion.path
                d="M5 42 C 45 39, 70 26, 110 24 C 145 22, 175 10, 215 6"
                stroke="#0A2342"
                strokeWidth="2.2"
                strokeLinecap="round"
                initial={{ pathLength: 0.2 }}
                animate={{ pathLength: [0.2, 1, 1] }}
                transition={{ duration: 3.5, repeat: Infinity }}
              />
              <path
                d="M5 44 C 50 42, 95 39, 145 36 C 180 34, 200 31, 215 29"
                stroke="#94A3B8"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
            </svg>
          </div>
          <div className="flex justify-between text-[10px] text-slate-500">
            <span>Interactive Demo</span>
            <span>Analytics Dashboard</span>
          </div>
        </div>
      );

    case "uprise-bot":
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#F8FAFC] p-3.5 text-[#0A2342]">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold">
              <Award className="h-3.5 w-3.5 text-[#9A7818]" /> UPRISE XP Console
            </span>
            <span className="rounded bg-indigo-100 px-2 py-0.5 font-mono text-[9px] text-indigo-800">
              Discord + Prisma
            </span>
          </div>
          <div className="space-y-1.5 my-auto">
            {[
              { rank: "#01", name: "Community Lead", xp: "14,280 XP", pct: "92%" },
              { rank: "#02", name: "Top Inviter", xp: "11,940 XP", pct: "78%" },
              { rank: "#03", name: "Verified Builder", xp: "9,410 XP", pct: "62%" },
            ].map((r, idx) => (
              <div
                key={r.rank}
                className="rounded border border-slate-200 bg-white px-2.5 py-1.5"
              >
                <div className="flex justify-between text-[10px]">
                  <span className="font-medium">
                    <span className="font-mono text-[#9A7818] mr-1.5">{r.rank}</span>
                    {r.name}
                  </span>
                  <span className="font-mono text-slate-500">{r.xp}</span>
                </div>
                <div className="mt-1 h-1 w-full overflow-hidden rounded bg-slate-100">
                  <motion.div
                    animate={{ width: ["45%", r.pct, r.pct] }}
                    transition={{ duration: 3.4, repeat: Infinity, delay: idx * 0.35, ease: "easeInOut" }}
                    className="h-full rounded bg-[#0A2342]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case "incubs":
      return (
        <div className="flex h-full w-full items-center justify-center gap-3 bg-[#F8FAFC] p-3.5 text-[#0A2342]">
          <div className="w-1/2 rounded-lg border border-slate-200 bg-white p-2.5 shadow-2xs">
            <div className="flex items-center justify-between text-[9px] font-semibold">
              <span className="inline-flex items-center gap-1">
                <Smartphone className="h-3 w-3 text-[#9A7818]" /> Startup Card
              </span>
              <span className="rounded bg-amber-100 px-1.5 py-0.5 text-amber-800">Seed</span>
            </div>
            <p className="mt-1.5 text-[11px] font-bold">B2B Supply SaaS</p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
              <motion.div
                animate={{ width: ["55%", "82%", "55%"] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                className="h-full rounded-full bg-[#0A2342]"
              />
            </div>
            <p className="mt-1 text-[9px] text-slate-500">Campaign Active</p>
          </div>
          <div className="w-1/2 rounded-lg border border-slate-200 bg-white p-2.5 text-center shadow-2xs">
            <p className="font-mono text-[9px] font-semibold text-[#9A7818]">INVESTOR MATCH</p>
            <motion.div
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              className="mx-auto my-1.5 flex h-11 w-11 items-center justify-center rounded-full border-4 border-[#0A2342] text-xs font-bold"
            >
              94%
            </motion.div>
            <p className="text-[9px] text-slate-500">Expo + Supabase</p>
          </div>
        </div>
      );

    case "reeliq":
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#F8FAFC] p-3.5 text-[#0A2342]">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold">
              <Film className="h-3.5 w-3.5 text-[#9A7818]" /> ReelIQ Analytics
            </span>
            <span className="rounded bg-emerald-100 px-2 py-0.5 font-mono text-[9px] font-semibold text-emerald-800">
              Score 91/100
            </span>
          </div>
          <div className="grid grid-cols-4 gap-1.5 my-auto">
            {["0:02", "0:08", "0:16", "0:28"].map((t, i) => (
              <motion.div
                key={t}
                animate={{ borderColor: ["#E2E8F0", "#D3AF3E", "#E2E8F0"], y: [0, -2, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.55 }}
                className="flex flex-col items-center justify-center rounded border border-slate-200 bg-white py-2.5"
              >
                <span className="font-mono text-[9px] font-semibold text-[#9A7818]">{t}</span>
                <span className="mt-1 text-[9px] text-slate-600">
                  {["Hook", "Pace", "CTA", "Peak"][i]}
                </span>
              </motion.div>
            ))}
          </div>
          <div className="flex justify-between text-[10px] text-slate-500">
            <span>Python Scraper + LLM</span>
            <span>Vitest Verified</span>
          </div>
        </div>
      );

    case "vts-classifier":
    default:
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#F8FAFC] p-3.5 text-[#0A2342]">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold">
              <Car className="h-3.5 w-3.5 text-[#9A7818]" /> Vehicle Classifier (VTS)
            </span>
            <span className="font-mono text-[9px] text-slate-500">Random Forest ML</span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-auto">
            {[
              { cls: "Car", conf: "97.2%", border: "border-sky-300 bg-sky-50" },
              { cls: "Bike", conf: "94.8%", border: "border-amber-300 bg-amber-50" },
              { cls: "Bus", conf: "96.1%", border: "border-emerald-300 bg-emerald-50" },
            ].map((b, idx) => (
              <motion.div
                key={b.cls}
                animate={{ scale: [1, 1.03, 1] }}
                transition={{ duration: 2.8, repeat: Infinity, delay: idx * 0.5 }}
                className={`rounded border ${b.border} p-2 text-center`}
              >
                <p className="text-xs font-bold text-[#0A2342]">{b.cls}</p>
                <p className="mt-0.5 font-mono text-[10px] text-slate-600">{b.conf}</p>
              </motion.div>
            ))}
          </div>
          <div className="flex justify-between text-[10px] text-slate-500">
            <span>Feature Extractor</span>
            <span>Joblib Inference</span>
          </div>
        </div>
      );
  }
}

function MultiScreenReel({
  images,
  alt,
  hovered,
}: {
  images: string[];
  alt: string;
  hovered: boolean;
}) {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const interval = setInterval(
      () => setIndex((prev) => (prev + 1) % images.length),
      hovered ? 1800 : 3400
    );
    return () => clearInterval(interval);
  }, [images.length, hovered, reduced]);

  return (
    <div className="relative h-full w-full overflow-hidden bg-slate-100">
      <AnimatePresence mode="wait">
        <motion.div
          key={images[index]}
          initial={{ opacity: 0.2, scale: 1.02 }}
          animate={{ opacity: 1, scale: hovered ? 1.03 : 1 }}
          exit={{ opacity: 0.2 }}
          transition={{ duration: 0.45 }}
          className="relative h-full w-full"
        >
          <Image
            src={images[index]}
            alt={alt}
            fill
            unoptimized
            className="object-cover object-top"
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function ProjectCardVisual({
  project,
  onOpenDiagram,
}: {
  project: EngineeringProject;
  onOpenDiagram: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const targetUrl = project.liveUrl || project.githubUrl;

  const visualContent = project.scrollImage ? (
    <div className="relative h-full w-full overflow-hidden bg-white">
      <motion.div
        animate={{
          y: hovered ? ["0%", "-55%", "0%"] : ["0%", "-42%", "0%"],
        }}
        transition={{
          duration: hovered ? 8 : 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="w-full"
      >
        <Image
          src={project.scrollImage}
          alt={`${project.title} walkthrough reel`}
          width={1280}
          height={2160}
          unoptimized
          className="h-auto w-full object-cover object-top"
        />
      </motion.div>
    </div>
  ) : project.reelImages && project.reelImages.length > 1 ? (
    <MultiScreenReel
      images={project.reelImages}
      alt={`${project.title} multi-screen preview`}
      hovered={hovered}
    />
  ) : project.previewImage?.endsWith(".webp") ? (
    <motion.div
      animate={{ scale: hovered ? 1.02 : 1 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="relative h-full w-full bg-[#071930]"
    >
      <Image
        src={project.previewImage}
        alt={`${project.title} animated live reel`}
        fill
        unoptimized
        className="object-cover object-top"
      />
      <span className="pointer-events-none absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded bg-[#071930]/85 px-2 py-0.5 font-mono text-[9px] font-semibold text-[#D3AF3E] border border-[#D3AF3E]/30 backdrop-blur-xs">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
        REEL
      </span>
    </motion.div>
  ) : project.previewImage ? (
    <div className="relative h-full w-full overflow-hidden bg-slate-100">
      <motion.div
        animate={{
          scale: hovered ? 1.07 : [1, 1.05, 1],
          x: hovered ? 0 : [0, -6, 4, 0],
          y: hovered ? 0 : [0, -4, 0],
        }}
        transition={{
          duration: hovered ? 0.3 : 11,
          repeat: hovered ? 0 : Infinity,
          ease: "easeInOut",
        }}
        className="relative h-full w-full"
      >
        <Image
          src={project.previewImage}
          alt={`${project.title} preview`}
          fill
          unoptimized
          className="object-cover object-top"
        />
      </motion.div>
      {(project.id === "traffic-mvp" || project.id === "drone-cv") && (
        <>
          <motion.div
            animate={{ y: ["-10%", "110%"] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-[#D3AF3E]/80 to-transparent shadow-[0_0_8px_rgba(211,175,62,0.65)]"
          />
          <span className="pointer-events-none absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded bg-[#071930]/85 px-2 py-0.5 font-mono text-[9px] font-semibold text-[#D3AF3E] border border-[#D3AF3E]/30 backdrop-blur-xs">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            {project.id === "traffic-mvp" ? "RADAR 20Hz" : "ONNX EDGE"}
          </span>
        </>
      )}
    </div>
  ) : (
    <CustomProjectVisual project={project} />
  );

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group/vis relative aspect-16/9 w-full overflow-hidden rounded-t-lg border-b border-slate-200/80 bg-slate-100"
    >
      {targetUrl ? (
        <a
          href={targetUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title}`}
          className="block h-full w-full"
        >
          {visualContent}
        </a>
      ) : (
        <button
          type="button"
          onClick={onOpenDiagram}
          aria-label={`Inspect ${project.title} architecture`}
          className="block h-full w-full text-left cursor-pointer"
        >
          {visualContent}
        </button>
      )}

      {/* Subtle Top-Right Status Pill */}
      <div className="pointer-events-none absolute top-2.5 right-2.5 flex items-center gap-1.5">
        {project.liveUrl ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/90 bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 shadow-xs backdrop-blur-xs">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
            Live
          </span>
        ) : project.githubUrl ? (
          <span className="inline-flex items-center rounded-full border border-slate-200/90 bg-white/95 px-2.5 py-0.5 text-[11px] font-medium text-[#0A2342] shadow-xs backdrop-blur-xs">
            GitHub
          </span>
        ) : (
          <span className="inline-flex items-center rounded-full border border-slate-200/90 bg-white/95 px-2.5 py-0.5 text-[11px] font-medium text-slate-600 shadow-xs backdrop-blur-xs">
            Private Build
          </span>
        )}
      </div>

      {/* Subtle Bottom-Right Architecture Quick Trigger */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onOpenDiagram();
        }}
        className="absolute right-2.5 bottom-2.5 rounded-md border border-slate-200/90 bg-white/95 px-2.5 py-1 font-mono text-[10px] font-medium text-[#0A2342] shadow-xs transition-colors hover:border-[#0A2342] cursor-pointer backdrop-blur-xs"
      >
        Architecture ↗
      </button>
    </div>
  );
}
