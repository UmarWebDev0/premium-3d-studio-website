import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useInView } from "../lib/hooks";
import { reducedMotion } from "../lib/motion";
import type { ServiceId } from "../content/services";

const vars = (v: Record<string, string | number>) => v as CSSProperties;

/* ───── WordPress: layers assemble into a finished page ───── */
function WordPressVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, "-25%");
  const [built, setBuilt] = useState(false);
  useEffect(() => {
    if (!inView) return setBuilt(false);
    const t = window.setTimeout(() => setBuilt(true), 1100);
    return () => window.clearTimeout(t);
  }, [inView]);
  return (
    <div ref={ref} className={`v v-wp ${built ? "is-built" : ""}`}>
      <div className="wp-scene">
        <div className="wp-plane">
          <div className="wp-layer wp-base"><span className="wp-tag">Theme</span></div>
          <div className="wp-layer wp-l1"><span className="wp-tag">Layout</span><i className="a" /><i className="b" /><i className="c" /><i className="d" /></div>
          <div className="wp-layer wp-l2">
            <span className="wp-tag">Blocks</span>
            <div className="wp-img"><b /></div>
            <div className="wp-card c1" /><div className="wp-card c2" /><div className="wp-card c3" />
          </div>
          <div className="wp-layer wp-l3">
            <span className="wp-tag">Content</span>
            <div className="wp-nav"><b>Field Notes</b><s /><s /><s /></div>
            <h4>Stories your team<br />can <em className="serif">publish.</em></h4>
            <span className="wp-btn">Read the journal</span>
          </div>
        </div>
      </div>
      <button className="v-toggle" onClick={() => setBuilt((b) => !b)} aria-pressed={built}>
        {built ? "Explode layers" : "Assemble page"}
      </button>
    </div>
  );
}

/* ───── Shopify: a storefront with a turntable of objects ───── */
const PRODUCTS = [
  { name: "Ember vessel", cls: "vase" },
  { name: "Patina bottle", cls: "bottle" },
  { name: "Brass bowl", cls: "bowl" },
  { name: "Bone cup", cls: "cup" },
];
function ShopifyVisual() {
  const [turn, setTurn] = useState(0);
  const [bag, setBag] = useState(0);
  const startX = useRef<number | null>(null);
  const active = ((turn % 4) + 4) % 4;
  return (
    <div
      className="v v-shop"
      onPointerDown={(e) => (startX.current = e.clientX)}
      onPointerUp={(e) => {
        if (startX.current === null) return;
        const d = e.clientX - startX.current;
        if (Math.abs(d) > 40) setTurn((t) => t + (d < 0 ? 1 : -1));
        startX.current = null;
      }}
    >
      <div className="shop-bag mono"><span>Demo bag</span><b key={bag}>{bag}</b></div>
      <div className="shop-arch">
        <div className="shop-sign serif">the object room</div>
        <div className="shop-floor" />
        <div className="shop-ring" style={vars({ "--turn": turn })}>
          {PRODUCTS.map((p, i) => (
            <div className={`shop-item ${i === active ? "is-front" : ""}`} key={p.name} style={vars({ "--i": i })}>
              <div className="shop-face"><div className={`prod ${p.cls}`} /><div className="plinth" /></div>
            </div>
          ))}
        </div>
      </div>
      <div className="shop-bar glass">
        <button aria-label="Previous product" onClick={() => setTurn((t) => t - 1)}>←</button>
        <span>{PRODUCTS[active].name}</span>
        <button aria-label="Next product" onClick={() => setTurn((t) => t + 1)}>→</button>
        <button className="shop-add" onClick={() => setBag((b) => b + 1)}>Add to bag +</button>
      </div>
    </div>
  );
}

/* ───── Custom code: lines of code construct an isometric interface ───── */
const BLOCKS = [
  { code: "<Header />", x: 0, y: 0, z: 3, w: 6, d: 1, h: 0.5, c: "#c9a46a" },
  { code: "<Hero scene={3d} />", x: 0, y: 1.2, z: 1.5, w: 4, d: 2.6, h: 0.8, c: "#ff5c2f" },
  { code: "<Aside />", x: 4.2, y: 1.2, z: 2.2, w: 1.8, d: 2.6, h: 0.5, c: "#86bba8" },
  { code: "<Grid cols={3} />", x: 0, y: 4, z: 0.6, w: 3.9, d: 1.6, h: 0.9, c: "#e9ddca" },
  { code: "<Motion ease />", x: 4.1, y: 4, z: 1.1, w: 1.9, d: 1.6, h: 1.1, c: "#a8547a" },
  { code: "<Footer />", x: 0, y: 5.8, z: -0.2, w: 6, d: 1, h: 0.4, c: "#6b8f83" },
];
const iso = (x: number, y: number, z: number) => [(x - y) * 36, (x + y) * 21 - z * 34];
const pts = (a: number[][]) => a.map((p) => p.join(",")).join(" ");
function CodeVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, "-15%");
  const [hot, setHot] = useState<number | null>(null);
  const [auto, setAuto] = useState(1);
  useEffect(() => {
    if (!inView || hot !== null || reducedMotion()) return;
    const t = window.setInterval(() => setAuto((a) => (a + 1) % BLOCKS.length), 1600);
    return () => window.clearInterval(t);
  }, [inView, hot]);
  const on = hot ?? auto;
  return (
    <div ref={ref} className={`v v-code ${inView ? "is-in" : ""}`}>
      <div className="code-pane mono">
        <span className="code-dim">export default function Experience() {"{"}</span>
        {BLOCKS.map((b, i) => (
          <button key={b.code} style={vars({ "--i": i })} className={on === i ? "is-on" : ""} onPointerEnter={() => setHot(i)} onPointerLeave={() => setHot(null)} onFocus={() => setHot(i)} onBlur={() => setHot(null)} onClick={() => setHot(i)}>
            <i>{String(i + 2).padStart(2, "0")}</i>
            {b.code}
          </button>
        ))}
        <span className="code-dim">{"}"}</span>
      </div>
      <svg className="code-iso" viewBox="-270 -130 540 470" aria-hidden>
        {[...BLOCKS.keys()].map((i) => {
          const b = BLOCKS[i];
          const { x, y, z, w, d, h } = b;
          const top = [iso(x, y, z + h), iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x, y + d, z + h)];
          const left = [iso(x, y + d, z + h), iso(x + w, y + d, z + h), iso(x + w, y + d, z), iso(x, y + d, z)];
          const right = [iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x + w, y + d, z), iso(x + w, y, z)];
          return (
            <g key={b.code} className={on === i ? "blk is-on" : "blk"} style={vars({ "--i": i })} onPointerEnter={() => setHot(i)} onPointerLeave={() => setHot(null)}>
              <polygon points={pts(top)} fill={b.c} />
              <polygon points={pts(left)} fill={b.c} style={{ filter: "brightness(.62)" }} />
              <polygon points={pts(right)} fill={b.c} style={{ filter: "brightness(.42)" }} />
              <polyline points={pts([iso(x + 0.25, y + d * 0.45, z + h), iso(x + w * 0.6, y + d * 0.45, z + h)])} stroke="#100b0e" strokeWidth="4" strokeLinecap="round" opacity=".45" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* ───── Video editing: scrubbable timeline ───── */
const CLIPS = [
  { name: "Arrival", w: 26, a: "#c93d17", b: "#f1c59a" },
  { name: "Hands", w: 18, a: "#12302a", b: "#86bba8" },
  { name: "Detail", w: 14, a: "#c9a46a", b: "#2a1621" },
  { name: "Voice", w: 24, a: "#3b1f30", b: "#ff8a66" },
  { name: "Horizon", w: 18, a: "#1d2b3a", b: "#e9c58a" },
];
export function Scene({ a, b, n }: { a: string; b: string; n: number }) {
  return (
    <svg viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">
      <rect width="320" height="150" fill={a} />
      <circle cx={70 + n * 46} cy={n % 2 ? 56 : 72} r={n === 2 ? 52 : 28} fill={b} />
      <path d={`M0 ${110 - n * 4} C 80 ${60 + n * 12} 150 ${150 - n * 10} 230 ${96} S 300 ${80 + n * 8} 320 104 V150 H0Z`} fill="#100b0e" opacity=".78" />
      <path d={`M0 130 Q 110 ${104 + n * 6} 320 134 V150 H0Z`} fill="#100b0e" />
    </svg>
  );
}
function EditVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, "0px");
  const [t, setT] = useState(8);
  const [play, setPlay] = useState(!reducedMotion());
  useEffect(() => {
    if (!inView || !play) return;
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = now - last;
      if (dt > 32) {
        setT((v) => (v + dt / 120) % 100);
        last = now;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [inView, play]);
  let acc = 0;
  const idx = Math.max(0, CLIPS.findIndex((c) => (acc += c.w) > t));
  const c = CLIPS[idx];
  const tc = (t * 0.6).toFixed(2).padStart(5, "0").replace(".", ":");
  return (
    <div ref={ref} className="v v-edit">
      <div className="edit-monitor">
        <div className="edit-screen" key={idx}>
          <Scene a={c.a} b={c.b} n={idx} />
        </div>
        <span className="edit-title serif">{c.name}</span>
        <span className="edit-tc mono">00:{tc}</span>
        <button className="edit-play" onClick={() => setPlay((p) => !p)} aria-label={play ? "Pause timeline" : "Play timeline"}>{play ? "❚❚" : "▶"}</button>
      </div>
      <div className="edit-timeline">
        <div className="trk trk-v">
          {CLIPS.map((cl, i) => (
            <span key={cl.name} className={i === idx ? "is-on" : ""} style={{ width: `${cl.w}%`, background: cl.a }}>
              <em>{cl.name}</em>
              <i style={{ background: `repeating-linear-gradient(90deg, ${cl.b} 0 14px, transparent 14px 30px)` }} />
            </span>
          ))}
        </div>
        <div className="trk trk-t"><span style={{ left: "4%", width: "20%" }}>Title</span><span style={{ left: "46%", width: "16%" }}>Lower third</span><span style={{ left: "84%", width: "14%" }}>End card</span></div>
        <div className="trk trk-a">
          {Array.from({ length: 70 }, (_, i) => (
            <b key={i} className={(i / 70) * 100 < t ? "is-past" : ""} style={{ height: `${22 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.37)) * 78}%` }} />
          ))}
        </div>
        <div className="playhead" style={{ left: `${t}%` }} />
        <input type="range" min={0} max={99.9} step={0.1} value={t} aria-label="Scrub timeline" onChange={(e) => { setPlay(false); setT(+e.target.value); }} />
      </div>
    </div>
  );
}

/* ───── Animation: one composition that transforms between keyframes ───── */
const FORMS = ["Orbit", "Cube", "Wave", "Knot"];
const N = 420;
const point = (form: number, i: number, t: number): [number, number, number] => {
  const u = i / N;
  const a = u * Math.PI * 2;
  if (form === 0) {
    const ring = i % 3;
    const b = a * 3 + t * (0.5 + ring * 0.2);
    const x = Math.cos(b), y = Math.sin(b);
    return ring === 0 ? [x, y * 0.3, y * 0.9] : ring === 1 ? [x * 0.3, y, x * 0.9] : [x * 0.95, y * 0.95, 0];
  }
  if (form === 1) {
    const edge = i % 12;
    const k = (((i / 12) | 0) / (N / 12)) * 1.4 - 0.7;
    const s = 0.7;
    const p = edge % 4;
    const q: [number, number] = [p & 1 ? s : -s, p & 2 ? s : -s];
    return edge < 4 ? [k, q[0], q[1]] : edge < 8 ? [q[0], k, q[1]] : [q[0], q[1], k];
  }
  if (form === 2) {
    const col = i % 21, row = (i / 21) | 0;
    const x = (col - 10) / 9, z = (row - 9.5) / 9;
    return [x, Math.sin(Math.hypot(x, z) * 6 - t * 2.4) * 0.28, z];
  }
  const r = 0.62 + 0.28 * Math.cos(3 * a);
  return [r * Math.cos(2 * a), r * Math.sin(2 * a), 0.34 * Math.sin(3 * a)];
};
function MotionVisual() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const inView = useInView(wrap, "0px");
  const [form, setForm] = useState(0);
  const [auto, setAuto] = useState(true);
  const formRef = useRef(0);
  formRef.current = form;
  const cur = useRef<Float32Array | null>(null);

  useEffect(() => {
    if (!inView || !auto || reducedMotion()) return;
    const id = window.setInterval(() => setForm((f) => (f + 1) % FORMS.length), 3200);
    return () => window.clearInterval(id);
  }, [inView, auto]);

  useEffect(() => {
    if (!inView) return;
    const c = canvas.current!;
    const g = c.getContext("2d")!;
    let raf = 0;
    let t = 0;
    const pointer = { x: 0, y: 0 };
    const move = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      pointer.x = (e.clientX - r.left) / r.width - 0.5;
      pointer.y = (e.clientY - r.top) / r.height - 0.5;
    };
    c.addEventListener("pointermove", move);
    if (!cur.current) {
      cur.current = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) cur.current.set(point(0, i, 0), i * 3);
    }
    const still = reducedMotion();
    const draw = () => {
      t += 0.016;
      const dpr = Math.min(window.devicePixelRatio, 2);
      const w = c.clientWidth, h = c.clientHeight;
      if (c.width !== Math.round(w * dpr)) {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
      }
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, w, h);
      const ry = t * 0.4 + pointer.x * 2, rx = -0.5 + pointer.y * 1.5;
      const S = Math.min(w, h) * 0.38;
      const p = cur.current!;
      for (let i = 0; i < N; i++) {
        const target = point(formRef.current, i, t);
        const speed = still ? 1 : 0.035 + (i % 9) * 0.008;
        for (let k = 0; k < 3; k++) p[i * 3 + k] += (target[k] - p[i * 3 + k]) * speed;
        const x = p[i * 3], y = p[i * 3 + 1], z = p[i * 3 + 2];
        const x1 = x * Math.cos(ry) + z * Math.sin(ry);
        const z1 = -x * Math.sin(ry) + z * Math.cos(ry);
        const y1 = y * Math.cos(rx) - z1 * Math.sin(rx);
        const z2 = y * Math.sin(rx) + z1 * Math.cos(rx);
        const s = 2.6 / (2.6 - z2);
        g.fillStyle = i % 7 === 0 ? "#f1e9dc" : "#100b0e";
        g.globalAlpha = Math.min(1, 0.3 + (z2 + 1) * 0.45);
        g.beginPath();
        g.arc(w / 2 + x1 * S * s, h / 2 + y1 * S * s, Math.max(0.6, 2.4 * s), 0, 7);
        g.fill();
      }
      g.globalAlpha = 1;
      if (!still) raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf);
      c.removeEventListener("pointermove", move);
    };
  }, [inView, form === -1, reducedMotion() ? form : 0]);

  return (
    <div ref={wrap} className="v v-motion">
      <span className="motion-word serif" key={form} aria-hidden>{FORMS[form]}</span>
      <canvas ref={canvas} role="img" aria-label={`Particle composition in ${FORMS[form]} form`} />
      <div className="motion-keys">
        <svg viewBox="0 0 120 40" aria-hidden><path d="M2 38 C 40 38, 20 2, 118 2" /><circle key={form} r="3.5" /></svg>
        {FORMS.map((f, i) => (
          <button key={f} aria-pressed={form === i} onClick={() => { setAuto(false); setForm(i); }}>
            <i />{f}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function ServiceVisual({ id }: { id: ServiceId }) {
  if (id === "wordpress") return <WordPressVisual />;
  if (id === "shopify") return <ShopifyVisual />;
  if (id === "code") return <CodeVisual />;
  if (id === "editing") return <EditVisual />;
  return <MotionVisual />;
}
