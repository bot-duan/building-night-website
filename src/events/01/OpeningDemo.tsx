import { useEffect, useState } from "react";
import cat from "./assets/kurocat.png";
import "./demo.css";

export const poses = [["idle", "待机"], ["writing", "听写"], ["delivery", "交稿"]] as const;
type Pose = (typeof poses)[number][0];
export function Cat({pose = "idle"}: {pose?: Pose}) {
  return <div className="demo-cat" data-current={pose} role="img" aria-label="戴圣诞帽的开场样机黑猫">
    <div className="cat-body"><img className="cat" src={cat} alt=""/><span className="santa-hat"/></div>
    <div className="notebook"/><div className="sign"><span className="sign-face"/><i className="paw paw-left"/><i className="paw paw-right"/></div>
  </div>;
}
const sample = ["今晚", "今晚我们做一只小帽", "今晚我们做一只小猫。"];
export function OpeningDemo() {
  const [pose,setPose] = useState<Pose>("idle");
  const [step,setStep] = useState(0);
  useEffect(()=>{
    if(pose === "delivery") {
      const id = window.setTimeout(()=>setPose("idle"),1500);
      return ()=>clearTimeout(id);
    }
    if(pose !== "writing") return;
    const timers = sample.map((_,i)=>window.setTimeout(()=>setStep(i),i*700));
    return ()=>timers.forEach(clearTimeout);
  },[pose]);
  return <figure className="opening">
    <div className="opening-title">开场样机</div>
    <div className="cat-stage">
      {pose === "writing" && <div className="sample"><small>示例文字</small>{sample[step]}</div>}
      <Cat pose={pose}/>
    </div>
    <figcaption>{poses.map(([key,label])=><button key={key} aria-pressed={key===pose} onClick={()=>{if (key !== pose) {setStep(0);setPose(key)}}}>{label}</button>)}
      {pose==="writing" && <button onClick={()=>setPose("idle")}>取消</button>}
    </figcaption>
  </figure>;
}
