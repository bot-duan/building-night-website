import { lazy, Suspense, useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  Play,
  FileText,
  Check,
  Command,
  Download,
  Printer,
} from "lucide-react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { event, states, timeline } from "./content/event";
import outline from "./content/outline.md?raw";
const Presentation = lazy(() => import("./Presentation"));
const base = "/events/01";
export function Companion({
  state = 0,
  large = false,
}: {
  state?: number;
  large?: boolean;
}) {
  return (
    <div
      className={`companion state-${state} ${large ? "large" : ""}`}
      aria-label={`抽象角色概念：${states[state].name}`}
      role="img"
    >
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="pet-shadow" />
      <div className="pet">
        <div className="antenna">
          <i />
        </div>
        <div className="pet-face">
          <span />
          <span />
        </div>
        <div className="pet-mouth" />
        <div className="pet-cheek left" />
        <div className="pet-cheek right" />
        <div className="pet-arm arm-left" />
        <div className="pet-arm arm-right" />
      </div>
      <div className="note-paper">
        <i />
        <i />
        <i />
      </div>
      <span className="float-symbol">{["✳", "♪", "…", "✓"][state]}</span>
      <div className="sound-bars">
        {Array.from({ length: 9 }, (_, i) => (
          <i key={i} style={{ animationDelay: `${i * 0.09}s` }} />
        ))}
      </div>
    </div>
  );
}
function Header() {
  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Building Night 首页">
        <span className="brand-icon">
          b<span>n</span>
        </span>
        <span>
          building night<span className="brand-dot">✳</span>
        </span>
      </Link>
      <nav aria-label="主导航">
        <NavLink to="/" end>
          首页
        </NavLink>
        <NavLink to={base} end>
          本期活动
        </NavLink>
        <Link className="nav-cta" to={`${base}/slides`}>
          进入演示 <ArrowUpRight size={15} />
        </Link>
      </nav>
    </header>
  );
}
function Footer() {
  return (
    <footer className="site-footer">
      <Link to="/" className="footer-brand">
        building night ✳
      </Link>
      <span>一点好奇心，一群朋友，一个新东西。</span>
      <span className="mono">MADE TOGETHER, NOT ALONE.</span>
    </footer>
  );
}
function Label({ children }: { children: React.ReactNode }) {
  return (
    <div className="eyebrow">
      <span className="tiny-square" />
      {children}
    </div>
  );
}
function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="hero-copy">
          <Label>A SMALL GATHERING. A REAL CREATION.</Label>
          <h1>
            好想法，
            <br />
            一起<span className="outlined-word">造出来</span>
            <span className="orange-dot">。</span>
          </h1>
          <p className="hero-intro">
            不用先成为开发者。
            <br />
            和朋友围坐一晚，借助 AI，把想法变成一个真正能用的东西。
          </p>
          <Link className="button primary" to={base}>
            看看第一期 <ArrowUpRight size={19} />
          </Link>
          <div className="hero-footnote">
            <span className="live-dot" />
            少一点旁观，多一点动手。
          </div>
        </div>
        <div className="hero-art">
          <div className="art-topline">
            <span className="mono">IDEAS → LITTLE REALITIES</span>
            <Sparkles size={18} />
          </div>
          <Companion large state={1} />
          <div className="art-sticker">
            HELLO,
            <br />
            NEW FRIEND.
          </div>
          <div className="art-bottomline">
            <span>好奇心已就位</span>
            <span className="mono">STATUS: READY TO BUILD</span>
          </div>
        </div>
      </section>
      <section className="home-current section-space">
        <div className="section-heading">
          <Label>ON THE TABLE / 本期活动</Label>
          <span className="muted mono">VOL. 001</span>
        </div>
        <Link className="event-card" to={base}>
          <div className="event-number">
            01<span>FIRST BUILD</span>
          </div>
          <div className="event-card-copy">
            <div className="pills">
              <span>AI × 造物</span>
              <span>macOS</span>
              <span>零技术背景也欢迎</span>
            </div>
            <h2>{event.title}</h2>
            <p>
              基于 Hex，让语音输入不再只是一段波形，
              <br className="desktop-break" />
              而是一个会倾听、会思考的桌面角色。
            </p>
            <div className="card-meta">
              <span>{event.date}</span>
              <span>{event.duration}</span>
              <span>共同创作一个 App</span>
            </div>
          </div>
          <div className="round-arrow">
            <ArrowUpRight size={26} />
          </div>
        </Link>
      </section>
      <section className="manifesto section-space">
        <Label>THE WAY WE BUILD</Label>
        <h2>
          不是来听课。
          <br />
          是来一起<span>创造</span>。
        </h2>
        <div className="principles">
          {[
            [
              "01",
              "朋友，而不是同学",
              "边聊天，边尝试。轻松的聚会，也可以长出一个小作品。",
            ],
            [
              "02",
              "AI 是工具，你是作者",
              "不必懂每一行代码。你的选择和想法，才决定作品的样子。",
            ],
            [
              "03",
              "一起做，也一起带走",
              "共同完成一个产品。离开时，不只有照片，还有能继续用的东西。",
            ],
          ].map(([n, t, p]) => (
            <article key={n}>
              <span className="mono">{n} /</span>
              <h3>{t}</h3>
              <p>{p}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="closing-call">
        <Sparkles />
        <p>
          这个晚上，
          <br />
          值得留下一个小小的作品。
        </p>
        <Link className="text-link" to={base}>
          从第一期开始 <ArrowRight size={19} />
        </Link>
      </section>
    </>
  );
}
function Event() {
  const [state, setState] = useState(0);
  return (
    <>
      <section className="event-hero">
        <Link className="breadcrumb" to="/">
          BUILDING NIGHT <span>/</span> VOL. 01
        </Link>
        <div className="event-title-grid">
          <div>
            <Label>一起创造 / VOICE COMPANION</Label>
            <h1>
              造一个，
              <br />
              桌面<span className="accent">小伙伴。</span>
            </h1>
            <p className="hero-intro">
              你说话，它来记。
              <br />
              让每天的语音输入，多一点陪伴和趣味。
            </p>
            <div className="button-row">
              <Link className="button primary" to={`${base}/slides`}>
                <Play size={17} />
                开始演示
              </Link>
              <Link className="button secondary" to={`${base}/outline`}>
                <FileText size={17} />
                完整大纲
              </Link>
            </div>
          </div>
          <div className="event-note">
            <span className="mono">TONIGHT’S MISSION</span>
            <p>
              给一个工具，
              <br />
              一点性格。
            </p>
            <span className="note-doodle">↳ ✳</span>
            <small>
              基于开源语音工具 Hex
              <br />
              参考 KuroCat 桌面交互
            </small>
          </div>
        </div>
        <div className="event-facts">
          {[
            ["WHEN", event.date],
            ["DURATION", event.duration],
            ["WITH", event.people],
            ["TAKE HOME", "一个 Mac App"],
          ].map(([k, v]) => (
            <div key={k}>
              <span className="mono">{k}</span>
              <strong>{v}</strong>
            </div>
          ))}
        </div>
      </section>
      <section className="section-space experience">
        <div>
          <Label>A LITTLE PREVIEW / 概念预览</Label>
          <h2>
            不只是动起来。
            <br />
            是有回应。
          </h2>
          <p className="section-description">
            从待机到交稿，让角色的每一个动作，
            <br />
            都和你正在做的事有关。
          </p>
          <div className="state-tabs" role="group" aria-label="角色状态预览">
            {states.map((s, i) => (
              <button
                key={s.en}
                className={state === i ? "active" : ""}
                onClick={() => setState(i)}
                aria-pressed={state === i}
              >
                <span className="mono">0{i + 1}</span>
                {s.name}
              </button>
            ))}
          </div>
          <div className="state-description" aria-live="polite">
            <h3>{states[state].line}</h3>
            <p>{states[state].description}</p>
          </div>
          <small className="muted">
            这是交互概念，不会录音，也未连接 Hex。最终形象由大家现场创造。
          </small>
        </div>
        <div className="preview-stage">
          <span className="mono preview-label">
            {states[state].en} <span className="live-dot" />
          </span>
          <Companion state={state} large />
          <span className="stage-caption mono">
            CHARACTER NOT FINAL. IMAGINATION WELCOME.
          </span>
        </div>
      </section>
      <section className="section-space agenda-section">
        <div className="section-heading">
          <div>
            <Label>THE EVENING / 建议流程</Label>
            <h2>
              一个晚上，
              <br />
              慢慢把它造出来。
            </h2>
          </div>
          <p className="muted">
            约 4 小时，包含休息和打包。
            <br />
            以下为相对开始时间，不是已确定的活动安排。
          </p>
        </div>
        <div className="timeline">
          {timeline.map(([time, duration, title, description], i) => (
            <article key={time}>
              <div className="time mono">
                {time}
                <span>{duration}</span>
              </div>
              <div className="timeline-marker">
                <span>{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="section-space prepare">
        <div>
          <Label>BRING YOUR CURIOSITY</Label>
          <h2>
            不必会写代码，
            <br />
            但请带上想法。
          </h2>
          <p className="section-description">
            DJ 引导产品与技术方向。我们一起决定它的样子，借助 AI
            coder，把变化做出来。
          </p>
        </div>
        <div className="checklist">
          {[
            "一台 Mac：芯片和系统版本活动前确认",
            "一点好奇心：想法、审美和吐槽都算贡献",
            "AI coder 与环境：由主理人提前协调准备",
            "不着急完美：先做出一个可以一起玩的版本",
          ].map((t) => (
            <div key={t}>
              <Check size={17} />
              <span>{t}</span>
            </div>
          ))}
        </div>
      </section>
      <section className="resource-strip">
        <span className="mono">OPEN-SOURCE INSPIRATION</span>
        <a
          href="https://github.com/anomalyco/hex"
          target="_blank"
          rel="noreferrer"
        >
          Hex <ArrowUpRight size={17} />
        </a>
        <a
          href="https://github.com/chanke17/KuroCat"
          target="_blank"
          rel="noreferrer"
        >
          KuroCat <ArrowUpRight size={17} />
        </a>
      </section>
      <section className="closing-call">
        <Command />
        <p>
          把“要不我们……”
          <br />
          变成“这是我们做的”。
        </p>
        <Link className="button primary" to={`${base}/slides`}>
          准备好了，开始吧 <ArrowUpRight size={18} />
        </Link>
      </section>
    </>
  );
}
function Outline() {
  const [downloadUrl, setDownloadUrl] = useState("");
  useEffect(() => {
    const url = URL.createObjectURL(
      new Blob([outline], { type: "text/markdown;charset=utf-8" }),
    );
    setDownloadUrl(url);
    return () => URL.revokeObjectURL(url);
  }, []);
  const sections = outline.split(/(?=^## )/m);
  const headings = sections
    .map((s, i) => ({ title: s.match(/^## (.+)/)?.[1], id: `outline-${i}` }))
    .filter((s) => s.title);
  function toc() {
    return (
      <nav aria-label="大纲目录">
        {headings.map((h) => (
          <button
            key={h.id}
            onClick={() =>
              document.getElementById(h.id)?.scrollIntoView({
                behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "instant"
                  : "smooth",
                block: "start",
              })
            }
          >
            {h.title}
          </button>
        ))}
      </nav>
    );
  }
  return (
    <div className="outline-page">
      <div className="outline-heading">
        <div>
          <Link className="breadcrumb" to={base}>
            ← 返回本期活动
          </Link>
          <h1>
            活动大纲<span className="accent">。</span>
          </h1>
          <p>完整策划 · v0.1 · 持续完善中</p>
        </div>
        <div className="button-row">
          <button className="button secondary" onClick={() => window.print()}>
            <Printer size={16} />
            打印 / PDF
          </button>
          <a
            className="button secondary"
            href={downloadUrl}
            download="building-night-01-outline.md"
          >
            <Download size={16} />
            Markdown
          </a>
        </div>
      </div>
      <div className="outline-layout">
        <aside>
          <span className="mono">ON THIS PAGE</span>
          {toc()}
        </aside>
        <details className="mobile-toc">
          <summary>展开大纲目录</summary>
          {toc()}
        </details>
        <article className="markdown">
          {sections.map((section, i) => (
            <div key={i} id={`outline-${i}`}>
              <Markdown remarkPlugins={[remarkGfm]}>{section}</Markdown>
            </div>
          ))}
        </article>
      </div>
    </div>
  );
}
function NotFound() {
  return (
    <section className="not-found">
      <Label>404 / LOST IN THE STUDIO</Label>
      <h1>
        这个想法，
        <br />
        还没造出来。
      </h1>
      <Link className="button primary" to="/">
        回到首页 <ArrowRight size={18} />
      </Link>
    </section>
  );
}
export default function App() {
  const location = useLocation();
  const presenting = location.pathname.endsWith("/slides");
  useEffect(() => {
    if (!presenting) window.scrollTo(0, 0);
    document.title = presenting
      ? "现场演示 · Building Night"
      : location.pathname.includes("outline")
        ? "活动大纲 · Building Night"
        : location.pathname === base
          ? "第一期 · 桌面小伙伴 · Building Night"
          : "Building Night · 一起把想法造出来";
  }, [location.pathname, presenting]);
  return (
    <>
      {!presenting && (
        <>
          <a
            href="#main-content"
            className="skip-link"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("main-content")?.focus();
            }}
          >
            跳至内容
          </a>
          <Header />
        </>
      )}
      <main
        id="main-content"
        tabIndex={-1}
        className={presenting ? "presentation-main" : "site-main"}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path={base} element={<Event />} />
          <Route path={`${base}/outline`} element={<Outline />} />
          <Route
            path={`${base}/slides`}
            element={
              <Suspense
                fallback={<div className="loading">正在布置演示现场…</div>}
              >
                <Presentation />
              </Suspense>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!presenting && <Footer />}
    </>
  );
}
