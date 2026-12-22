"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Mouse, X, Maximize2 } from "lucide-react";
import s from "./Laptop.module.css";

const pages = [
  ["ZTasks", "ztasks", 1280, 720],
  ["Admin sign-in", "ztasks-admin", 1280, 720],
  ["DevInterview.AI", "dev-interview-bot", 1280, 720],
  ["UPRISE", "uprise-bot", 1360, 810],
  ["Jan Connect", "jan-connect-tall", 1280, 2160],
  ["Yogeshwar Dairy", "yogeshwar-dairy", 1360, 920],
  ["Builder ID", "hac-builder-backend", 1280, 720],
  ["SORT", "sort-literary-cms", 1280, 720],
  ["Rang-E-Alfaz", "rang-e-alfaz", 1280, 720],
] as const;

export function Laptop({
  trigger,
  chapter,
  pause,
}: {
  trigger: React.RefObject<HTMLButtonElement | null>;
  chapter: number;
  pause: () => void;
}) {
  const modal = useRef<HTMLDialogElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const [current, select] = useState(0);
  const [open, show] = useState(false);
  function move(index: number, instant = false) {
    const el = screen.current!;
    const page = el.children[index] as HTMLElement;
    el.scrollTo({
      top: page.offsetTop,
      behavior: instant ? "instant" : "auto",
    });
    select(index);
  }
  function launch() {
    pause();
    show(true);
    modal.current!.showModal();
    requestAnimationFrame(() => {
      if (!screen.current) return;
      move([0, 2, 3, 4][chapter], true);
      screen.current.focus({ preventScroll: true });
    });
  }
  return (
    <>
      <button ref={trigger} className={s.launch} onClick={launch}>
        <Mouse size={17} />
        Scroll projects
      </button>
      <dialog
        ref={modal}
        aria-label="Project laptop"
        className={s.viewer}
        onClose={() => show(false)}
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
      >
        <header>
          <span>
            {current + 1} / {pages.length}
          </span>
          <strong>{pages[current][0]}</strong>
          <a
            href={"/projects/" + pages[current][1] + ".jpg"}
            aria-label="Full size screenshot"
            target="_blank"
            rel="noreferrer"
          >
            <Maximize2 size={18} />
          </a>
          <button
            aria-label="Back to tour"
            onClick={() => modal.current?.close()}
          >
            <X />
          </button>
        </header>
        <div className={s.lid}>
          {open && (
            <div
              className={s.screen}
              role="region"
              aria-label="Scroll project screenshots"
              tabIndex={0}
              ref={screen}
              onScroll={(e) => {
                const el = e.currentTarget;
                const point = el.scrollTop + el.clientHeight / 2;
                const index = Array.from(el.children).findIndex(
                  (item) =>
                    (item as HTMLElement).offsetTop + item.clientHeight > point,
                );
                if (index >= 0) select(index);
              }}
            >
              {pages.map(([title, id, width, height]) => (
                <Image
                  key={id}
                  src={"/projects/" + id + ".jpg"}
                  width={width}
                  height={height}
                  alt={title + " screenshot"}
                  unoptimized
                />
              ))}
            </div>
          )}
        </div>
        <div className={s.base} />
        <footer>
          <button
            aria-label="Previous screenshot"
            disabled={!current}
            onClick={() => move(current - 1)}
          >
            <ChevronLeft />
          </button>
          <p>
            Scroll or swipe inside the laptop
            <br />
            <small>Captured project screens</small>
          </p>
          <button
            aria-label="Next screenshot"
            disabled={current === pages.length - 1}
            onClick={() => move(current + 1)}
          >
            <ChevronRight />
          </button>
        </footer>
      </dialog>
    </>
  );
}
