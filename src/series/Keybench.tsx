import { useEffect, useRef } from "react";
import { RotateCcw } from "lucide-react";

export function Keybench() {
  const stage = useRef<HTMLDivElement>(null);
  const rotate = useRef<(() => void) | null>(null);
  useEffect(() => {
    let dispose: (() => void) | undefined;
    let cancelled = false;
    import("./keyScene").then(({ mountKeys }) => {
      if (cancelled || !stage.current) return;
      const scene = mountKeys(stage.current);
      rotate.current = scene.turn;
      dispose = scene.dispose;
    }).catch(() => { /* The printed keyboard remains available without WebGL. */ });
    return () => { cancelled = true; rotate.current = null; dispose?.(); };
  }, []);
  return <figure className="keybench">
    <div className="key-stage" ref={stage} role="img" aria-label="字键拼成 BUILD NIGHT 的立体机械键盘">
      <div className="key-print" aria-hidden="true">{Array.from("BUILDNIGHT").map((letter,i) => <b key={i}>{letter}</b>)}</div>
    </div>
    <button onClick={() => rotate.current?.()}><RotateCcw size={15}/> 转动模型</button>
  </figure>;
}
