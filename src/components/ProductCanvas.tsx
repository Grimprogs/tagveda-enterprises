"use client";
import { useEffect, useRef } from "react";
import { CodeXml } from "lucide-react";
import s from "./ProductStory.module.css";

export function ProductCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const stage = canvas.closest("section")!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let lastDraw = 0;
    let stopped = false,
      frame = 0;
    let x = 0,
      y = 0;
    function follow(e: PointerEvent) {
      if (motion.matches || e.pointerType !== "mouse") return;
      x = e.clientX / innerWidth - 0.5;
      y = e.clientY / innerHeight - 0.5;
      queue();
    }
    let model:
      | ReturnType<typeof import("./productModel").createModel>
      | undefined;
    function update() {
      frame = 0;
      if (performance.now() - lastDraw < 32) {
        queue();
        return;
      }
      lastDraw = performance.now();
      if (!model) return;
      const bounds = stage.getBoundingClientRect();
      if (bounds.bottom < 0 || bounds.top > innerHeight) return;
      const distance = Math.max(1, bounds.height - innerHeight + 73);
      const progress = Math.min(1, Math.max(0, (73 - bounds.top) / distance));
      if (motion.matches) model.draw(0);
      else model.draw(progress * 3, x, y);
      canvas.dataset.ready = "true";
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function lost() {
      delete canvas.dataset.ready;
    }
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", queue);
    const observer = new ResizeObserver(queue);
    stage.addEventListener("pointermove", follow);
    observer.observe(stage);
    observer.observe(canvas);
    motion.addEventListener("change", queue);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    if (canvas.getContext("webgl2", { alpha: true, antialias: true })) {
      import("./productModel")
        .then(({ createModel }) => {
          if (stopped) return;
          model = createModel(canvas);
          queue();
        })
        .catch(lost);
    }
    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      stage.removeEventListener("pointermove", follow);
      observer.disconnect();
      motion.removeEventListener("change", queue);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", queue);
      model?.dispose();
    };
  }, []);
  return (
    <div aria-hidden="true" className={s.stage}>
      <div className={s.art}>
        <div className={s.ring} />
        <div className={s.ring} />
        <canvas ref={ref} />
        <div className={s.fallback}>
          <CodeXml size="50%" />
        </div>
      </div>
    </div>
  );
}
