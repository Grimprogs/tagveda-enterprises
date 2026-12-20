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
    const points = Array.from({ length: 320 }, (_, i) => ({
      u: Math.random(),
      v: Math.random(),
      radius: 0.7 + Math.random() * 1.55,
      speed: 0.25 + Math.random() * 0.42,
      phase: i * 2.4,
      dx: 0,
      dy: 0,
    }));
    function move(e: PointerEvent) {
      if (!visible || motion.matches) return;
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
        width < 650 ? 90 : points.length,
        Math.max(44, Math.round((width * height) / 4100)),
      );
      const reach = width < 650 ? 125 : 210;
      const ease = 1 - Math.exp(-dt * 10);
      if (pointer.x !== -1000) {
        const halo = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          reach,
        );
        halo.addColorStop(0, light ? "#267cd317" : "#68caff24");
        halo.addColorStop(1, "#509eff00");
        ctx.globalAlpha = 1;
        ctx.fillStyle = halo;
        ctx.fillRect(
          pointer.x - reach,
          pointer.y - reach,
          reach * 2,
          reach * 2,
        );
      }
      for (let i = 0; i < count; i++) {
        const p = points[i],
          t = p.phase + time * p.speed;
        const x = p.u * width + Math.sin(t) * 16,
          y = p.v * height + Math.cos(t * 0.85) * 20;
        const dx = x - pointer.x,
          dy = y - pointer.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const influence = Math.max(0, 1 - distance / reach);
        const force =
          (influence * influence * reach * 0.43) / Math.max(1, distance);
        // Push nearby particles outwards with a slight swirl, then ease home.
        p.dx += ((dx - dy * 0.32) * force - p.dx) * ease;
        p.dy += ((dy + dx * 0.32) * force - p.dy) * ease;
        if (influence > 0.08) {
          ctx.globalAlpha = influence * 0.44;
          ctx.strokeStyle = light ? "#387bac" : "#89d7ff";
          ctx.beginPath();
          ctx.moveTo(pointer.x, pointer.y);
          ctx.lineTo(x + p.dx, y + p.dy);
          ctx.stroke();
        }
        ctx.fillStyle =
          i % 3 === 0
            ? light
              ? "#b88519"
              : "#ffda7b"
            : light
              ? "#3672a7"
              : "#a5d6ff";
        ctx.globalAlpha = Math.min(
          1,
          (light ? 0.3 : 0.55) + Math.sin(t * 2) * 0.12 + influence * 0.55,
        );
        ctx.beginPath();
        ctx.arc(
          x + p.dx,
          y + p.dy,
          p.radius * (1 + influence * 0.85),
          0,
          Math.PI * 2,
        );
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
      if (motion.matches) for (const p of points) p.dx = p.dy = 0;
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
    function release(e: PointerEvent) {
      if (e.pointerType !== "mouse") leave();
    }
    host.addEventListener("pointerdown", move, { passive: true });
    host.addEventListener("pointerup", release);
    host.addEventListener("pointercancel", leave);
    host.addEventListener("pointermove", move, { passive: true });
    host.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      host.removeEventListener("pointerdown", move);
      host.removeEventListener("pointerup", release);
      host.removeEventListener("pointercancel", leave);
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
