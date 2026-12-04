import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Reveal from "reveal.js";
import "reveal.js/dist/reveal.css";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Grid2X2,
  Maximize,
  Minimize,
} from "lucide-react";
import { slides, states } from "./content/event";
import { Companion } from "./App";
const bounded = (value: string | null) =>
  Math.min(slides.length, Math.max(1, Number.parseInt(value || "1", 10) || 1));
export default function Presentation() {
  const host = useRef<HTMLDivElement>(null);
  const instance = useRef<Reveal.Api | null>(null);
  const [search, setSearch] = useSearchParams();
  const target = bounded(search.get("slide"));
  const [current, setCurrent] = useState(target);
  const [fullscreen, setFullscreen] = useState(false);
  const [error, setError] = useState("");
  const sync = useRef(setSearch);
  sync.current = setSearch;
  const initial = useRef(target);
  useEffect(() => {
    if (!host.current) return;
    let disposed = false;
    const deck = new Reveal(host.current, {
      embedded: true,
      scrollActivationWidth: 0,
      hash: false,
      history: false,
      controls: false,
      progress: true,
      center: true,
      width: matchMedia("(max-width: 600px) and (orientation: portrait)")
        .matches
        ? 560
        : 1280,
      height: matchMedia("(max-width: 600px) and (orientation: portrait)")
        .matches
        ? 900
        : 800,
      margin: 0.07,
      minScale: 0.1,
      maxScale: 2,
      transition: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "none"
        : "fade",
      keyboard: true,
      keyboardCondition: (e: KeyboardEvent) =>
        !(e.target as HTMLElement | null)?.closest(
          "button, a, input, textarea, select",
        ),
      touch: true,
      overview: true,
      disableLayout: false,
    });
    instance.current = deck;
    deck.on("slidechanged", () => {
      if (disposed) return;
      const next = deck.getIndices().h + 1;
      setCurrent(next);
      sync.current({ slide: String(next) }, { replace: true });
    });
    deck
      .initialize()
      .then(() => {
        if (disposed) return;
        deck.slide(initial.current - 1);
        host.current?.focus();
        sync.current({ slide: String(initial.current) }, { replace: true });
      })
      .catch((e) => {
        if (!disposed) setError(String(e));
      });
    const mobile = matchMedia("(max-width: 600px) and (orientation: portrait)");
    const resizeDeck = () => {
      host.current?.classList.toggle("portrait-deck", mobile.matches);
      if (deck.isReady()) {
        deck.configure({
          width: mobile.matches ? 560 : 1280,
          height: mobile.matches ? 900 : 800,
        });
        deck.layout();
      }
    };
    resizeDeck();
    mobile.addEventListener("change", resizeDeck);
    return () => {
      mobile.removeEventListener("change", resizeDeck);
      disposed = true;
      instance.current = null;
      deck.destroy();
    };
  }, []);
  useEffect(() => {
    const deck = instance.current;
    if (deck?.isReady() && deck.getIndices().h !== target - 1)
      deck.slide(target - 1);
    setCurrent(target);
  }, [target]);
  useEffect(() => {
    const changed = () => setFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", changed);
    return () => {
      document.removeEventListener("fullscreenchange", changed);
      if (document.fullscreenElement)
        void document.exitFullscreen().catch(() => {});
    };
  }, []);
  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else
        await document
          .querySelector(".presentation-shell")
          ?.requestFullscreen();
    } catch {
      setError("此浏览器未允许全屏；仍可正常翻页演示。");
    }
  }
  return (
    <div className="presentation-shell">
      <header className="presentation-toolbar">
        <Link to="/events/01" className="presentation-back">
          <ArrowLeft size={17} />
          <span>返回活动</span>
        </Link>
        <span className="mono presentation-brand">
          BUILDING NIGHT / VOL. 01
        </span>
        <div className="presentation-actions">
          <button
            aria-label="幻灯片总览"
            title="幻灯片总览 · Esc"
            onClick={() => {
              instance.current?.toggleOverview();
              host.current?.focus();
            }}
          >
            <Grid2X2 size={18} />
          </button>
          <button
            aria-label={fullscreen ? "退出全屏" : "进入全屏"}
            onClick={toggleFullscreen}
          >
            {fullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
          </button>
        </div>
      </header>
      <div
        className="reveal deck"
        ref={host}
        tabIndex={0}
        aria-label="活动演示，使用左右方向键翻页，Esc 查看总览"
      >
        <div className="slides">
          {slides.map((s, i) => (
            <section
              key={s.eyebrow}
              className={`slide-content slide-${s.kind}`}
            >
              <div className="slide-top">
                <span className="mono">{s.eyebrow}</span>
                <span className="slide-star">✳</span>
              </div>
              <div className="slide-body">
                <div className="slide-copy">
                  <h1>
                    {s.title.split("\n").map((line, j) => (
                      <span key={line}>
                        {line}
                        {j === 0 && <br />}
                      </span>
                    ))}
                  </h1>
                  <p>{s.body}</p>
                </div>
                <div className="slide-art">
                  {s.kind === "states" ? (
                    <div className="slide-state-grid">
                      {states.map((st, j) => (
                        <div key={st.en}>
                          <Companion state={j} />
                          <span className="mono">
                            0{j + 1} / {st.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : s.kind === "words" ? (
                    <div className="slide-word-art">
                      <span>{i === 6 ? "↻" : i === 10 ? "↗" : "✳"}</span>
                      <small>
                        {i === 6
                          ? "TRY. SEE. REPEAT."
                          : i === 10
                            ? "SHIP SOMETHING REAL."
                            : "HUMAN IDEAS. AI HANDS."}
                      </small>
                    </div>
                  ) : s.kind === "build" ? (
                    <div className="build-art">
                      <div>
                        IDEA <span>↘</span>
                      </div>
                      <div>
                        MAKE <span>↗</span>
                      </div>
                      <div>
                        PLAY <span>✳</span>
                      </div>
                    </div>
                  ) : (
                    <Companion state={i === 8 ? 1 : i === 11 ? 3 : 0} large />
                  )}
                </div>
              </div>
              <div className="slide-bottom">
                <span>{s.tag}</span>
                <span className="mono">
                  {String(i + 1).padStart(2, "0")} / {slides.length}
                </span>
              </div>
            </section>
          ))}
        </div>
      </div>
      <footer className="presentation-footer">
        <span className="keyboard-tip">
          ← → 翻页 <span>·</span> Esc 总览
        </span>
        <div className="pager">
          <button
            aria-label="上一页"
            disabled={current === 1}
            onClick={() => {
              instance.current?.prev();
              host.current?.focus();
            }}
          >
            <ChevronLeft size={20} />
          </button>
          <span aria-live="polite">
            {String(current).padStart(2, "0")} <span>/ {slides.length}</span>
          </span>
          <button
            aria-label="下一页"
            disabled={current === slides.length}
            onClick={() => {
              instance.current?.next();
              host.current?.focus();
            }}
          >
            <ChevronRight size={20} />
          </button>
        </div>
        <span className="mono footer-slide-label">ONE NIGHT. ONE THING.</span>
      </footer>
      {error && (
        <div role="status" className="presentation-notice">
          {error}
          <button onClick={() => setError("")}>关闭</button>
        </div>
      )}
    </div>
  );
}
