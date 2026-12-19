import Image from "next/image";
import type { EngineeringProject } from "@/lib/site-data";
import { Blueprint } from "./ArchitectureView";
import s from "./ArchitectureView.module.css";

export function ProjectCardVisual({
  project,
  onOpenDiagram,
}: {
  project: EngineeringProject;
  onOpenDiagram: () => void;
}) {
  const src = [
    "zeexai",
    "ztasks",
    "zeexattend",
    "sort-literary-cms",
    "rang-e-alfaz",
  ].includes(project.id)
    ? null
    : project.previewImage?.replace(".webp", ".jpg");
  return (
    <button
      type="button"
      aria-label={`Explore ${project.title} architecture`}
      className={s.preview}
      onClick={onOpenDiagram}
    >
      {src ? (
        <div>
          <Image
            src={src}
            fill
            sizes="(max-width:640px) 92vw, 400px"
            alt=""
            unoptimized
          />
        </div>
      ) : (
        <Blueprint project={project} />
      )}
    </button>
  );
}
