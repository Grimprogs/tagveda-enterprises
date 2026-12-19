"use client";
import { useEffect, useRef } from "react";

export function IntroArt({ variant }: { variant: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!,
      section = canvas.closest("section")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let lastDraw = 0;
    let stopped = false,
      frame = 0,
      x = 0,
      y = 0;
    let model:
      | ReturnType<typeof import("./productModel").createModel>
      | undefined;
    function draw() {
      frame = 0;
      if (performance.now() - lastDraw < 32) {
        queue();
        return;
      }
      lastDraw = performance.now();
      if (!model || stopped) return;
      const rect = section.getBoundingClientRect();
      if (rect.bottom <= 0) return;
      const progress = Math.max(0, -rect.top / rect.height);
      if (reduced.matches) model.draw(0);
      else model.draw(progress, x, y);
      canvas.dataset.ready = "true";
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function move(e: PointerEvent) {
      if (reduced.matches) return;
      x = e.clientX / innerWidth - 0.5;
      y = e.clientY / innerHeight - 0.4;
      queue();
    }
    if (!canvas.getContext("webgl2", { alpha: true, antialias: true })) return;
    import("./productModel")
      .then(({ createModel }) => {
        if (!stopped) {
          model = createModel(canvas, variant);
          queue();
        }
      })
      .catch(() => delete canvas.dataset.ready);
    section.addEventListener("pointermove", move);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    reduced.addEventListener("change", queue);
    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      model?.dispose();
      section.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      reduced.removeEventListener("change", queue);
    };
  }, [variant]);
  return <canvas ref={ref} />;
}
