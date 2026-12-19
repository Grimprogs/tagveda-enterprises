"use client";
import { useRef, useState, useEffect, useCallback } from "react";
import { usePathname } from "next/navigation";
import { Bot, Volume2, Square, Minus, X } from "lucide-react";
import s from "./SiteGuide.module.css";

function Avatar({ talking }: { talking: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const active = useRef(talking);
  const repaint = useRef(() => {});
  useEffect(() => {
    active.current = talking;
    repaint.current();
  }, [talking]);
  useEffect(() => {
    const el = canvas.current!;
    if (!el.getContext("webgl2", { alpha: true, antialias: true })) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let stopped = false,
      frame = 0,
      last = 0;
    let model: ReturnType<typeof import("./guideModel").makeGuide> | undefined;
    function tick(t: number) {
      frame = 0;
      if (!model || stopped) return;
      if (t - last >= 40 || !active.current || motion.matches) {
        model.draw(
          motion.matches ? 0 : t / 1000,
          active.current && !motion.matches,
        );
        last = t;
        el.dataset.ready = "true";
      }
      if (active.current && !motion.matches) queue();
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(tick);
    }
    repaint.current = queue;
    motion.addEventListener("change", queue);
    import("./guideModel")
      .then(({ makeGuide }) => {
        if (stopped) return;
        model = makeGuide(el);
        queue();
      })
      .catch(() => {
        delete el.dataset.ready;
      });
    return () => {
      stopped = true;
      motion.removeEventListener("change", queue);
      cancelAnimationFrame(frame);
      model?.dispose();
    };
  }, []);
  return (
    <>
      <canvas ref={canvas} aria-hidden="true" />
      <Bot size={34} />
    </>
  );
}

function GuideText({ text, done }: { text: string; done: () => void }) {
  const [length, setLength] = useState(0);
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let i = 0;
    const timer = setInterval(() => {
      i = reduced ? text.length : Math.min(i + 2, text.length);
      setLength(i);
      if (i === text.length) {
        clearInterval(timer);
        done();
      }
    }, 38);
    return () => clearInterval(timer);
  }, [text, done]);
  return (
    <p>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.slice(0, length)}
        <span className={s.rest}>{text.slice(length)}</span>
      </span>
    </p>
  );
}

export function SiteGuide() {
  const path = usePathname();
  const [docked, setDocked] = useState(false);
  const [message, setMessage] = useState("");
  const [mode, setMode] = useState<"auto" | "mini" | "open" | "hidden">("auto");
  const [typing, setTyping] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [voice, setVoice] = useState(false);
  const speech = useRef<SpeechSynthesisUtterance | null>(null);
  const [expired, setExpired] = useState("");
  const expanded = mode === "open" || (mode === "auto" && expired !== message);
  useEffect(() => {
    if (!message || mode !== "auto" || speaking || typing) return;
    const timer = setTimeout(() => setExpired(message), 5000);
    return () => clearTimeout(timer);
  }, [message, mode, speaking, typing]);
  const finish = useCallback(() => setTyping(false), []);
  function stop() {
    if (speech.current) {
      speech.current = null;
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  }
  useEffect(() => {
    if (mode === "hidden") return;
    const main = document.querySelector("main")!;
    let pending = 0,
      frame = 0;
    function update() {
      frame = 0;
      const story = main.querySelector("[data-product-story]");
      setDocked(
        !!story &&
          story.getBoundingClientRect().bottom >=
            73 + Math.min(innerHeight * 0.36, innerWidth * 0.82) - 2,
      );
      const line = innerHeight * (innerWidth < 851 ? 0.62 : 0.5);
      const blocks = Array.from(
        document.querySelectorAll<HTMLElement>("[data-guide]"),
      );
      const current =
        blocks
          .filter((block) => block.getBoundingClientRect().top <= line)
          .pop() || blocks[0];
      const next =
        current?.dataset.guide ||
        "We build websites, mobile apps and AI tools for businesses.";
      if (message === next) {
        clearTimeout(pending);
        return;
      }
      clearTimeout(pending);
      pending = window.setTimeout(
        () => {
          stop();
          setVoice(
            "speechSynthesis" in window && "SpeechSynthesisUtterance" in window,
          );
          setExpired("");
          setTyping(true);
          setMessage(next);
        },
        message ? 200 : 1550,
      );
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const observer = new MutationObserver(queue);
    observer.observe(main, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["data-guide"],
    });
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    queue();
    return () => {
      clearTimeout(pending);
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [path, message, mode]);
  useEffect(
    () => () => {
      if (speech.current) window.speechSynthesis.cancel();
    },
    [],
  );
  function listen() {
    if (speaking) {
      stop();
      return;
    }
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.lang = "en-IN";
    speech.current = utterance;
    utterance.onend = utterance.onerror = () => {
      if (speech.current === utterance) {
        speech.current = null;
        setSpeaking(false);
      }
    };
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }
  if (!message || mode === "hidden") return null;
  function toggle() {
    stop();
    setTyping(!expanded);
    setMode(expanded ? "mini" : "open");
  }
  return (
    <aside data-docked={docked} aria-label="Tagveda guide" className={s.guide}>
      {expanded && (
        <div className={s.bubble} id="guide-message">
          <div className={s.tools}>
            <strong>Tagveda guide</strong>
            {voice && (
              <button
                type="button"
                aria-label={speaking ? "Stop reading" : "Read aloud"}
                onClick={listen}
              >
                {speaking ? <Square size={15} /> : <Volume2 size={17} />}
              </button>
            )}
            <button type="button" aria-label="Minimise guide" onClick={toggle}>
              <Minus size={18} />
            </button>
            <button
              type="button"
              aria-label="Hide guide for this visit"
              onClick={() => {
                stop();
                setMode("hidden");
              }}
            >
              <X size={17} />
            </button>
          </div>
          <GuideText key={message} text={message} done={finish} />
        </div>
      )}
      <button
        type="button"
        className={s.bot}
        onClick={toggle}
        aria-expanded={expanded}
        aria-label={expanded ? "Collapse guide" : "Open guide"}
      >
        <Avatar talking={expanded && (typing || speaking)} />
      </button>
    </aside>
  );
}
