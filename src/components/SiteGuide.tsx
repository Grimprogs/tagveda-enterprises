"use client";
import { useRef, useState, useEffect, useCallback } from "react";
import { usePathname } from "next/navigation";
import { UserRound, Volume2, Square, Minus, X } from "lucide-react";
import { rememberVoice, voiceEnabled } from "./voice";
import s from "./SiteGuide.module.css";

export function Avatar({
  talking,
  letter,
  ready,
}: {
  ready: () => void;
  talking: boolean;
  letter: React.RefObject<string>;
}) {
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
    let model:
      | Awaited<ReturnType<typeof import("./guideModel").makeGuide>>
      | undefined;
    function tick(t: number) {
      frame = 0;
      if (!model || stopped) return;
      if (
        document.hidden ||
        document.querySelector(
          'dialog[open],[role="dialog"],nav[data-open="true"]',
        )
      )
        return;
      if (t - last >= 55 || !active.current || motion.matches) {
        model.draw(
          motion.matches ? 0 : t / 1000,
          active.current && !motion.matches,
          letter.current,
        );
        last = t;
        if (!el.dataset.ready) {
          el.dataset.ready = "true";
          ready();
        }
      }
      if (active.current && !motion.matches) queue();
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(tick);
    }
    repaint.current = queue;
    const visibility = new MutationObserver(queue);
    visibility.observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: ["open", "data-open"],
    });
    document.addEventListener("visibilitychange", queue);
    motion.addEventListener("change", queue);
    import("./guideModel")
      .then(async ({ makeGuide }) => {
        if (stopped) return;
        model = await makeGuide(el);
        if (stopped) {
          model.dispose();
          return;
        }
        queue();
      })
      .catch(() => {
        delete el.dataset.ready;
      });
    return () => {
      stopped = true;
      visibility.disconnect();
      document.removeEventListener("visibilitychange", queue);
      motion.removeEventListener("change", queue);
      cancelAnimationFrame(frame);
      model?.dispose();
    };
  }, [letter, ready]);
  return (
    <>
      <canvas ref={canvas} aria-hidden="true" />
      <UserRound size={34} />
    </>
  );
}

function GuideText({
  text,
  done,
  letter,
}: {
  text: string;
  done: () => void;
  letter: React.RefObject<string>;
}) {
  const [length, setLength] = useState(0);
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let i = 0;
    const timer = setInterval(() => {
      i = reduced ? text.length : Math.min(i + 1, text.length);
      letter.current = text[i - 1] || "";
      setLength(i);
      if (i === text.length) {
        clearInterval(timer);
        done();
      }
    }, 35);
    return () => clearInterval(timer);
  }, [text, done, letter]);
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

export function SiteGuide({ inline = false }: { inline?: boolean }) {
  const path = usePathname();
  if ((path === "/about") !== inline) return null;
  return <GuideContent inline={inline} path={path} />;
}
function GuideContent({ inline, path }: { inline: boolean; path: string }) {
  const [message, setMessage] = useState("");
  const [loaded, setLoaded] = useState(false);
  const ready = useCallback(() => setLoaded(true), []);
  useEffect(() => {
    if (!message || loaded) return;
    const id = setTimeout(ready, 1400);
    return () => clearTimeout(id);
  }, [message, loaded, ready]);
  const letter = useRef("");
  const guide = useRef<HTMLElement>(null);
  const [inPortfolio, setPortfolio] = useState(false);

  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const query = matchMedia("(max-width: 850px)");
    const update = () => setPhone(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const [mode, setMode] = useState<"auto" | "mini" | "open" | "hidden">("auto");
  const embedded = inPortfolio && mode === "auto";
  const [typing, setTyping] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [voice, setVoice] = useState(false);
  const speech = useRef<SpeechSynthesisUtterance | null>(null);
  const [expired, setExpired] = useState("");
  const compact = phone && !inline && !embedded;
  const expanded =
    mode === "open" || (!compact && mode === "auto" && expired !== message);
  useEffect(() => {
    if (inline || !message || mode !== "auto" || speaking || typing) return;
    const timer = setTimeout(() => setExpired(message), 5000);
    return () => clearTimeout(timer);
  }, [message, mode, speaking, typing, inline]);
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
    if (inline) {
      if (message) return;
      const timer = window.setTimeout(() => {
        setVoice(
          "speechSynthesis" in window && "SpeechSynthesisUtterance" in window,
        );
        setTyping(true);
        setMessage(
          main.querySelector<HTMLElement>("[data-team]")?.dataset.guide ||
            "Meet the team at Tagveda.",
        );
      }, 0);
      return () => clearTimeout(timer);
    }
    let pending = 0,
      frame = 0;
    function update() {
      frame = 0;
      const line = innerHeight * (innerWidth < 851 ? 0.62 : 0.5);
      const blocks = Array.from(
        document.querySelectorAll<HTMLElement>("[data-guide]"),
      );
      const current =
        blocks
          .filter((block) => block.getBoundingClientRect().top <= line)
          .pop() || blocks[0];
      const projects = main.querySelector("#projects");
      const slot = projects?.querySelector<HTMLElement>(
        "[data-presenter-slot]",
      );
      const bounds = projects?.getBoundingClientRect();
      const portfolio =
        !!bounds && bounds.top < innerHeight * 0.85 && bounds.bottom > line;
      setPortfolio(portfolio);
      if (guide.current && slot && portfolio && mode === "auto") {
        const box = slot.getBoundingClientRect();
        const onStage = box.bottom > 73 && box.top < innerHeight;
        guide.current.dataset.stage = String(onStage);
        if (onStage) {
          guide.current.style.setProperty("--left", box.left + "px");
          guide.current.style.setProperty("--top", box.top + "px");
        }
      }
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
  }, [path, message, mode, inline]);
  useEffect(
    () => () => {
      if (speech.current) window.speechSynthesis.cancel();
    },
    [],
  );
  const welcome = message.startsWith("Hey! Welcome to Tagveda");
  const greeted = useRef(false);
  const narrate = useCallback((text: string) => {
    const engine = window.speechSynthesis;
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = engine.getVoices().filter((v) => v.lang.startsWith("en"));
    const best =
      voices.find((v) => /natural|premium|enhanced/i.test(v.name)) ??
      voices.find((v) => v.lang === "en-IN") ??
      voices.find((v) => v.default);
    if (best) utterance.voice = best;
    utterance.lang = best?.lang ?? "en-IN";
    utterance.rate = 1.06;
    utterance.pitch = 1.12;
    letter.current = "";
    utterance.onboundary = (event) => {
      letter.current = text[event.charIndex] || "";
    };
    speech.current = utterance;
    utterance.onend = utterance.onerror = () => {
      if (speech.current === utterance) {
        speech.current = null;
        setSpeaking(false);
      }
    };
    setSpeaking(true);
    engine.speak(utterance);
  }, []);
  useEffect(() => {
    if (!welcome || !voice || !loaded || mode !== "auto" || greeted.current)
      return;
    const timer = setTimeout(() => {
      if (
        document.hidden ||
        !voiceEnabled() ||
        location.hash ||
        scrollY > 100 ||
        document.querySelector("dialog[open]")
      )
        return;
      greeted.current = true;
      narrate(message);
    }, 100);
    return () => clearTimeout(timer);
  }, [welcome, message, voice, loaded, mode, narrate]);
  useEffect(() => {
    const hidden = () => {
      if (document.hidden) stop();
    };
    document.addEventListener("visibilitychange", hidden);
    return () => document.removeEventListener("visibilitychange", hidden);
  }, []);
  function listen() {
    rememberVoice(!speaking);
    if (speaking) stop();
    else {
      greeted.current = true;
      narrate(message);
    }
  }
  if (!message || mode === "hidden") return null;
  function toggle() {
    stop();
    if (embedded) {
      setTyping(true);
      setMode("open");
      return;
    }
    setTyping(!expanded);
    setMode(expanded ? "mini" : "open");
  }
  return (
    <aside
      ref={guide}
      data-inline={inline}
      data-embedded={embedded}
      data-compact={compact}
      aria-label="Tagveda guide"
      className={s.guide}
    >
      {compact && !expanded && welcome && voice && (
        <button className={s.greeting} onClick={listen}>
          {speaking ? <Square size={14} /> : <Volume2 size={16} />}
          {speaking ? "Mute me anytime" : "Hear welcome"}
        </button>
      )}
      {expanded && loaded && (
        <div hidden={embedded} className={s.bubble} id="guide-message">
          <div className={s.tools}>
            <strong>Tagveda guide</strong>
            {voice && (
              <button
                type="button"
                className={welcome || speaking ? s.sound : undefined}
                aria-label={
                  speaking
                    ? "Mute guide"
                    : welcome
                      ? "Hear welcome"
                      : "Read aloud"
                }
                onClick={listen}
              >
                {speaking ? <Square size={14} /> : <Volume2 size={16} />}
                {speaking ? "Mute" : welcome ? "Listen" : null}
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
          <GuideText
            letter={letter}
            key={message}
            text={message}
            done={finish}
          />
        </div>
      )}
      <button
        type="button"
        className={s.bot}
        onClick={toggle}
        aria-expanded={expanded && !embedded}
        aria-label={expanded && !embedded ? "Collapse guide" : "Open guide"}
      >
        {compact && !expanded ? (
          <span className={s.launch}>Guide</span>
        ) : (
          <Avatar
            ready={ready}
            letter={letter}
            talking={expanded && (typing || speaking)}
          />
        )}
      </button>
    </aside>
  );
}
