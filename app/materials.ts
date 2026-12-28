import * as T from "three";

function surface(w: number, h: number) {
  const el = document.createElement("canvas");
  el.width = w;
  el.height = h;
  return el.getContext("2d")!;
}
function texture(ctx: CanvasRenderingContext2D) {
  const t = new T.CanvasTexture(ctx.canvas);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
export function paperTextures(
  front: HTMLImageElement,
  spine: HTMLImageElement,
) {
  const c = surface(1060, 1500);
  let seed = 23;
  const random = () =>
    (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  c.fillStyle = "#191817";
  c.fillRect(0, 0, 1060, 1500);
  c.save();
  c.translate(530, 760);
  // Radial intaglio on the box, beneath the eye seal.
  for (let j = 0; j < 440; j++) {
    const a = (j * Math.PI) / 220;
    c.rotate(Math.PI / 220);
    c.fillStyle = j % 7 == 0 ? "#7c3026" : "#38332f";
    const rr = 340 + 100 * Math.cos(a * 2) + 25 * Math.sin(8 * a);
    c.beginPath();
    c.moveTo(118, -1.7);
    c.lineTo(rr * (0.84 + random() * 0.16), 0);
    c.lineTo(118, 1.7);
    c.fill();
  }
  c.restore();
  const crop = (
    x: number,
    y: number,
    w: number,
    h: number,
    dx: number,
    dy: number,
    dw: number,
  ) => {
    c.drawImage(
      front,
      front.width * x,
      front.height * y,
      front.width * w,
      front.height * h,
      dx,
      dy,
      dw,
      (dw * h) / (w * 0.75),
    );
  };
  c.globalCompositeOperation = "lighten";
  crop(0.08, 0.108, 0.84, 0.136, 105, 147, 850);
  crop(0.178, 0.89, 0.644, 0.078, 220, 1212, 620);
  const edge = spine.width;
  c.drawImage(spine, 0, edge * 0.18, edge, edge * 0.6, 28, 470, 1004, 602.4);
  c.globalCompositeOperation = "source-over";
  c.strokeStyle = "#b63227";
  for (const pad of [41, 52, 62]) {
    c.lineWidth = pad === 52 ? 5 : 1.75;
    c.strokeRect(pad, pad, 1060 - 2 * pad, 1500 - 2 * pad);
  }
  for (let k = 0; k < 4; k++) {
    c.save();
    c.translate(k % 2 ? 1060 : 0, k > 1 ? 1500 : 0);
    c.scale(k % 2 ? -1 : 1, k > 1 ? -1 : 1);
    c.lineWidth = 4;
    for (const radius of [41, 54, 70]) {
      c.beginPath();
      c.arc(54, 54, radius, 0, Math.PI / 2);
      c.stroke();
    }
    c.beginPath();
    c.moveTo(68, 68);
    c.lineTo(95, 78);
    c.lineTo(104, 104);
    c.lineTo(78, 95);
    c.closePath();
    c.fillStyle = "#ba3024";
    c.fill();
    c.restore();
  }
  const pixels = c.getImageData(0, 0, 1060, 1500);
  for (let i = 0; i < pixels.data.length; i += 4) {
    const noise = (random() - 0.5) * 14;
    for (let k = 0; k < 3; k++) pixels.data[i + k] += noise;
  }
  c.putImageData(pixels, 0, 0);
  const edgePaper = surface(256, 256);
  for (let i = 0; i < 256; i++) {
    edgePaper.fillStyle = `hsl(38 26% ${67 + 26 * random()}%)`;
    edgePaper.fillRect(i, 0, 1, 256);
  }
  const scrap = surface(128, 128);
  scrap.fillStyle = "#fff6e3";
  scrap.beginPath();
  scrap.moveTo(4, 16);
  for (let k = 5; k < 125; k += 7) scrap.lineTo(k, 24 * random() + 0.21 * k);
  for (let k = 124; k >= 4; k -= 6)
    scrap.lineTo(k, 94 + random() * 18 - 0.23 * k);
  scrap.closePath();
  scrap.fill();
  scrap.clip();
  scrap.strokeStyle = "#23190e";
  scrap.lineWidth = 2;
  for (let y = 8; y < 100; y += 7) {
    scrap.beginPath();
    scrap.moveTo(0, y);
    scrap.bezierCurveTo(31, y + 54, 85, y - 24, 128, y + 12);
    scrap.stroke();
  }
  return { lid: texture(c), edges: texture(edgePaper), scrap: texture(scrap) };
}
// The upper and lower meshes share the same non-linear seam and one continuous UV layout.
export function lidHalf(top: boolean) {
  const positions: number[] = [],
    uv: number[] = [],
    indices: number[] = [];
  const n = 94;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const seam =
      0.08 * (t - 0.5) +
      0.015 * Math.sin(t * 15) +
      0.012 * Math.sin(i * 83) * Math.cos(i);
    const a = top ? seam : -0.5,
      b = top ? 0.5 : seam;
    positions.push(t - 0.5, a, 0, t - 0.5, b, 0);
    uv.push(t, a + 0.5, t, b + 0.5);
    const j = 2 * i;
    if (i < n) indices.push(j, j + 2, j + 1, j + 2, j + 3, j + 1);
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}
export const vertex = `varying vec2 vUv;
void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`;
export const landscape = `
varying vec2 vUv;
uniform float phase, clock, aspect, flash, impulse, mobile;
uniform vec2 cursor, hit;
float wave(vec2 p,float t){
 return .65*sin(p.x*3.7+sin(p.y*4.1+t)+t)+.31*cos(p.x*4.-p.y*4.5-t)+.15*sin(7.6*p.x+3.*p.y+t);
}
void main(){
 vec2 p=(vUv-.5)*vec2(aspect,1.);
 vec2 m=(vUv-cursor)*vec2(aspect,1.);
 float time=clock*.095;
 float d=length(m);
 float ripple=sin(54.*d-5.*clock)*.006*exp(-d*6.);
 float r=length((vUv-hit)*vec2(aspect,1.));
 ripple+=.027*sin((r-impulse)*45.)*exp(-15.*abs(r-impulse)-impulse*2.);
 p+=ripple+ .035*(cursor-.5)*exp(-d*2.);
 float travel=phase*.38;
 float z=wave((p+vec2(-travel*.4,travel))*.86,time*.5);
 float h=p.y+.25*sin(3.*p.x+travel+.38*z)+.33*z+travel*.37+.16*p.x;
 float line=abs(fract(59.*h)-.5);
 float width=clamp(fwidth(h)*54.,.012,.34);
 float ink=1.-smoothstep(.055,.055+width,line);
 float edge=smoothstep(.21,.79,length(p*vec2(.8,1.25)));
 vec2 center=mix(vec2(.76,.51),vec2(.5,.76),mobile);
 center=mix(center,vec2(.5,.5),smoothstep(1.,2.,phase));
 float spot=length((vUv-center)*vec2(aspect,1.));
 float beam=exp(-2.6*spot);
 float amount=.32+.68*smoothstep(-.6,.85,sin(8.*h+z));
 float warmth=.5+.5*sin(5.*h+travel+z);
 vec3 dark=vec3(.042,.039,.038);
 vec3 red=vec3(.52,.060,.043);
 vec3 col=dark+beam*vec3(.225,.084,.063)+red*beam*flash;
 col+=vec3(.042,.019,.012)*edge*amount;
 col+=mix(vec3(.37,.305,.23),red,warmth)*ink*amount*(.14+1.08*edge+.32*beam);
 col+=vec3(.24,.055,.018)*exp(-18.*abs(h-.28))*edge;
 float left=smoothstep(.35,.86,1.-vUv.x);
 float side=mix(left,1.-left,smoothstep(2.,5.,phase));
 float textzone=mix(side,1.-smoothstep(.28,.72,vUv.y),mobile);
 float amplitude=mix(.38,.75,smoothstep(.25,.74,edge))*mix(1.,.32,textzone);
 col=mix(dark,col,amplitude);
 col+=beam*red*.23+flash*red*beam*1.15;
 col+=ripple*vec3(4.,2.,1.);
 col*=1.-.34*smoothstep(.65,1.3,length(p));
 // Engraved red threads sweep behind the box, leaving the typography in shadow.
 float band=mix(.56,.73,mobile);
 float axis=p.y-(band-.5)+.04*sin(4.*p.x+time+phase)+.07*z;
 float fan=axis/(.1+abs(p.x-.31)*.35);
 float wires=abs(fract(fan*15.)-.5);
 float lineWidth=clamp(fwidth(fan)*13.,.02,.49);
 float stroke=(1.-smoothstep(.01,.01+lineWidth,wires))*(1.-smoothstep(.25,.49,lineWidth));
 float pulse=pow(.5+.5*cos(17.*fan+time*3.),5.);
 float fade=1.-smoothstep(.74,1.,vUv.y);
 col=mix(dark,col,(.28+.26*beam)*fade);
 col+=vec3(.56,.065,.038)*exp(-5.*abs(fan))*(.17+stroke*(.43+1.8*pulse))*fade*(1.-smoothstep(.1,.94,phase));
 float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
 gl_FragColor=vec4(col+(grain-.5)*.039,1.);
}`;
