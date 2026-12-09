import { Label } from "./series/Label";
import { ArrowRight } from "lucide-react";
import { Suspense, useEffect } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { Home, Archive } from "./series/Home";
import { editions } from "./events";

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
        <NavLink className="nav-cta" to="/events">各期活动</NavLink>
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
    </footer>
  );
}
function NotFound() {
  return (
    <section className="not-found">
      <Label>404</Label>
      <h1>
        找不到这个页面
      </h1>
      <Link className="button primary" to="/">
        回到首页 <ArrowRight size={18} />
      </Link>
    </section>
  );
}
export default function App() {
  const location = useLocation();
  const [, sectionName, id, page] = location.pathname.split("/");
  const edition = sectionName === "events" && editions.find(item => item.id === id);
  const presenting = Boolean(edition && page === "slides");
  useEffect(() => {
    if (!presenting) window.scrollTo(0, 0);
    const section = presenting ? "现场演示" : location.pathname.endsWith("/outline") ? "活动大纲" : "";
    const title = edition ? "第 " + edition.id + " 期 · " + edition.title : location.pathname === "/" ? "一起把想法造出来" : "各期活动";
    document.title = [section, title, "Building Night"].filter(Boolean).join(" · ");
  }, [edition, location.pathname, presenting]);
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
        <Suspense fallback={<p className="loading">加载中…</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/events" element={<Archive />} />
            {editions.map(({ id, Page, Outline, Slides }) => (
              <Route key={id} path={"/events/" + id}>
                <Route index element={<Page />} />
                <Route path="outline" element={<Outline />} />
                <Route path="slides" element={<Slides />} />
              </Route>
            ))}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      {!presenting && <Footer />}
    </>
  );
}
