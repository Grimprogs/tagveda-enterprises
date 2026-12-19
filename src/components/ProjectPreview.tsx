"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import {
  X,
  Maximize2,
  ArrowUpRight,
  AudioLines,
  ShieldCheck,
  Milk,
  Mails,
  BookOpen,
  Radar,
  ScanLine,
  Users,
  CarFront,
  FileCheck,
  Boxes,
  Film,
  AppWindow,
  Bell,
  type LucideIcon,
} from "lucide-react";
import type { EngineeringProject } from "@/lib/site-data";
import s from "./ProjectPreview.module.css";

type Demo = [
  LucideIcon,
  string,
  string,
  string,
  string,
  string,
  "chart" | "audio" | "list" | "scan" | "shop",
];
const concepts: Record<string, Demo> = {
  zeexattend: [
    ScanLine,
    "InternTrack",
    "Scan attendance",
    "Check-in recorded",
    "Today · 09:12",
    "#22d3bb",
    "scan",
  ],
  "yogeshwar-dairy": [
    Milk,
    "Yogeshwar Dairy",
    "Fresh from the dairy",
    "Milk · 1 litre",
    "Order on WhatsApp",
    "#ffda78",
    "shop",
  ],
  gyaansetu: [
    BookOpen,
    "GyaanSetu",
    "My study session",
    "Explain this chapter",
    "Start a mock interview",
    "#c4acff",
    "list",
  ],
  zmail: [
    Mails,
    "Zmail",
    "Priority inbox",
    "Revised proposal",
    "Schedule a demo",
    "#75b9ff",
    "list",
  ],
  "aegis-x-nidps": [
    ShieldCheck,
    "AEGIS-X",
    "Network activity",
    "Traffic overview",
    "Review alerts",
    "#3ce9c1",
    "chart",
  ],
  "hhgoa-rag": [
    AudioLines,
    "HH Goa",
    "Ask a question",
    "Listening in English",
    "Search event guides",
    "#ffaf5f",
    "audio",
  ],
  "uprise-bot": [
    Users,
    "UPRISE",
    "Community console",
    "Verify members",
    "XP history",
    "#b6a0ff",
    "list",
  ],
  incubs: [
    Boxes,
    "INCUBS",
    "Investor matches",
    "Seed · Technology",
    "View profile",
    "#ff958d",
    "list",
  ],
  reeliq: [
    Film,
    "ReelIQ",
    "Reel performance",
    "Audience interest",
    "View breakdown",
    "#ff8fb4",
    "chart",
  ],
  "vts-classifier": [
    CarFront,
    "VTS",
    "Vehicle classification",
    "Passenger car",
    "Review prediction",
    "#81eea9",
    "scan",
  ],
  "ami-audit-pipeline": [
    AudioLines,
    "ZAudit AI",
    "Interview transcript",
    "Speaker 02 · 01:46",
    "Compare responses",
    "#70cdfa",
    "audio",
  ],
  "zaudit-portal": [
    FileCheck,
    "ZAudit",
    "Review queue",
    "Pending interviews",
    "Assigned to me",
    "#fdc15b",
    "list",
  ],
  "arc-intent-hpns": [
    Radar,
    "ARC Intent",
    "Compare intent",
    "Personalised results",
    "Baseline",
    "#91afff",
    "chart",
  ],
  "zero-shot-auto-annotation": [
    ScanLine,
    "Auto-Annotation",
    "Label review",
    "Vehicle · 01",
    "Approve label",
    "#fdbf60",
    "scan",
  ],
  "notification-generator": [
    Bell,
    "Personalised alerts",
    "My notifications",
    "Application deadlines",
    "New schemes",
    "#81e8ef",
    "list",
  ],
  "sort-literary-cms": [
    AppWindow,
    "SORT Literary Club",
    "Issue editor",
    "Campus stories",
    "Events & features",
    "#ffcb7c",
    "list",
  ],
};
function Mock({ demo }: { demo: Demo }) {
  const [Icon, title, headline, first, second, color, kind] = demo;
  return (
    <svg viewBox="0 0 400 238" className={s.mock} aria-hidden="true">
      <rect width="400" height="238" fill="#08162b" />
      <circle cx="340" cy="-10" r="190" fill={color} opacity=".09" />
      <rect width="400" height="45" fill="#ffffff09" />
      <Icon x="20" y="11" width="23" height="23" color={color} />
      <text x="53" y="29" fill="#fff" fontWeight="700" fontSize="17">
        {title}
      </text>
      <text
        x="379"
        y="28"
        textAnchor="end"
        fill={color}
        fontSize="12"
        letterSpacing="1.4"
      >
        UI CONCEPT
      </text>
      <text x="20" y="82" fill="white" fontSize="22" fontWeight="650">
        {headline}
      </text>
      {kind === "chart" ? (
        <>
          {[104, 128, 152, 176].map((y) => (
            <path
              key={y}
              d={`M20 ${y}h360`}
              stroke="#ffffff26"
              strokeDasharray="3 5"
            />
          ))}
          <path
            d="M20 173Q80 152 103 159T187 148 250 142 309 123 380 103V182H20Z"
            fill={color}
            opacity=".13"
          />
          <path
            d="M20 173Q80 152 103 159T187 148 250 142 309 123 380 103"
            stroke={color}
            strokeWidth="4"
            fill="none"
          />
        </>
      ) : kind === "audio" ? (
        <>
          {Array.from({ length: 60 }, (_, i) => {
            const h = 5 + Math.abs(Math.sin(i * 0.25) * Math.cos(i * 4)) * 73;
            return (
              <rect
                key={i}
                x={21 + i * 6}
                y={140 - h / 2}
                width="3.5"
                height={h}
                rx="2"
                fill={i < 36 ? color : "#506681"}
              />
            );
          })}
        </>
      ) : kind === "list" ? (
        <>
          {[first, second].map((t, i) => (
            <g key={t} transform={`translate(20 ${103 + 58 * i})`}>
              <rect width="360" height="48" rx="9" fill="#ffffff10" />
              <circle cx="23" cy="24" r="6" fill={color} />
              <text x="42" y="30" fill="white" fontSize="17">
                {t}
              </text>
              <path
                d="M328 18l6 6-6 6"
                fill="none"
                stroke={color}
                strokeWidth="2"
              />
            </g>
          ))}
        </>
      ) : (
        <>
          <rect
            x="21"
            y="102"
            width="112"
            height="112"
            rx="16"
            stroke={color}
            fill={color}
            fillOpacity=".09"
          />
          {kind === "shop" ? (
            <Milk x="42" y="124" size="68" color={color} />
          ) : kind === "scan" &&
            Icon === ScanLine &&
            title === "InternTrack" ? (
            <ScanLine x="40" y="120" size="74" color={color} />
          ) : (
            <CarFront x="40" y="120" size="74" color={color} />
          )}
          <text x="153" y="147" fill="white" fontSize="18">
            {first}
          </text>
          <text x="153" y="181" fill={color} fontSize="16">
            {second}
          </text>
        </>
      )}
      {(kind === "audio" || kind === "chart") && (
        <>
          <text x="20" y="214" fill="white" fontSize="14">
            {first}
          </text>
          <text x="380" y="214" textAnchor="end" fill={color} fontSize="14">
            {second}
          </text>
        </>
      )}
    </svg>
  );
}
export function ProjectPreview({ project }: { project: EngineeringProject }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(false);
  const demo = concepts[project.id],
    src = project.previewImage?.replace(".webp", ".jpg");
  const visual = demo ? (
    <Mock demo={demo} />
  ) : src ? (
    <Image
      src={src}
      alt={project.title + " preview"}
      width={1280}
      height={720}
      sizes="(max-width:760px) 92vw, 340px"
      unoptimized={!["drone-cv", "traffic-mvp"].includes(project.id)}
    />
  ) : null;
  return (
    <>
      <button
        type="button"
        className={s.tile}
        aria-label={"View " + project.title + " preview"}
        onClick={() => {
          setOpened(true);
          dialog.current?.showModal();
        }}
      >
        {visual}
        <Maximize2 className={s.expand} size={28} />
      </button>
      <dialog
        className={s.dialog}
        ref={dialog}
        aria-label={project.title}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <header>
          <strong>{project.title}</strong>
          <button
            aria-label="Close project preview"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </header>
        {opened &&
          (demo
            ? visual
            : src && (
                <Image
                  src={src}
                  alt={project.title}
                  width={1280}
                  height={720}
                  unoptimized
                />
              ))}
        <footer>
          {demo && <span>Illustrative interface</span>}
          {demo && project.previewImage && (
            <a
              href={project.previewImage}
              target="_blank"
              rel="noopener noreferrer"
            >
              Original preview
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              Visit website <ArrowUpRight size={16} />
            </a>
          )}
        </footer>
      </dialog>
    </>
  );
}
