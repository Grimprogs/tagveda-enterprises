"use client";
import { useRef, useEffect } from "react";
export function PointerLight() {
  const glow = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = glow.current!;
    const enabled = matchMedia(
      "(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
    );
    let x = 0,
      y = 0,
      frame = 0;
    let current: HTMLElement | null = null,
      target: HTMLElement | null = null,
      lastX = 0,
      previous = 0,
      velocity = 0;
    function reset() {
      current?.style.removeProperty("translate");
      current?.style.removeProperty("rotate");
      current = null;
    }
    function draw() {
      frame = 0;
      el.style.transform = `translate3d(${x}px,${y}px,0)`;
      el.style.opacity = "1";
      if (target !== current) {
        reset();
        current = target;
      }
      if (current) {
        const b = current.getBoundingClientRect();
        if (current.hasAttribute("data-tilt")) {
          current.style.rotate =
            "y " +
            Math.max(
              -7,
              Math.min(7, (x - b.left - b.width / 2) * 0.012 + velocity * 2.2),
            ) +
            "deg";
        } else
          current.style.translate =
            (x - b.left - b.width / 2) * 0.07 +
            "px " +
            (y - b.top - b.height / 2) * 0.13 +
            "px";
      }
    }
    function move(e: PointerEvent) {
      if (!enabled.matches || e.pointerType !== "mouse") return;
      target =
        e.target instanceof Element
          ? e.target.closest<HTMLElement>(
              ".pill,main a:has(svg),main button[type=submit],[data-tilt]",
            )
          : null;
      velocity = (e.clientX - lastX) / Math.max(8, e.timeStamp - previous);
      previous = e.timeStamp;
      lastX = e.clientX;
      x = e.clientX;
      y = e.clientY;
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function clear() {
      reset();
      target = null;
      cancelAnimationFrame(frame);
      frame = 0;
      el.style.opacity = "0";
    }
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", clear);
    enabled.addEventListener("change", clear);
    return () => {
      clear();
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", clear);
      enabled.removeEventListener("change", clear);
    };
  }, []);
  return <div ref={glow} className="pointer-light" aria-hidden="true" />;
}
