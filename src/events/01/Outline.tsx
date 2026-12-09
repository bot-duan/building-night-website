import "./styles.css";
import { Link } from "react-router-dom";
import { Download, Printer } from "lucide-react";
import { sections } from "./sections";
import downloadUrl from "../../../docs/events/01/outline.md?url";
import { event } from "./info";

const base = "/events/" + event.id;
export default function Outline() {
  const headings = sections.filter(section => section.title);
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
            ← 第 {event.id} 期 · {event.title}
          </Link>
          <h1>
            第 {event.id} 期活动大纲
          </h1>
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
          {toc()}
        </aside>
        <details className="mobile-toc">
          <summary>展开大纲目录</summary>
          {toc()}
        </details>
        <article className="markdown">
          {sections.map(({ id, title, body }) => (
            <div key={id} id={id}>
              {title && <h2>{title}</h2>}
              {body}
            </div>
          ))}
        </article>
      </div>
    </div>
  );
}
