import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export function mountKeys(host: HTMLDivElement) {
  const renderer = new T.WebGLRenderer({ alpha: true, antialias: true });
  const camera = new T.OrthographicCamera();
  camera.position.set(.4, 8, 8);
  camera.lookAt(0, .35, 0);
  camera.near = .1;
  camera.far = 40;
  const scene = new T.Scene();
  const deck = new T.Group();
  scene.add(deck, new T.HemisphereLight(0xffffff, 0x887561, 2.1));
  const light = new T.DirectionalLight(0xfff3df, 3);
  light.position.set(-4, 8, 3);
  scene.add(light);
  const textures: T.Texture[] = [];
  function part(geo: T.BufferGeometry, color: number, x: number, y: number, z: number) {
    const mesh = new T.Mesh(geo, new T.MeshStandardMaterial({color, roughness: .63}));
    mesh.position.set(x,y,z);
    deck.add(mesh);
    return mesh;
  }
  function box(w:number,h:number,d:number,r:number,color:number,x:number,y:number,z:number) {
    return part(new RoundedBoxGeometry(w,h,d,3,r),color,x,y,z);
  }
  function label(text:string,x:number,y:number,z:number,w:number,h:number,color:string) {
    const canvas = document.createElement("canvas");
    canvas.width = 512; canvas.height = 128;
    const ctx = canvas.getContext("2d")!;
    ctx.font = "bold 90px monospace"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillStyle = color; ctx.fillText(text,256,66,500);
    const texture = new T.CanvasTexture(canvas);
    texture.colorSpace = T.SRGBColorSpace;
    textures.push(texture);
    const mesh = new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false}));
    mesh.rotation.x = -Math.PI/2;
    mesh.position.set(x,y,z);
    deck.add(mesh);
  }
  box(5.15,.46,3.65,.17,0x292b2c,0,0,0);
  box(5.12,.22,3.62,.14,0xd4c6ab,0,.25,0);
  box(4.69,.12,2.58,.12,0x282627,0,.37,.31);
  label("BN / WORKSHOP",-.85,.367,-1.36,2.05,.21,"#302d29");
  for(let i=0;i<8;i++) box(.046,.027,.31,.012,0x555048,.5+i*.115,.37,-1.32);
  part(new T.CylinderGeometry(.27,.28,.25,32),0xe54625,1.99,.46,-1.30);
  box(.045,.016,.16,.012,0xffeace,1.99,.59,-1.39);
  Array.from("BUILDNIGHT").forEach((letter,i)=>{
    const x=(i%5-2)*.9, z=Math.floor(i/5)*.84-.51;
    box(.82,.31,.77,.09,0x847e74,x,.54,z);
    box(.72,.11,.68,.067,0xf6e9ce,x,.73,z);
    label(letter,x,.788,z,1.42,.43,"#232223");
  });
  box(3.37,.28,.60,.09,0x37383c,-.49,.56,1.13);
  label("BUILDING NIGHT",-.49,.704,1.13,1.95,.19,"#fff3d9");
  box(.83,.28,.6,.09,0xeb4c27,1.76,.56,1.13);
  label("↵",1.76,.704,1.13,1.1,.35,"#fff8e8");
  deck.rotation.y=-.46;
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  host.appendChild(renderer.domElement);
  host.classList.add("ready");
  function draw() {
    const ratio = host.clientWidth / Math.max(host.clientHeight,1);
    const height = Math.max(4.95,6.75/ratio);
    camera.left=-height*ratio/2; camera.right=-camera.left;
    camera.top=height/2; camera.bottom=-height/2;
    camera.updateProjectionMatrix();
    renderer.setSize(host.clientWidth,host.clientHeight,false);
    renderer.render(scene,camera);
  }
  function turn(){ deck.rotation.y+=Math.PI/6; draw(); }
  function drag(e:PointerEvent){ if(host.hasPointerCapture(e.pointerId)){deck.rotation.y+=e.movementX*.012;draw();} }
  function start(e:PointerEvent){host.setPointerCapture(e.pointerId);}
  host.addEventListener("pointerdown",start);
  host.addEventListener("pointermove",drag);
  const observer=new ResizeObserver(draw);
  observer.observe(host);
  draw();
  return {turn,dispose(){
    observer.disconnect();
    host.removeEventListener("pointerdown",start);
    host.removeEventListener("pointermove",drag);
    deck.traverse(obj=>{if(obj instanceof T.Mesh){obj.geometry.dispose();obj.material.dispose();}});
    textures.forEach(texture=>texture.dispose());
    renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove(); host.classList.remove("ready");
  }};
}
