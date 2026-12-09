import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { editions } from "../events";
import { Keybench } from "./Keybench";
import "./series.css";

export function Archive({ embedded = false }: { embedded?: boolean }) {
  const Heading = embedded ? "h2" : "h1";
  return <section className={embedded ? "archive" : "archive standalone"}>
    <header className="archive-head"><Heading>各期活动</Heading></header>
    {editions.map(item => <Link className="edition" key={item.id} to={"/events/" + item.id}>
      <div className="issue"><strong>第 {item.id} 期</strong></div>
      <div className="edition-copy"><h3>{item.title}</h3><p>{item.summary}</p><div className="edition-meta">{item.platform}　·　{item.date}　·　{item.duration}</div></div>
      <span className="edition-go"><ArrowUpRight/></span>
    </Link>)}
  </section>;
}
export function Home() {
  return <>
    <section className="series-cover">
      <div className="cover-copy">
        <h1>Building<br/><em>Night</em><span>.</span></h1>
        <p>和朋友围坐一晚，借助 AI，把一个想法做成能用的作品。第一次动手也欢迎。</p>
      </div>
      <Keybench/>
    </section>
    <Archive embedded/>
    <section className="method"><h2>一个晚上怎么过？</h2><div>
      <p><b>围桌聊想法</b>每个人都带来一点偏好，一起决定作品该是什么样。</p>
      <p><b>动手做一版</b>把想法说给 AI，看一眼变化，再和身边的朋友试一次。</p>
      <p><b>展示你的细节</b>收尾时轮流演示。一个动作、一个名字，都能在作品里找到作者。</p>
    </div></section>
  </>;
}
