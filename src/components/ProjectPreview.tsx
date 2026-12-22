"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { X, Maximize2, ArrowUpRight } from "lucide-react";
import type { EngineeringProject } from "@/lib/site-data";
import { Blueprint } from "./ArchitectureView";
import s from "./ProjectPreview.module.css";

export function ProjectPreview({
  project,
  onDiagram,
}: {
  project: EngineeringProject;
  onDiagram: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(false);
  const src = project.previewImage?.replace(".webp", ".jpg");
  if (!src)
    return (
      <button
        type="button"
        className={s.diagram}
        onClick={onDiagram}
        aria-label={"Explore " + project.title + " architecture"}
      >
        <Blueprint project={project} />
        <span>
          Explore system architecture <ArrowUpRight size={18} />
        </span>
      </button>
    );
  const visual = (full = false) => (
    <Image
      src={
        full
          ? src
          : src.replace("/projects/", "/thumbs/").replace(".jpg", ".webp")
      }
      alt={project.title + " preview"}
      width={1280}
      height={720}
      sizes="(max-width:760px) 92vw, (max-width:1350px) 45vw, 600px"
      onLoad={(e) => (e.currentTarget.dataset.loaded = "true")}
      unoptimized
    />
  );
  return (
    <>
      <button
        type="button"
        className={s.tile}
        data-tilt=""
        aria-label={"View " + project.title + " preview"}
        onClick={() => {
          setOpened(true);
          dialog.current?.showModal();
        }}
      >
        {visual()}
        <Maximize2 className={s.expand} size={28} />
      </button>
      <dialog
        className={s.dialog}
        ref={dialog}
        onClose={() => setOpened(false)}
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
        {opened && visual(true)}
        <footer>
          <span>
            {project.liveUrl
              ? "Website screenshot"
              : "Frontend demo screenshot"}
          </span>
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
