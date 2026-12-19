"use client";
import Image from "next/image";
import { useEffect, useState, useRef } from "react";
import { ArrowUpRight, Maximize2, X, Play, ImageIcon } from "lucide-react";
import { ENGINEERING_PROJECTS, type EngineeringProject } from "@/lib/site-data";
import s from "./Reels.module.css";

const reels = [
  [
    "zeexai",
    "ZeexAI",
    "Industrial vision",
    "Safety teams can review a camera alert, check whether protective equipment is missing and search for similar events across the site.",
  ],
  [
    "hac-builder-backend",
    "Builder ID",
    "Event registration",
    "Attendees upload a photograph and receive a framed ID. The platform corrects orientation and crops around faces while other uploads continue.",
  ],
  [
    "sort-literary-cms",
    "SORT",
    "Student publishing",
    "Editors can tag campus events, choose the focal point of a photo and publish an entire issue through a custom dashboard.",
  ],
  [
    "rang-e-alfaz",
    "Rang-E-Alfaz",
    "Poetry & storytelling",
    "Scroll through the Darpan experience. Each scene zooms into place, bringing poetry, ambient audio and event registration into a single page.",
  ],
].map(([id, label, field, description]) => ({
  project: ENGINEERING_PROJECTS.find((p) => p.id === id)!,
  label,
  field,
  description,
}));

export function ProjectReels({
  diagram,
}: {
  diagram: (project: EngineeringProject) => void;
}) {
  const [index, setIndex] = useState(0);
  const [playing, play] = useState(false);
  const [visible, setVisible] = useState(false);
  const modal = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const { project, label, field, description } = reels[index];
  const movie = project.previewImage!;
  const still = movie.replace(".webp", ".jpg");
  useEffect(() => {
    const el = frame.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "80px" },
    );
    observer.observe(el);
    const change = () => play(!reduced.matches);
    change();
    reduced.addEventListener("change", change);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", change);
    };
  }, []);
  return (
    <div className={s.showcase} data-guide={description}>
      <div className={s.tabs}>
        {reels.map((item, i) => (
          <button
            key={item.label}
            aria-pressed={index === i}
            onClick={() => setIndex(i)}
          >
            <span>0{i + 1}</span>
            {item.label}
          </button>
        ))}
      </div>
      <div className={s.stage}>
        <div
          ref={frame}
          className={s.frame}
          onPointerMove={(e) => {
            if (e.pointerType !== "mouse") return;
            const r = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty(
              "--yaw",
              ((e.clientX - r.left) / r.width - 0.5) * 10 + "deg",
            );
            e.currentTarget.style.setProperty(
              "--pitch",
              (0.5 - (e.clientY - r.top) / r.height) * 8 + "deg",
            );
          }}
          onPointerLeave={(e) => {
            e.currentTarget.style.removeProperty("--yaw");
            e.currentTarget.style.removeProperty("--pitch");
          }}
        >
          <div className={s.screen} key={project.id}>
            <div className={s.bar}>
              <i />
              {new URL(project.liveUrl!).hostname}
            </div>
            <button
              className={s.media}
              onClick={() => modal.current?.showModal()}
              aria-label={"Enlarge " + label + " preview"}
            >
              <Image
                src={playing && visible ? movie : still}
                unoptimized
                width={800}
                height={450}
                alt={label + " website preview"}
              />
              <Maximize2 size={38} />
            </button>
          </div>
        </div>
        <div className={s.copy} aria-live="polite">
          <div data-presenter-slot="" className={s.slot} aria-hidden="true" />
          <small>{field}</small>
          <h3>{label}</h3>
          <p>{description}</p>
          <div className={s.actions}>
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              Visit website <ArrowUpRight size={17} />
            </a>
            <button onClick={() => play(!playing)}>
              {playing ? (
                <>
                  <ImageIcon size={16} />
                  Still image
                </>
              ) : (
                <>
                  <Play size={16} />
                  Play reel
                </>
              )}
            </button>
            <button onClick={() => diagram(project)}>View architecture</button>
          </div>
        </div>
      </div>
      <dialog
        className={s.zoom}
        ref={modal}
        aria-label={label + " website preview"}
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
      >
        <div>
          <strong>{label}</strong>
          <button onClick={() => play(!playing)}>
            {playing ? "Still image" : "Play reel"}
          </button>
          <button
            aria-label="Close preview"
            onClick={() => modal.current?.close()}
          >
            <X />
          </button>
        </div>
        <Image
          src={playing && visible ? movie : still}
          alt={label + " full website preview"}
          width={800}
          height={450}
          unoptimized
        />
      </dialog>
    </div>
  );
}

export function ProjectCardVisual({
  project,
}: {
  project: EngineeringProject;
}) {
  const src = project.previewImage?.replace(".webp", ".jpg");
  if (!src) return null;
  return (
    <a
      className={s.thumb}
      href={project.liveUrl || src}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={"Open " + project.title}
    >
      <Image
        src={src}
        width={640}
        height={360}
        alt={project.title + " preview"}
        unoptimized
      />
    </a>
  );
}
