"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  GitBranch,
  Workflow,
  X,
  ChevronDown,
  Monitor,
  Server,
  Cpu,
  Database,
  Radio,
} from "lucide-react";
import {
  ENGINEERING_PROJECTS,
  PROJECT_CATEGORIES,
  type ArchitectureTier,
  type EngineeringProject,
  type ProjectCategory,
} from "@/lib/site-data";
import { RevealBlock } from "@/components/MotionPrimitives";
import { ProjectCardVisual } from "@/components/ProjectCardVisual";

const TIER_META: Record<
  ArchitectureTier,
  {
    label: string;
    badgeClass: string;
    iconBgClass: string;
    borderClass: string;
    Icon: typeof Monitor;
  }
> = {
  client: {
    label: "Client UI",
    badgeClass: "bg-sky-50 text-sky-700 border-sky-200/80",
    iconBgClass: "bg-sky-50 text-sky-700 border-sky-200/70",
    borderClass: "border-slate-200",
    Icon: Monitor,
  },
  api: {
    label: "API / Logic",
    badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200/80",
    iconBgClass: "bg-indigo-50 text-indigo-700 border-indigo-200/70",
    borderClass: "border-slate-200",
    Icon: Server,
  },
  ai: {
    label: "AI / ML",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200/80",
    iconBgClass: "bg-amber-50 text-amber-700 border-amber-200/70",
    borderClass: "border-amber-200/80",
    Icon: Cpu,
  },
  data: {
    label: "Data / Store",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    iconBgClass: "bg-emerald-50 text-emerald-700 border-emerald-200/70",
    borderClass: "border-slate-200",
    Icon: Database,
  },
  edge: {
    label: "Edge / Hardware",
    badgeClass: "bg-slate-100 text-slate-700 border-slate-200",
    iconBgClass: "bg-slate-100 text-slate-700 border-slate-200/80",
    borderClass: "border-slate-200",
    Icon: Radio,
  },
};

function formatDisplayHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function ProjectsShowcase() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");
  const [showAll, setShowAll] = useState(false);
  const [activeDiagram, setActiveDiagram] = useState<EngineeringProject | null>(
    null,
  );

  useEffect(() => {
    if (!activeDiagram) return;
    const previous = document.activeElement as HTMLElement | null;
    const dialog = document.querySelector<HTMLElement>(
      '#projects [role="dialog"]',
    );
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog?.querySelector("button")?.focus({ preventScroll: true });
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Tab" && dialog) {
        const controls = dialog.querySelectorAll<HTMLElement>("button,a[href]");
        const first = controls[0],
          last = controls[controls.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
      if (e.key === "Escape") setActiveDiagram(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = overflow;
      previous?.focus({ preventScroll: true });
    };
  }, [activeDiagram]);

  const matchingProjects =
    selectedCategory === "All"
      ? ENGINEERING_PROJECTS
      : selectedCategory === "Live Deployments"
        ? ENGINEERING_PROJECTS.filter((project) => Boolean(project.liveUrl))
        : ENGINEERING_PROJECTS.filter(
            (project) => project.category === selectedCategory,
          );

  const visibleProjects =
    selectedCategory === "All" && !showAll
      ? matchingProjects.slice(0, 3)
      : matchingProjects;

  return (
    <section
      id="projects" data-guide="Pick a category to narrow the projects. Open a diagram to see how a system works."
      className="bg-[#F8FAFC] py-18 sm:py-22 border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock className="space-y-6">
          <div className="max-w-2xl space-y-2.5">
            <p className="eyebrow">Portfolio</p>
            <h2 className="display text-2xl font-bold tracking-tight text-[#0A2342] sm:text-3xl lg:text-4xl">
              Selected projects
            </h2>
            <p className="text-sm leading-relaxed text-[#4A586B] sm:text-base">
              Browse by category, try a live app or open a diagram to see how it
              works.
            </p>
          </div>

          <label className="block sm:hidden text-sm font-bold">
            Filter projects
            <select
              className="block w-full rounded-xl bg-white border border-slate-300 p-3 mt-2 text-base font-medium"
              value={selectedCategory}
              onChange={(event) => {
                setSelectedCategory(event.target.value as ProjectCategory);
                setShowAll(false);
              }}
            >
              {PROJECT_CATEGORIES.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </label>
          <div
            className="flex items-center gap-2 overflow-x-auto border-b border-slate-200/80 pb-4"
            role="group"
            aria-label="Filter projects by category"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              const count =
                category === "All"
                  ? ENGINEERING_PROJECTS.length
                  : category === "Live Deployments"
                    ? ENGINEERING_PROJECTS.filter((p) => Boolean(p.liveUrl))
                        .length
                    : ENGINEERING_PROJECTS.filter(
                        (p) => p.category === category,
                      ).length;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setSelectedCategory(category);
                    setShowAll(false);
                  }}
                  className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "border-[#0A2342] bg-[#0A2342] text-white"
                      : "border-slate-200 bg-white text-[#4A586B] hover:border-slate-300 hover:text-[#0A2342]"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                      active
                        ? "bg-white/15 text-slate-200"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </RevealBlock>

        {/* Project Cards Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{
                  duration: 0.22,
                  delay: Math.min(idx, 8) * 0.025,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex h-full flex-col justify-between overflow-hidden rounded-lg border border-slate-200/90 bg-white transition-all duration-200 hover:border-slate-300 hover:shadow-md"
              >
                <div>
                  {/* 16:9 Live Screenshot or Bespoke Visual */}
                  <ProjectCardVisual
                    project={project}
                    onOpenDiagram={() => setActiveDiagram(project)}
                  />

                  <div className="p-5 pb-0">
                    <span className="text-[11px] font-medium text-[#9A7818]">
                      {project.category}
                    </span>

                    <h3 className="mt-1 text-lg font-semibold tracking-tight text-[#0A2342]">
                      {project.liveUrl || project.githubUrl ? (
                        <a
                          href={project.liveUrl || project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 transition-colors hover:text-[#9A7818]"
                        >
                          <span>{project.title}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                        </a>
                      ) : (
                        project.title
                      )}
                    </h3>
                    <p className="mt-0.5 text-[13px] font-medium text-[#4A586B]">
                      {project.subtitle}
                    </p>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-4">
                  {/* Minimal Tech Chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200/70 bg-slate-50/80 px-2.5 py-0.5 text-[11px] font-medium text-slate-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Links Footer */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A2342] transition-colors hover:text-[#9A7818]"
                      >
                        <span>{formatDisplayHost(project.liveUrl)}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#9A7818]" />
                      </a>
                    ) : project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A2342] transition-colors hover:text-[#9A7818]"
                      >
                        <GitBranch className="h-3.5 w-3.5 text-slate-500" />
                        <span>View on GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#9A7818]" />
                      </a>
                    ) : (
                      <Link
                        href={`/contact?service=${encodeURIComponent(project.title)}`}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4A586B] transition-colors hover:text-[#0A2342]"
                      >
                        <span>Request walkthrough</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}

                    <div className="flex items-center gap-3">
                      {project.liveUrl && project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#4A586B] transition-colors hover:text-[#0A2342]"
                        >
                          <GitBranch className="h-3 w-3" />
                          <span>Repo</span>
                        </a>
                      )}
                      {project.secondaryUrl && (
                        <a
                          href={project.secondaryUrl.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#4A586B] transition-colors hover:text-[#0A2342]"
                        >
                          <span>{project.secondaryUrl.label}</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setActiveDiagram(project)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#4A586B] transition-colors hover:text-[#0A2342] cursor-pointer"
                      >
                        <Workflow className="h-3 w-3 text-[#9A7818]" />
                        <span>Diagram</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Show All / Collapse Toggle on "All" */}
        {selectedCategory === "All" && matchingProjects.length > 3 && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => {
                if (showAll)
                  document.getElementById("projects")?.scrollIntoView();
                setShowAll(!showAll);
              }}
              className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-[#0A2342] transition-colors hover:border-slate-300 hover:bg-slate-50 cursor-pointer"
            >
              <span>
                {showAll
                  ? "Show fewer projects"
                  : `Show all ${matchingProjects.length} projects`}
              </span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  showAll ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
        )}
      </div>

      {/* Interactive System Architecture Diagram Modal */}
      <AnimatePresence>
        {activeDiagram && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setActiveDiagram(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#071930]/60 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="architecture-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl rounded-xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9A7818]">
                    System Architecture Blueprint
                  </span>
                  <h3
                    id="architecture-modal-title"
                    className="mt-1 text-xl font-bold text-[#0A2342]"
                  >
                    {activeDiagram.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-[#4A586B]">
                    {activeDiagram.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveDiagram(null)}
                  aria-label="Close architecture diagram"
                  className="rounded-md border border-slate-200 p-2 text-slate-500 transition-colors hover:bg-slate-50 hover:text-[#0A2342] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                {activeDiagram.architecture.summary}
              </p>

              {(activeDiagram.previewImage ||
                activeDiagram.reelImages?.[0]) && (
                <div className="mt-4 overflow-hidden rounded-lg border border-slate-200 bg-slate-950">
                  <div className="relative h-36 w-full sm:h-44">
                    <Image
                      src={
                        activeDiagram.previewImage ??
                        activeDiagram.reelImages![0]
                      }
                      alt={`${activeDiagram.title} visual preview`}
                      fill
                      unoptimized
                      className="object-cover object-top"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#071930]/90 via-[#071930]/50 to-transparent px-3.5 py-2">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#D3AF3E]">
                        {activeDiagram.liveUrl
                          ? "Production UI Snapshot"
                          : "System Preview"}
                      </span>
                      <span className="font-mono text-[10px] text-slate-200">
                        {activeDiagram.stack.slice(0, 3).join(" · ")}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Visual Architecture Diagram with Animated Data-Flow Connectors */}
              <div
                className="mt-6 rounded-xl border border-slate-200/90 bg-[#071930] p-5 text-white shadow-inner"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(211, 175, 62, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(211, 175, 62, 0.05) 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
              >
                <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-2.5">
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#D3AF3E]">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                    End-to-End Request &amp; Data Pipeline
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">
                    {activeDiagram.architecture.nodes.length} Active Tiers
                  </span>
                </div>

                <div className="flex flex-col items-stretch gap-2.5 md:flex-row md:items-center">
                  {activeDiagram.architecture.nodes.map((node, idx) => {
                    const tier = TIER_META[node.tier];
                    const Icon = tier.Icon;
                    return (
                      <div
                        key={node.label}
                        className="flex flex-1 flex-col items-center gap-2.5 md:flex-row"
                      >
                        <div className="relative w-full flex-1 rounded-lg border border-white/15 bg-[#0A2342]/95 p-4 shadow-sm transition-colors hover:border-[#D3AF3E]/60">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[10px] font-semibold text-[#D3AF3E]">
                              0{idx + 1} · {tier.label}
                            </span>
                            <div
                              className={`flex h-7 w-7 items-center justify-center rounded-md border ${tier.iconBgClass}`}
                            >
                              <Icon className="h-3.5 w-3.5" />
                            </div>
                          </div>
                          <p className="mt-2.5 text-sm font-semibold text-white">
                            {node.label}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-slate-300">
                            {node.detail}
                          </p>
                        </div>

                        {idx < activeDiagram.architecture.nodes.length - 1 && (
                          <div className="flex shrink-0 items-center justify-center">
                            <svg
                              className="hidden h-5 w-7 text-[#D3AF3E] md:block"
                              viewBox="0 0 28 20"
                              fill="none"
                              aria-hidden="true"
                            >
                              <path
                                d="M2 10H24M24 10L18 4M24 10L18 16"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                            <ArrowDown className="h-4 w-4 text-[#D3AF3E] md:hidden" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Stack & Direct Links */}
              <div className="mt-6 flex flex-col justify-between gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
                <div className="flex flex-wrap gap-1.5">
                  {activeDiagram.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200/70 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {activeDiagram.liveUrl && (
                    <a
                      href={activeDiagram.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#0A2342] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#113057]"
                    >
                      <span>Visit Live Site</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#D3AF3E]" />
                    </a>
                  )}
                  {activeDiagram.secondaryUrl && (
                    <a
                      href={activeDiagram.secondaryUrl.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0A2342] transition-colors hover:bg-slate-50"
                    >
                      <span>{activeDiagram.secondaryUrl.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {activeDiagram.githubUrl && (
                    <a
                      href={activeDiagram.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0A2342] transition-colors hover:bg-slate-50"
                    >
                      <GitBranch className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
