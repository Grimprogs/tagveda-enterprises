"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  SkipForward,
  SkipBack,
  ArrowUpRight,
  Mic,
  ScanEye,
  Users,
  LayoutDashboard,
  Maximize,
  Minimize,
} from "lucide-react";
import { Laptop, sites } from "./Laptop";

import { Particles } from "./Particles";
import { Avatar } from "./SiteGuide";

import script from "./tour.json";
import { rememberVoice, voiceEnabled, useVoice } from "./voice";
import s from "./Tour.module.css";

import times from "./tourTimes.json";
const ids = ["ztasks", "dev-interview-bot", "uprise-bot"];
const screens = ids.map((id) => "/projects/" + id + ".jpg");
const names = [
  "Dashboard",
  "AI interviews",
  "Community bot",
  "Computer vision",
];
const icons = [LayoutDashboard, Mic, Users, ScanEye];
const labels = [
  ["Assign", "Review", "Permissions", "Reports"],
  ["Mic input", "Gemini Live", "Audio queue", "3D avatar"],
  ["Discord", "Check XP", "Prisma", "Leaderboard"],
  ["Camera", "Resize", "Detector", "Tracker"],
];
const size = 5;
const total = Math.ceil(times[script.length]);
function stamp(t: number) {
  return Math.floor(t / 60) + ":" + String(Math.floor(t % 60)).padStart(2, "0");
}
function stepAt(t: number) {
  return Math.min(
    script.length - 1,
    times.findLastIndex((v) => v <= t),
  );
}
export function HorizontalSolutionsShowcase() {
  const reduced = useReducedMotion();
  const root = useRef<HTMLElement>(null),
    canvas = useRef<HTMLCanvasElement>(null),
    audio = useRef<HTMLAudioElement>(null),
    letter = useRef("");
  const [visible, show] = useState(false),
    [started, init] = useState(false),
    [playing, play] = useState(false),
    [blocked, block] = useState(false),
    [time, seek] = useState(0),
    [full, expand] = useState(false),
    [error, fail] = useState(false);
  const silent = !useVoice();
  const display = useRef<HTMLDivElement>(null);
  const [picked, pick] = useState<number | null>(null);
  const exploring = useRef(false);
  const holding = useRef(false);
  const userPaused = useRef(false);
  const ready = useCallback(() => {}, []);
  const i = stepAt(time),
    chapter = Math.floor(i / size),
    step = i % size,
    photos = step === 0,
    project = chapter !== 3 ? sites[picked ?? chapter] : undefined;
  function pause() {
    holding.current = false;
    userPaused.current = true;
    audio.current?.pause();
  }
  useEffect(() => {
    const section = root.current!,
      media = audio.current!,
      motion = matchMedia("(prefers-reduced-motion: reduce)");
    let inside = false;
    function check() {
      const rect = section.getBoundingClientRect();
      const next =
        !document.hidden &&
        rect.top < innerHeight * 0.48 &&
        rect.bottom > innerHeight * 0.55;
      if (next === inside) return;
      inside = next;
      show(inside);
      if (inside) {
        init(true);
        window.speechSynthesis?.cancel();
        media.muted = !voiceEnabled();

        if (!userPaused.current && !motion.matches && !media.ended)
          media.play().catch((err) => {
            if (!inside || err.name !== "NotAllowedError" || userPaused.current)
              return;
            block(true);
          });
      } else media.pause();
    }
    function unlock(event: Event) {
      if (
        !inside ||
        media.ended ||
        userPaused.current ||
        motion.matches ||
        !media.paused ||
        !voiceEnabled()
      )
        return;
      if (
        event.target instanceof Element &&
        event.target.closest("button,select,a")
      )
        return;
      media.play().catch(() => block(true));
    }
    window.addEventListener("click", unlock);
    const resize = () => {
      expand(document.fullscreenElement === section);
      check();
    };
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    document.addEventListener("visibilitychange", check);
    document.addEventListener("fullscreenchange", resize);
    check();
    return () => {
      media.pause();
      window.removeEventListener("click", unlock);
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
      document.removeEventListener("visibilitychange", check);
      document.removeEventListener("fullscreenchange", resize);
    };
  }, []);
  useEffect(() => {
    if (!started) return;
    const el = canvas.current!,
      media = audio.current!,
      reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let model: ReturnType<typeof import("./tourModel").studio> | undefined,
      frame = 0,
      settleUntil = 0,
      last = -100,
      disposed = false,
      previous = -1;
    function paint(now: number) {
      frame = 0;
      if (!model || disposed) return;
      const current = stepAt(media.currentTime);
      const interactive =
        current % size === 0 && current < 15 && exploring.current;
      if (
        interactive &&
        !media.paused &&
        times[current + 1] - media.currentTime < 0.15
      ) {
        holding.current = true;
        media.pause();
      }
      if (now - last >= (innerWidth < 700 ? 30 : 15) || media.paused) {
        const t = media.currentTime,
          j = stepAt(t),
          progress = (t - times[j]) / (times[j + 1] - times[j]);
        const words = script[j][1];
        letter.current =
          words[Math.floor(progress * words.length * 1.06)] || ".";
        if (!reduced.matches || j !== previous)
          model.draw(
            j,
            reduced.matches || interactive || holding.current
              ? 0.5
              : Math.min(1, progress),
            reduced.matches,
          );
        previous = j;
        last = now;
        el.dataset.loaded = "true";
      }
      if ((!media.paused && !media.ended) || now < settleUntil) queue();
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function refresh() {
      last = -100;
      previous = -1;
      queue();
    }

    reduced.addEventListener("change", refresh);
    const scene = el.parentElement!;
    function point(e: PointerEvent) {
      if (reduced.matches || display.current?.contains(e.target as Node))
        return;
      const r = scene.getBoundingClientRect();
      settleUntil = performance.now() + 380;
      model?.aim(
        (e.clientX - r.left) / r.width - 0.5,
        (e.clientY - r.top) / r.height - 0.5,
      );
      queue();
    }
    function center() {
      settleUntil = performance.now() + 380;
      model?.aim(0, 0);
      queue();
    }
    let resizeFrame = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => {
        model?.measure();
        refresh();
      });
    });
    observer.observe(el);
    scene.addEventListener("pointermove", point, { passive: true });
    scene.addEventListener("pointerleave", center);
    scene.addEventListener("pointercancel", center);
    const events = ["play", "pause", "seeked", "ended"];
    events.forEach((event) => media.addEventListener(event, queue));
    import("./tourModel")
      .then(({ studio }) => {
        if (!disposed) {
          model = studio(el, screens, refresh, display.current!);
          queue();
        }
      })
      .catch(() => {
        el.hidden = true;
      });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(resizeFrame);
      disposed = true;
      scene.removeEventListener("pointermove", point);
      scene.removeEventListener("pointerleave", center);
      scene.removeEventListener("pointercancel", center);

      reduced.removeEventListener("change", refresh);
      events.forEach((event) => media.removeEventListener(event, queue));
      cancelAnimationFrame(frame);
      model?.dispose();
    };
  }, [started]);
  function start() {
    exploring.current = false;
    holding.current = false;
    pick(null);
    const m = audio.current!;
    userPaused.current = false;
    if (m.ended) m.currentTime = 0;
    m.play().catch((e) => {
      if (e.name !== "AbortError") fail(true);
    });
  }
  function jump(t: number) {
    exploring.current = false;
    holding.current = false;
    pick(null);
    const m = audio.current!;
    m.currentTime = t;
    seek(t);
    if (
      !userPaused.current &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      start();
  }
  function sound() {
    const m = audio.current!;
    if (blocked) {
      start();
      return;
    }
    rememberVoice(silent);
    m.muted = !silent;

    if (silent) {
      if (m.paused || m.currentTime > times[i] + 0.8) m.currentTime = times[i];
      start();
    }
  }
  return (
    <section
      id="solutions"
      ref={root}
      className={s.tour}
      data-visible={visible}
      aria-label="How we build"
      data-guide="See the product, then follow the data through each system."
    >
      <Particles />
      <audio
        ref={audio}
        muted={silent}
        preload="none"
        src="/tour/guide.mp3?v=5"
        onPlay={() => {
          play(true);
          block(false);
        }}
        onPause={() => play(false)}
        onTimeUpdate={(e) => seek(e.currentTarget.currentTime)}
        onError={() => fail(true)}
        onEnded={() => {
          play(false);
          userPaused.current = true;
        }}
      />
      <div className={s.inner}>
        <div className={s.header}>
          <h2>
            How we <em>build</em>
          </h2>
          <button
            className={s.mode}
            onClick={() =>
              picked !== null
                ? pick(null)
                : jump(times[chapter * size + (photos ? 1 : 0)])
            }
          >
            {picked !== null
              ? "Back to tour"
              : photos
                ? "See architecture"
                : project
                  ? project.embed
                    ? "Try live site"
                    : "View preview"
                  : "Show demo"}{" "}
            <ArrowUpRight size={16} />
          </button>
        </div>
        <div className={s.tabs}>
          {names.map((label, n) => {
            const Icon = icons[n];
            return (
              <button
                key={label}
                aria-pressed={chapter === n}
                onClick={() => jump(times[n * size])}
              >
                {chapter === n && (
                  <motion.i
                    layoutId={reduced ? undefined : "solution-pill"}
                    transition={{ type: "spring", stiffness: 520, damping: 34 }}
                  />
                )}
                <Icon size={19} />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
        <div className={s.stage}>
          <div className={s.copy}>
            <small>
              0{chapter + 1}　/　
              {project?.name ?? "Illustrative demo"} ·{" "}
              {photos
                ? project
                  ? project.embed
                    ? "Live site"
                    : "Preview"
                  : "Simulation"
                : step + "/4"}
            </small>
            <div key={picked ?? "step-" + i} className={s.caption}>
              <h3>{picked !== null ? project?.name : script[i][0]}</h3>
              <p>{picked !== null ? project?.summary : script[i][1]}</p>
              {photos && project && (
                <div className={s.switcher}>
                  <select
                    aria-label="Website on laptop"
                    value={picked ?? chapter}
                    onChange={(e) => {
                      pause();
                      const n = Number(e.target.value);
                      if (n < 3) jump(times[n * size]);
                      else pick(n);
                    }}
                  >
                    {sites.map((item, n) => (
                      <option key={item.id} value={n}>
                        {item.name}
                        {item.embed ? "" : " · Preview"}
                      </option>
                    ))}
                  </select>
                  <span>
                    {project.embed
                      ? "Scroll and click inside the laptop"
                      : "Static preview"}
                  </span>
                </div>
              )}
            </div>
            <div className={s.links}>
              {chapter === 0 && picked === null && (
                <a
                  className={s.try}
                  href="/ztasks-demo.html"
                  target="_blank"
                  rel="noreferrer"
                  onClick={pause}
                >
                  <LayoutDashboard size={17} />
                  Test login <ArrowUpRight size={16} />
                </a>
              )}
              {project && (
                <a
                  href={project.liveUrl || project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {project.liveUrl ? "Open project" : "View on GitHub"}
                  <ArrowUpRight size={17} />
                </a>
              )}
              <a href="/contact">Discuss a project</a>
            </div>
          </div>
          <div className={s.scene}>
            <canvas ref={canvas} aria-hidden="true" />
            <div
              className={s.display}
              ref={display}
              onPointerEnter={() => {
                exploring.current = true;
              }}
              onPointerLeave={(e) => {
                if (e.pointerType !== "mouse") return;
                exploring.current = false;
                if (holding.current && visible && !userPaused.current) start();
              }}
              onFocus={() => {
                exploring.current = true;
              }}
            >
              {photos && project && visible && (
                <Laptop key={project.id} site={project} />
              )}
            </div>
            {!photos && (
              <div className={s.nodes} aria-label="Architecture steps">
                {labels[chapter].map((name, n) => (
                  <button
                    key={name}
                    aria-pressed={step === n + 1}
                    onClick={() => jump(times[chapter * size + n + 1])}
                  >
                    <span>
                      {n + 1}　{name}
                    </span>
                  </button>
                ))}
              </div>
            )}
            {visible && (
              <div className={s.host}>
                <Avatar talking={playing} letter={letter} ready={ready} />
              </div>
            )}
          </div>
        </div>
        <div className={s.deck}>
          <div className={s.tracks}>
            {script.map(([name], j) => (
              <button
                key={name}
                aria-label={"Go to " + name}
                aria-current={j === i ? "step" : undefined}
                title={name}
                onClick={() => jump(times[j])}
              >
                <span
                  style={{
                    transform:
                      "scaleX(" +
                      Math.min(
                        1,
                        Math.max(
                          0,
                          (time - times[j]) / (times[j + 1] - times[j]),
                        ),
                      ) +
                      ")",
                  }}
                />
              </button>
            ))}
          </div>
          <div className={s.actions}>
            <button
              className={s.play}
              aria-label={playing ? "Pause tour" : "Play tour"}
              onClick={() => {
                if (playing) {
                  userPaused.current = true;
                  audio.current?.pause();
                } else start();
              }}
            >
              {playing ? <Pause /> : <Play />}
            </button>
            <button
              aria-label="Previous step"
              onClick={() => jump(times[Math.max(0, i - 1)])}
            >
              <SkipBack />
            </button>
            <button
              aria-label="Next step"
              disabled={i === script.length - 1}
              onClick={() => jump(times[i + 1])}
            >
              <SkipForward />
            </button>
            <button
              aria-label="Replay tour"
              onClick={() => {
                audio.current!.currentTime = 0;
                start();
              }}
            >
              <RotateCcw />
            </button>
            <span>
              {stamp(time)} / {stamp(total)}
            </span>
            <button className={s.voice} aria-pressed={!silent} onClick={sound}>
              {silent ? <VolumeX /> : <Volume2 />}
              {silent || blocked ? "Play with voice" : "Mute"}
            </button>
            <button
              className={s.full}
              aria-label={full ? "Exit fullscreen" : "Fullscreen"}
              onClick={() => {
                if (full) document.exitFullscreen();
                else root.current?.requestFullscreen?.();
              }}
            >
              {full ? <Minimize /> : <Maximize />}
            </button>
          </div>
          {error && (
            <p>Audio unavailable. Use the step buttons to read each caption.</p>
          )}
        </div>
      </div>
    </section>
  );
}
