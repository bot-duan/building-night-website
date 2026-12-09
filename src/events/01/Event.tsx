import "./styles.css";
import { Link } from "react-router-dom";
import { Play, FileText, Check, ArrowUpRight } from "lucide-react";
import { event } from "./info";
import { timeline } from "./agenda";
import { OpeningDemo } from "./OpeningDemo";
import { Label } from "../../series/Label";

const base = "/events/" + event.id;
export default function Event() {
  return (
    <>
      <section className="event-hero">
        <Link className="breadcrumb" to="/events">
          ← 全部活动
        </Link>
        <div className="event-title-grid">
          <div>
            <Label>第 {event.id} 期</Label>
            <h1>
              {event.title.split("，")[0]}，<br />
              <span className="accent">{event.title.split("，")[1]}</span>
            </h1>
            <p className="hero-intro">
              和 DJ 一起，给 Mac 上的语音输入工具 Hex 做一个桌角小伙伴。一起为戴圣诞帽的黑猫取名，打磨它听写时的笔势和交稿时的举牌动作，或写下首次使用 App 的说明。大家的贡献会装进同一个作品。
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
          <div><OpeningDemo /><p className="sample-caption">网页使用示例文字。桌面听写时，松键后小猫会继续写；绿勾表示 Hex 已发出粘贴动作，文字是否送达可在编辑器中核对。</p></div>
        </div>
        <div className="event-facts">
          {[
            ["时间与地点", "均待定"],
            ["时长", event.duration],
            ["人数（含 DJ）", event.people],
            ["活动目标", event.outcome],
          ].map(([k, v]) => (
            <div key={k}>
              <span className="mono">{k}</span>
              <strong>{v}</strong>
            </div>
          ))}
        </div>
      </section>
      <aside className="demo-progress"><strong>样机进展</strong><p>Apple Silicon 版已打包，并已接入 Hex Live Text。中文音频测试已观察到分段文字更新；真人按键听写、松键前字幕和粘贴到目标应用仍待现场前验收。</p></aside>
      <section className="section-space agenda-section">
        <div className="section-heading">
          <h2>建议流程</h2>
          <p className="muted">
            约四小时，含休息与另一台 Mac 的试装。以下按开始后的时间排列。
          </p>
        </div>
        <div className="timeline">
          {timeline.map(({time, duration, title, description}) => (
            <article key={time}>
              <div className="time mono">
                {time}
                <span>{duration} 分钟</span>
              </div>
              <div className="timeline-marker">
                <span aria-hidden="true" />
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
          
          <h2>
            参加前准备
          </h2>
          <p className="section-description">
            第一次用 AI 做东西也可以参加。DJ 会提前准备可运行的底座，现场负责技术接入，你可以按兴趣结对。
          </p>
        </div>
        <div className="checklist">
          {[
            "提前告诉 DJ 是否带 Mac，以及芯片和 macOS 版本。",
            "带来一个角色的小习惯，比如等人说话时喜欢转笔。",
            "AI 工具、账号和现场设备由 DJ 提前协调。",
          ].map((t) => (
            <div key={t}>
              <Check size={17} />
              <span>{t}</span>
            </div>
          ))}
        </div>
      </section>
      <section className="section-space prepare">
        <h2>怎样算做完？</h2>
        <div className="finish-copy">
          <p>让一位没参与构建的朋友在另一台 Mac 上打开 App，按说明授权、说一句话。光标留在编辑器里，文字到了，角色也完成交稿。</p>
          <p>试一次取消、空输入和连续听写，确认能回到待机，退出时监听也结束。把 ZIP 或 DMG 测试包、使用说明、源码与构建说明、素材许可和贡献记录留给大家，每个人演示自己做的一个细节。</p>
        </div>
      </section>
      <section className="resource-strip">
        <span className="mono">项目参考</span>
        <a
          href="https://github.com/anomalyco/hex"
          target="_blank"
          rel="noreferrer"
        >
          Hex <ArrowUpRight size={17} />
        </a>
        <a
          href="https://github.com/qianyiai/KuroCat"
          target="_blank"
          rel="noreferrer"
        >
          KuroCat <ArrowUpRight size={17} />
        </a>
      </section>
    </>
  );
}
