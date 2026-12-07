"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown, MapPin, Shield } from "lucide-react";
import { COMPANY } from "@/lib/site-data";

type Particle = {
  // Normalized sculpted coordinates relative to cloud center (-1..1 scale)
  nx: number;
  ny: number;
  // Ambient full-viewport fallback factor (true = spread across full hero)
  ambient: boolean;
  // Current animated offsets from base position
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  depth: number;
  phase: number;
  color: string;
};

const HERO_METRICS = [
  { value: "25+", label: "SYSTEMS BUILT" },
  { value: "12", label: "LIVE DEPLOYMENTS" },
  { value: "4", label: "CORE DOMAINS" },
] as const;

function createParticles(count: number): Particle[] {
  const goldPalette = ["#D3AF3E", "#E6C665", "#B69128", "#F4DF94"];
  const corePalette = ["#F1ECE1", "#E7D59C", "#D3AF3E"];
  const particles: Particle[] = [];

  for (let i = 0; i < count; i++) {
    const rChoice = Math.random();
    let nx = 0;
    let ny = 0;
    let ambient = false;
    let color = goldPalette[i % goldPalette.length];
    let radius = 0.85 + Math.random() * 1.15;
    let alpha = 0.42 + Math.random() * 0.45;

    if (rChoice < 0.58) {
      // Multi-lobed organic contour field inspired by sculpted particle waves
      const theta = Math.random() * Math.PI * 2;
      const lobe =
        1 +
        0.15 * Math.cos(4 * theta + 0.35) +
        0.08 * Math.sin(6 * theta - 0.5) +
        0.05 * Math.cos(2 * theta);

      // Bias dots along flowing harmonic contour bands for visible wave ridges
      const band = Math.floor(Math.random() * 4);
      const bandBase = 0.52 + band * 0.14;
      const radialJitter = (Math.random() - 0.5) * 0.17;
      const r = (bandBase + radialJitter) * lobe;

      nx = Math.cos(theta) * r;
      ny = Math.sin(theta) * r * 0.92;
      if (band === 3) {
        alpha = 0.55 + Math.random() * 0.4;
        radius = 0.95 + Math.random() * 1.25;
      }
    } else if (rChoice < 0.84) {
      // Inner pale-gold & ivory contour core
      const theta = Math.random() * Math.PI * 2;
      const wave = 0.42 + 0.05 * Math.sin(3 * theta);
      const r = Math.max(0.08, wave + (Math.random() - 0.5) * 0.24);
      nx = Math.cos(theta) * r;
      ny = Math.sin(theta) * r * 0.92;
      color = corePalette[i % corePalette.length];
      radius = 0.75 + Math.random() * 0.95;
      alpha = 0.28 + Math.random() * 0.35;
    } else {
      // Ambient field particles spread edge-to-edge so mouse motion reacts everywhere
      ambient = true;
      nx = Math.random();
      ny = Math.random();
      radius = 0.7 + Math.random() * 1.1;
      alpha = 0.2 + Math.random() * 0.38;
    }

    particles.push({
      nx,
      ny,
      ambient,
      ox: 0,
      oy: 0,
      vx: 0,
      vy: 0,
      radius,
      alpha,
      depth: 0.35 + Math.random() * 0.65,
      phase: Math.random() * Math.PI * 2,
      color,
    });
  }

  return particles;
}

export function InteractiveParticleHero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = section.clientWidth;
    let height = section.clientHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const particleCount = width < 640 ? 900 : 1450;
    const particles = createParticles(particleCount);

    const pointer = {
      x: width * 0.5,
      y: height * 0.5,
      prevX: width * 0.5,
      prevY: height * 0.5,
      vx: 0,
      vy: 0,
      active: false,
      parallaxX: 0,
      parallaxY: 0,
    };

    const updateSize = () => {
      width = section.clientWidth;
      height = section.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    updateSize();

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(section);

    const onPointerMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      const nextX = e.clientX - rect.left;
      const nextY = e.clientY - rect.top;
      pointer.vx = Math.max(-28, Math.min(28, nextX - pointer.x));
      pointer.vy = Math.max(-28, Math.min(28, nextY - pointer.y));
      pointer.prevX = pointer.x;
      pointer.prevY = pointer.y;
      pointer.x = nextX;
      pointer.y = nextY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.vx = 0;
      pointer.vy = 0;
    };

    section.addEventListener("pointermove", onPointerMove, { passive: true });
    section.addEventListener("pointerleave", onPointerLeave);

    let rafId = 0;
    const startTime = performance.now();

    const renderFrame = (now: number) => {
      const t = (now - startTime) * 0.001;
      ctx.clearRect(0, 0, width, height);

      // Gentle damping on pointer wake velocity
      pointer.vx *= 0.9;
      pointer.vy *= 0.9;

      const targetParallaxX = pointer.active
        ? ((pointer.x - width * 0.5) / Math.max(width, 1)) * 24
        : 0;
      const targetParallaxY = pointer.active
        ? ((pointer.y - height * 0.5) / Math.max(height, 1)) * 18
        : 0;

      pointer.parallaxX += (targetParallaxX - pointer.parallaxX) * 0.06;
      pointer.parallaxY += (targetParallaxY - pointer.parallaxY) * 0.06;

      // Center sculpted field slightly around core content while filling viewport cleanly
      const centerX = width * 0.5;
      const centerY = height * 0.52;
      const cloudRadius = Math.min(width * 0.44, height * 0.54, 410);
      const interactionRadius = width < 640 ? 130 : 185;
      const interactionRadiusSq = interactionRadius * interactionRadius;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Organic idle wave displacement
        const waveX = reducedMotion
          ? 0
          : Math.sin(t * 0.85 + p.phase + p.ny * 2.5) * (p.ambient ? 5 : 7.5);
        const waveY = reducedMotion
          ? 0
          : Math.cos(t * 0.72 + p.phase + p.nx * 2.5) * (p.ambient ? 5 : 7.5);

        const baseX = p.ambient
          ? p.nx * width
          : centerX + p.nx * cloudRadius + pointer.parallaxX * p.depth;
        const baseY = p.ambient
          ? p.ny * height
          : centerY + p.ny * cloudRadius + pointer.parallaxY * p.depth;

        const targetX = baseX + waveX;
        const targetY = baseY + waveY;

        if (!reducedMotion) {
          const curX = targetX + p.ox;
          const curY = targetY + p.oy;

          if (pointer.active) {
            const dx = curX - pointer.x;
            const dy = curY - pointer.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < interactionRadiusSq && distSq > 0.01) {
              const dist = Math.sqrt(distSq);
              const strength = 1 - dist / interactionRadius;
              const invDist = 1 / dist;
              const nxDir = dx * invDist;
              const nyDir = dy * invDist;

              // Repel outward + subtle tangential swirl + cursor wake momentum
              const push = strength * strength * 2.4 * p.depth;
              p.vx += nxDir * push - nyDir * strength * 0.55 + pointer.vx * strength * 0.08;
              p.vy += nyDir * push + nxDir * strength * 0.55 + pointer.vy * strength * 0.08;
            }
          }

          // Smooth elastic spring return + fluid friction
          p.vx += -p.ox * 0.042;
          p.vy += -p.oy * 0.042;
          p.vx *= 0.87;
          p.vy *= 0.87;
          p.ox += p.vx;
          p.oy += p.vy;
        }

        const drawX = targetX + p.ox;
        const drawY = targetY + p.oy;

        // Dim very slight inner band directly behind central copy to maintain crisp contrast
        const distFromTextCore = Math.hypot(
          (drawX - centerX) / Math.max(width * 0.24, 1),
          (drawY - height * 0.44) / Math.max(height * 0.2, 1)
        );
        const textMask = distFromTextCore < 1 ? 0.42 + 0.58 * distFromTextCore : 1;

        const displaceBoost = Math.min(0.32, Math.hypot(p.ox, p.oy) * 0.012);
        const twinkle = reducedMotion
          ? 1
          : 0.82 + 0.18 * Math.sin(t * 1.4 + p.phase);

        ctx.globalAlpha = Math.min(0.95, (p.alpha + displaceBoost) * textMask * twinkle);
        ctx.fillStyle = displaceBoost > 0.12 ? "#F5E29C" : p.color;
        ctx.beginPath();
        ctx.arc(drawX, drawY, p.radius + displaceBoost * 1.1, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;

      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      section.removeEventListener("pointermove", onPointerMove);
      section.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#081220] text-white border-b border-white/10"
    >
      {/* Subtle Architectural Square Grid (without blurred golden glow spot) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 90% 80% at 50% 45%, rgba(12, 28, 52, 0.35) 0%, rgba(6, 13, 24, 0.92) 78%, #050B15 100%), linear-gradient(to right, rgba(211, 175, 62, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(211, 175, 62, 0.045) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 44px 44px, 44px 44px",
        }}
      />

      {/* Interactive Golden & Ivory Particle Field (reacts smoothly to cursor movement) */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Centered Hero Foreground Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 pt-14 pb-10 text-center sm:px-6 sm:pt-18 sm:pb-12 lg:px-8 lg:pt-22 lg:pb-14">
        {/* Prominent TAGVEDA Brand Emblem Pill */}
        <div className="mx-auto inline-flex items-center gap-3 rounded-full border border-[#D3AF3E]/30 bg-[#0B182C]/85 py-1.5 pr-5 pl-2 shadow-sm backdrop-blur-sm">
          <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-white p-1 ring-1 ring-[#D3AF3E]/40">
            <Image
              src="/logo.png"
              alt="TAGVEDA ENTERPRISES logo"
              width={36}
              height={36}
              unoptimized
              priority
              className="h-full w-full object-contain"
            />
          </div>
          <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#D3AF3E] uppercase">
            &bull; {COMPANY.name} &bull;
          </span>
        </div>

        {/* Clean Headline with Editorial Gold Contrast */}
        <h1 className="font-display mx-auto mt-7 max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.75rem] lg:leading-[1.08]">
          Simple, Reliable{" "}
          <em className="font-semibold italic text-[#D3AF3E]">
            Websites, Apps &amp; AI
          </em>{" "}
          Built for Your Business.
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
          TAGVEDA ENTERPRISES helps businesses turn ideas into working
          software—from clean company websites and mobile apps to custom
          dashboards, automation, and practical AI tools.
        </p>

        {/* Primary & Secondary Action Buttons */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <a
            href="#projects"
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#D3AF3E] px-7 py-3 text-sm font-semibold text-[#081220] shadow-sm transition-all hover:bg-[#C29D2E] sm:w-auto"
          >
            <span>View Our Work</span>
            <ArrowRight className="h-4 w-4" />
          </a>
          <Link
            href="/contact"
            className="inline-flex w-full items-center justify-center rounded-md border border-[#D3AF3E]/45 bg-[#0A172B]/80 px-7 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:border-[#D3AF3E] hover:text-[#D3AF3E] sm:w-auto"
          >
            Get in Touch
          </Link>
        </div>

        {/* Clean 3-Column Verified Metrics Trio */}
        <div className="mx-auto mt-11 grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-7">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="text-center">
              <p className="font-display text-2xl font-bold text-[#D3AF3E] sm:text-3xl">
                {metric.value}
              </p>
              <p className="mt-1 font-mono text-[9px] font-medium tracking-[0.14em] text-slate-400 uppercase sm:text-[10px]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>

        {/* Location & Leadership + Subtle Scroll Cue */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3 w-3 text-[#D3AF3E]" />
            {COMPANY.location.full}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Shield className="h-3 w-3 text-[#D3AF3E]" />
            CEO: {COMPANY.ceo} &bull; CTO: {COMPANY.cto}
          </span>
        </div>

        <div className="mt-7 flex justify-center">
          <a
            href="#solutions"
            aria-label="Scroll to solutions"
            className="inline-flex flex-col items-center gap-1 font-mono text-[9px] tracking-[0.22em] text-slate-400 transition-colors hover:text-[#D3AF3E]"
          >
            <span>SCROLL</span>
            <ChevronDown className="h-3.5 w-3.5 animate-bounce text-[#D3AF3E]/80" />
          </a>
        </div>
      </div>
    </section>
  );
}
