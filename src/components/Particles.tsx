"use client";
import { useEffect, useRef } from "react";

// The canvas stays at most one viewport tall, including on the long product story.
export function Particles({ light = false }: { light?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const host = canvas.closest("section")!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0,
      height = 0,
      frame = 0,
      last = 0,
      time = 0,
      visible = false;
    const pointer = { x: -1000, y: -1000 };
    const points = Array.from({ length: 126 }, (_, i) => ({
      u: Math.random(),
      v: Math.random(),
      radius: 0.85 + Math.random() * 1.5,
      speed: 0.25 + Math.random() * 0.42,
      phase: i * 2.4,
      dx: 0,
      dy: 0,
    }));
    function move(e: PointerEvent) {
      if (e.pointerType !== "mouse" || motion.matches) return;
      const box = canvas.getBoundingClientRect();
      pointer.x = e.clientX - box.left;
      pointer.y = e.clientY - box.top;
    }
    function leave() {
      pointer.x = pointer.y = -1000;
    }
    function draw(dt: number) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      const count = Math.min(
        width < 650 ? 40 : points.length,
        Math.max(24, Math.round((width * height) / 10800)),
      );
      const ease = 1 - Math.exp(-dt * 6);
      for (let i = 0; i < count; i++) {
        const p = points[i],
          t = p.phase + time * p.speed;
        const x = p.u * width + Math.sin(t) * 16,
          y = p.v * height + Math.cos(t * 0.85) * 20;
        const dx = x - pointer.x,
          dy = y - pointer.y;
        const distance = Math.hypot(dx, dy);
        const force =
          distance < 150
            ? (Math.pow(1 - distance / 150, 2) * 52) / Math.max(1, distance)
            : 0;
        p.dx += (dx * force - p.dx) * ease;
        p.dy += (dy * force - p.dy) * ease;
        ctx.fillStyle =
          i % 3 === 0
            ? light
              ? "#b88519"
              : "#ffda7b"
            : light
              ? "#3672a7"
              : "#a5d6ff";
        ctx.globalAlpha = (light ? 0.37 : 0.62) + Math.sin(t * 2) * 0.13;
        ctx.beginPath();
        ctx.arc(x + p.dx, y + p.dy, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    function tick(now: number) {
      frame = requestAnimationFrame(tick);
      const delta = now - last;
      if (delta < (width < 650 ? 32 : 16)) return;
      last = now;
      const dt = Math.min(0.06, delta / 1000);
      time += dt;
      draw(dt);
    }
    function sync() {
      cancelAnimationFrame(frame);
      leave();
      if (!visible || document.hidden) return;
      draw(0);
      if (!motion.matches) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }
    const resize = new ResizeObserver(() => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width;
      canvas.height = height;
      sync();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(canvas);
    resize.observe(canvas);
    host.addEventListener("pointermove", move, { passive: true });
    host.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, [light]);
  return (
    <div aria-hidden="true" className="particle-field">
      <canvas ref={ref} />
    </div>
  );
}
