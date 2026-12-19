"use client";
import { useState, useId } from "react";
import type { EngineeringProject, ArchitectureTier } from "@/lib/site-data";
import s from "./ArchitectureView.module.css";

const kinds = {
  client: "Interface",
  edge: "Device",
  data: "Storage",
  ai: "AI model",
  api: "Service",
};

function Device({ tier, fill }: { tier: ArchitectureTier; fill: string }) {
  if (tier === "data")
    return (
      <>
        {[0, -19, -38].map((y) => (
          <g key={y} transform={`translate(0 ${y})`}>
            <path d="M-36 -26v17a36 14 0 0 0 72 0v-17" fill={fill} />
            <ellipse cy="-26" rx="36" ry="14" fill="#bde4ff" />
            <ellipse cy="-26" rx="23" ry="8" fill="#579be1" />
            <circle cx="19" cy="-13" r="2" fill="#ffe281" />
          </g>
        ))}
      </>
    );
  if (tier === "client")
    return (
      <g transform="skewY(18)">
        <path d="M-22 0h44M0 0v-20" stroke="#95bffe" strokeWidth="7" />
        <rect
          x="-45"
          y="-79"
          width="94"
          height="64"
          rx="6"
          fill={fill}
          stroke="#addfff"
          strokeWidth="3"
        />
        <rect x="-40" y="-73" width="82" height="51" rx="3" fill="#071d40" />
        <path
          d="M-31 -36l16 -13 12 4 13 -16 17 6"
          stroke="#ffda72"
          strokeWidth="4"
          fill="none"
        />
        <path d="M-31 -62h13 M12 -32h20" stroke="#7eeaff" strokeWidth="4" />
      </g>
    );
  const chip = tier === "ai";
  return (
    <>
      {(tier === "api" ? [0, -21, -42] : [0]).map((y) => (
        <g key={y} transform={`translate(0 ${y - 10})`}>
          <path d="M-46 -12v14L0 25 46 2v-14" fill={fill} stroke="#76caff" />
          <path
            d="M-46 -12L0 -35 46 -12 0 11Z"
            fill="#8dc6ff"
            stroke="#e5f8ff"
          />
          <path d="M-35 0l21 10" stroke="#102952" strokeWidth="4" />
          <circle cx="29" cy="3" r="2.6" fill="#ffe088" />
        </g>
      ))}
      {tier !== "api" && (
        <g>
          <path
            d="M-29 -34v-31L0 -79 29 -65v31L0 -19Z"
            fill={chip ? "#c4822b" : fill}
            stroke="#fff1b5"
          />
          <path
            d="M-29 -65L0 -79 29 -65 0 -50Z"
            fill={chip ? "#ffe6a4" : "#c0e5ff"}
          />
          <path d="M0 -50v31L29 -34v-31" opacity=".25" />
          {chip ? (
            <text
              x="-24"
              y="-39"
              transform="skewY(25)"
              fill="white"
              fontWeight="bold"
              fontSize="18"
            >
              AI
            </text>
          ) : (
            <ellipse
              cx="-15"
              cy="-49"
              rx="9"
              ry="11"
              stroke="#aaeaff"
              strokeWidth="3"
              fill="#11294e"
            />
          )}
        </g>
      )}
    </>
  );
}

export function Blueprint({
  project,
  active,
  select,
}: {
  project: EngineeringProject;
  active?: number;
  select?: (i: number) => void;
}) {
  const id = useId(),
    nodes = project.architecture.nodes;
  const points = nodes.map((_, i) => [
    85 + (i * 450) / (nodes.length - 1),
    i % 2 ? 202 : 124,
  ]);
  const fill = `url(#${id})`;
  return (
    <svg className={s.map} viewBox="0 0 620 278" aria-hidden="true">
      <defs>
        <linearGradient id={id}>
          <stop stopColor="#4385c7" />
          <stop offset=".48" stopColor="#2553a3" />
          <stop offset=".5" stopColor="#0a2554" />
          <stop offset="1" stopColor="#2364aa" />
        </linearGradient>
      </defs>
      <polyline
        points={points.join(" ")}
        stroke="#3883b7"
        strokeWidth="6"
        fill="none"
      />
      <polyline
        className={s.flow}
        points={points.join(" ")}
        stroke="#94faff"
        strokeWidth="3"
        strokeDasharray="14 22"
        fill="none"
      />
      {nodes.map(({ tier }, i) => (
        <g
          key={i}
          transform={`translate(${points[i]})`}
          onClick={() => select?.(i)}
          className={select ? s.node : undefined}
        >
          <ellipse cy="23" rx="69" ry="32" fill="#030e22" opacity=".65" />
          <g className={s.lift} data-active={active === i}>
            <path d="M-66 0v12L0 45 66 12V0" fill={fill} stroke="#487fba" />
            <path
              d="M-66 0L0 -33 66 0 0 33Z"
              fill="#163563"
              stroke={active === i ? "#ffd45d" : "#69c9ff"}
              strokeWidth="3"
            />
            <Device tier={tier} fill={fill} />
            <circle
              cy="42"
              r="18"
              fill={active === i ? "#ffda81" : "#d6edff"}
            />
            <text
              y="49"
              textAnchor="middle"
              fontSize="21"
              fontWeight="700"
              fill="#0a2147"
            >
              {i + 1}
            </text>
          </g>
        </g>
      ))}
    </svg>
  );
}

export function ArchitectureView({ project }: { project: EngineeringProject }) {
  const [active, set] = useState(0),
    nodes = project.architecture.nodes;
  return (
    <div className={s.panel}>
      <div className={s.caption}>{project.title} · Architecture</div>
      <Blueprint project={project} active={active} select={set} />
      <div className={s.steps}>
        {nodes.map((n, i) => (
          <button
            type="button"
            key={i}
            aria-pressed={active === i}
            onClick={() => set(i)}
          >
            {i + 1} {kinds[n.tier]}
          </button>
        ))}
      </div>
      <div role="status" className={s.info}>
        <strong>{nodes[active].label}</strong>
        {nodes[active].detail}
      </div>
    </div>
  );
}
