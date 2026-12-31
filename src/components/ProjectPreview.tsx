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
  if (!src && project.liveUrl)
    return (
      <>
        <button
          type="button"
          className={s.tile + " " + s.liveTile}
          aria-label={"Open live website preview for " + project.title}
          onClick={() => {
            setOpened(true);
            dialog.current?.showModal();
          }}
        >
          <div className={s.browserBar}>
            <span /><span /><span />
            <small>{new URL(project.liveUrl).hostname}</small>
          </div>
          <iframe
            className={s.liveFrame}
            src={project.liveUrl}
            title={project.title + " live website preview"}
            loading="lazy"
            tabIndex={-1}
            sandbox="allow-scripts allow-same-origin"
          />
          <Maximize2 className={s.expand} size={28} />
        </button>
        <dialog
          className={s.dialog + " " + s.liveDialog}
          ref={dialog}
          onClose={() => setOpened(false)}
          aria-label={project.title + " live website"}
          onClick={(e) => {
            if (e.target === dialog.current) dialog.current.close();
          }}
        >
          <header>
            <strong>{project.title} · Live preview</strong>
            <button aria-label="Close project preview" onClick={() => dialog.current?.close()}>
              <X />
            </button>
          </header>
          {opened && (
            <iframe
              className={s.fullLiveFrame}
              src={project.liveUrl}
              title={project.title + " live website"}
              loading="lazy"
              allow="clipboard-read; clipboard-write"
              sandbox="allow-forms allow-scripts allow-same-origin allow-popups"
            />
          )}
          <footer>
            <span>Live website preview · interact where embedding is permitted</span>
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              Open full website <ArrowUpRight size={16} />
            </a>
          </footer>
        </dialog>
      </>
    );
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
