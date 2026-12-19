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
    function draw() {
      frame = 0;
      el.style.transform = `translate3d(${x}px,${y}px,0)`;
      el.style.opacity = "1";
    }
    function move(e: PointerEvent) {
      if (!enabled.matches || e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function clear() {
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
