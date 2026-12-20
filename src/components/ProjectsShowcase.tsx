"use client";
import { Particles } from "./Particles";
import { ProjectPreview } from "./ProjectPreview";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ArchitectureView } from "./ArchitectureView";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  GitBranch,
  Workflow,
  X,
  ChevronDown,
  Heart,
  Search,
} from "lucide-react";
import {
  ENGINEERING_PROJECTS,
  PROJECT_CATEGORIES,
  type EngineeringProject,
  type ProjectCategory,
} from "@/lib/site-data";
import { RevealBlock } from "@/components/MotionPrimitives";
import { ProjectReels } from "@/components/ProjectCardVisual";

function formatDisplayHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function ClearSaved({ clear }: { clear: () => void }) {
  const timer = useRef<number | undefined>(undefined);
  const [confirm, setConfirm] = useState(false);
  const [holding, hold] = useState(false);
  useEffect(() => () => clearTimeout(timer.current), []);
  function release() {
    clearTimeout(timer.current);
    hold(false);
  }
  return (
    <button
      className="clear-saved"
      data-holding={holding}
      onPointerDown={(e) => {
        if (e.button !== 0 || confirm) return;
        hold(true);
        timer.current = window.setTimeout(clear, 900);
      }}
      onPointerLeave={release}
      onPointerCancel={release}
      onPointerUp={release}
      onBlur={() => {
        release();
        setConfirm(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setConfirm(false);
      }}
      onClick={() => {
        if (confirm) clear();
        else setConfirm(true);
      }}
    >
      {confirm ? "Confirm clear" : "Hold to clear"}
    </button>
  );
}
export function ProjectsShowcase() {
  const reduced = useReducedMotion();
  const [query, search] = useState("");
  const [saved, save] = useState<string[]>([]);
  const [onlySaved, filterSaved] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const ids = JSON.parse(localStorage.getItem("tagveda-saved") || "[]");
        if (Array.isArray(ids))
          save(
            ENGINEERING_PROJECTS.map((x) => x.id).filter((id) =>
              ids.includes(id),
            ),
          );
      } catch {}
    }, 0);
    return () => clearTimeout(timer);
  }, []);
  function update(ids: string[]) {
    save(ids);
    if (!ids.length) filterSaved(false);
    try {
      localStorage.setItem("tagveda-saved", JSON.stringify(ids));
    } catch {}
  }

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

  const filtering = Boolean(query.trim() || onlySaved);
  const visibleProjects = filtering
    ? matchingProjects.filter(
        (p) =>
          (!onlySaved || saved.includes(p.id)) &&
          [p.title, p.subtitle, p.summary, ...p.stack]
            .join(" ")
            .toLowerCase()
            .includes(query.trim().toLowerCase()),
      )
    : selectedCategory === "All" && !showAll
      ? matchingProjects.filter((p) => p.liveUrl)
      : matchingProjects;

  return (
    <section
      id="projects"
      data-guide="Pick a category to narrow the projects. Open a diagram to see how a system works."
      className="relative isolate bg-[#F8FAFC] py-18 sm:py-22 border-b border-slate-200/80"
    >
      <Particles light />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock className="space-y-6">
          <div className="max-w-2xl space-y-2.5">
            <p className="eyebrow">Portfolio</p>
            <h2 className="display text-2xl font-bold tracking-tight text-[#0A2342] sm:text-3xl lg:text-4xl">
              Our websites in action
            </h2>
            <p className="text-sm leading-relaxed text-[#4A586B] sm:text-base">
              Choose a recording to explore the site, or open the live version.
            </p>
          </div>
        </RevealBlock>
        <ProjectReels diagram={setActiveDiagram} />
        <div
          className="space-y-6"
          data-guide="Browse all twelve linked websites here. Choose a category or open a diagram to explore the technology behind each project."
        >
          <h2 className="display">Project directory</h2>
          <div className="directory-controls">
            <label className="project-search">
              <Search size={19} />
              <input
                type="search"
                aria-label="Search projects"
                placeholder="Search projects"
                value={query}
                onChange={(e) => search(e.target.value)}
              />
            </label>
            <button
              className="only-saved"
              role="switch"
              aria-checked={onlySaved}
              onClick={() => filterSaved(!onlySaved)}
            >
              <i />
              Saved ({saved.length})
            </button>
            {saved.length > 0 && <ClearSaved clear={() => update([])} />}
          </div>
          {filtering && (
            <p role="status">
              {visibleProjects.length
                ? visibleProjects.length + " matching projects"
                : "No matches. Clear your search or save a project using its heart."}{" "}
              <button
                className="underline"
                onClick={() => {
                  search("");
                  filterSaved(false);
                  setSelectedCategory("All");
                }}
              >
                Reset filters
              </button>
            </p>
          )}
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
                  className={`relative isolate inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? "border-transparent text-white"
                      : "border-slate-200 bg-white text-[#4A586B] hover:border-slate-300 hover:text-[#0A2342]"
                  }`}
                >
                  {active && (
                    <motion.i
                      aria-hidden="true"
                      layoutId={reduced ? undefined : "project-pill"}
                      className="absolute -inset-px rounded-full bg-[#0A2342] -z-10"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 34,
                      }}
                    />
                  )}
                  <span>{category}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-xs ${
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
        </div>
        <motion.div className="mt-6 divide-y divide-slate-300">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{
                  duration: reduced ? 0 : 0.22,
                  delay: reduced ? 0 : Math.min(idx, 8) * 0.025,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="grid gap-5 py-8 items-center md:grid-cols-[42%_minmax(0,1fr)] lg:grid-cols-[46%_minmax(0,1fr)] lg:gap-x-12 lg:py-12"
              >
                <div className="min-w-0 md:row-span-2">
                  <ProjectPreview
                    project={project}
                    onDiagram={() => setActiveDiagram(project)}
                  />
                </div>
                <div>
                  <button
                    className="liquid-heart"
                    aria-label={"Save " + project.title}
                    aria-pressed={saved.includes(project.id)}
                    onClick={() =>
                      update(
                        saved.includes(project.id)
                          ? saved.filter((id) => id !== project.id)
                          : [...saved, project.id],
                      )
                    }
                  >
                    <Heart size={22} />
                  </button>
                  <span className="text-base font-semibold text-[#805f12]">
                    {project.category}
                  </span>

                  <h3 className="mt-1 text-3xl lg:text-4xl font-semibold tracking-tight text-[#0A2342]">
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
                  <p className="mt-0.5 text-base lg:text-lg font-medium text-[#4A586B]">
                    {project.subtitle}
                  </p>

                  <p className="mt-3 text-[17px] lg:text-lg leading-relaxed text-slate-600">
                    {project.summary}
                  </p>
                </div>

                <div className="md:col-start-2 min-w-0">
                  {/* Minimal Tech Chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200/70 bg-slate-50/80 px-2.5 py-0.5 text-sm font-medium text-slate-600"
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
                        className="inline-flex items-center gap-1.5 text-base font-semibold text-[#0A2342] transition-colors hover:text-[#9A7818]"
                      >
                        <span>{formatDisplayHost(project.liveUrl)}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#9A7818]" />
                      </a>
                    ) : project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-base font-semibold text-[#0A2342] transition-colors hover:text-[#9A7818]"
                      >
                        <GitBranch className="h-3.5 w-3.5 text-slate-500" />
                        <span>View on GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#9A7818]" />
                      </a>
                    ) : (
                      <Link
                        href={`/contact?service=${encodeURIComponent(project.title)}`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4A586B] transition-colors hover:text-[#0A2342]"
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
                          className="inline-flex items-center gap-1 text-sm font-medium text-[#4A586B] transition-colors hover:text-[#0A2342]"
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
                          className="inline-flex items-center gap-1 text-sm font-medium text-[#4A586B] transition-colors hover:text-[#0A2342]"
                        >
                          <span>{project.secondaryUrl.label}</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setActiveDiagram(project)}
                        className="inline-flex items-center gap-1 text-sm font-medium text-[#4A586B] transition-colors hover:text-[#0A2342] cursor-pointer"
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
        {!filtering &&
          selectedCategory === "All" &&
          matchingProjects.some((p) => !p.liveUrl) && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => {
                  if (showAll)
                    document.getElementById("projects")?.scrollIntoView();
                  setShowAll(!showAll);
                }}
                className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-5 py-2.5 text-base font-semibold text-[#0A2342] transition-colors hover:border-slate-300 hover:bg-slate-50 cursor-pointer"
              >
                <span>
                  {showAll
                    ? "Show linked websites only"
                    : `Show all ${matchingProjects.length} projects, including research & tools`}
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
              className="w-full max-w-3xl max-h-[90dvh] overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8"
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

              <ArchitectureView project={activeDiagram} />
              {activeDiagram.previewImage && (
                <div className="mt-3 flex flex-wrap gap-4">
                  {(
                    activeDiagram.reelImages ?? [activeDiagram.previewImage]
                  ).map((src, index) => (
                    <a
                      key={src}
                      href={src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-blue-900 underline underline-offset-4"
                    >
                      {index ? "Admin screenshot" : "View project preview"}
                      <ArrowUpRight size={15} />
                    </a>
                  ))}
                </div>
              )}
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
