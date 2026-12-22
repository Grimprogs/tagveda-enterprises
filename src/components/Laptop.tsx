"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { ENGINEERING_PROJECTS } from "@/lib/site-data";
import s from "./Laptop.module.css";

export const sites = [
  ["ztasks", "ZTasks"],
  ["dev-interview-bot", "DevInterview.AI"],
  ["uprise-bot", "UPRISE"],
  ["jan-connect", "Jan Connect"],
  ["yogeshwar-dairy", "Yogeshwar Dairy"],
  ["hac-builder-backend", "Builder ID"],
  ["sort-literary-cms", "SORT"],
  ["rang-e-alfaz", "Rang-E-Alfaz"],
  ["stock-analyzer", "Stock analyzer"],
  ["notification-generator", "Notifications"],
  ["ztasks", "ZTasks test login"],
].map(([id, name]) => {
  const item = ENGINEERING_PROJECTS.find((p) => p.id === id)!;
  if (name === "ZTasks test login")
    return {
      ...item,
      id: "ztasks-demo",
      name,
      liveUrl: "/ztasks-demo.html",
      embed: "/ztasks-demo.html",
      summary:
        "Try the dashboard with fictional data. Submit a task as a team member, then switch to manager to approve it.",
    };
  return {
    ...item,
    name,
    embed: id === "rang-e-alfaz" ? undefined : item.liveUrl,
  };
});

export function Laptop({ site }: { site: (typeof sites)[number] }) {
  const [ready, load] = useState(false);
  useEffect(() => {
    if (site.id !== "dev-interview-bot") return;
    // The editor scrolls its transcript into view at startup. Keep that scroll
    // inside the laptop, relinquishing control immediately on user input.
    const controller = new AbortController();
    const options = { signal: controller.signal, passive: true };
    const y = window.scrollY;
    const release = () => controller.abort();
    for (const event of [
      "pointerdown",
      "touchmove",
      "keydown",
      "wheel",
      "resize",
    ])
      window.addEventListener(event, release, options);
    window.addEventListener(
      "scroll",
      () => {
        if (Math.abs(window.scrollY - y) > 1)
          window.scrollTo({ top: y, behavior: "instant" });
      },
      options,
    );
    const timeout = setTimeout(release, ready ? 1700 : 12000);
    return () => {
      clearTimeout(timeout);
      release();
    };
  }, [site.id, ready]);
  return (
    <div className={s.content}>
      {(!ready || !site.embed) && (
        <Image
          src={site.previewImage!.replace(".webp", ".jpg")}
          alt={site.name + " preview"}
          fill
          unoptimized
        />
      )}
      {site.embed && (
        <iframe
          data-editor={site.id === "dev-interview-bot"}
          title={site.name + " live website"}
          src={site.embed}
          sandbox={
            site.id === "ztasks-demo"
              ? "allow-scripts"
              : "allow-scripts allow-same-origin allow-forms allow-popups"
          }
          referrerPolicy="no-referrer"
          onLoad={() => load(true)}
          style={{ opacity: ready ? 1 : 0 }}
        />
      )}
    </div>
  );
}
