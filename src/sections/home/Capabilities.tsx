import { useState } from "react";
import { gsap, ScrollTrigger } from "../../lib/motion";
import { useMotion } from "../../lib/hooks";
import { Title } from "../../components/ui";

const ROWS = [
  ["Art direction", "Interface design", "Design systems", "Prototyping"],
  ["Creative coding", "WebGL", "Scroll storytelling", "Front-end"],
  ["Editing", "3D motion", "Kinetic type", "Sound"],
];

const GROUPS = [
  { name: "Design", shape: "g-design", items: ["Art direction", "UI and UX design", "Design systems", "Clickable prototypes"] },
  { name: "Build", shape: "g-build", items: ["HTML, CSS and JavaScript", "WordPress and Shopify", "Three.js and canvas", "Performance and accessibility"] },
  { name: "Move", shape: "g-move", items: ["Video editing and grading", "2D and 3D animation", "Interface motion", "Social cut-downs"] },
];

export default function Capabilities() {
  const [g, setG] = useState(0);
  const ref = useMotion<HTMLElement>((el) => {
    el.querySelectorAll<HTMLElement>(".cap-row > div").forEach((row, i) => {
      gsap.fromTo(row, { xPercent: i % 2 ? -34 : 0 }, { xPercent: i % 2 ? 0 : -34, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 } });
    });
    const skew = gsap.quickTo(el.querySelectorAll(".cap-row"), "skewX", { duration: 0.5, ease: "power3" });
    const st = ScrollTrigger.create({ trigger: el, start: "top bottom", end: "bottom top", onUpdate: (s) => skew(gsap.utils.clamp(-9, 9, s.getVelocity() / -260)) });
    const stop = () => skew(0);
    ScrollTrigger.addEventListener("scrollEnd", stop);
    return () => {
      st.kill();
      ScrollTrigger.removeEventListener("scrollEnd", stop);
    };
  });

  return (
    <section ref={ref} className="cap section on-patina" aria-label="Creative capabilities">
      <div className="wrap">
        <p className="eyebrow">Creative capabilities</p>
        <Title text="One table. *Many instruments.*" className="d2 mt-4" />
      </div>
      <div className="cap-rows" aria-hidden>
        {ROWS.map((r, i) => (
          <div className={`cap-row ${i === 1 ? "is-serif" : ""}`} key={i}>
            <div>
              {[...r, ...r].map((w, k) => <span key={k}>{w}<b /></span>)}
            </div>
          </div>
        ))}
      </div>
      <div className="wrap cap-panel">
        <div className={`cap-shape ${GROUPS[g].shape}`} aria-hidden>
          {Array.from({ length: 9 }, (_, i) => <i key={i} style={{ "--i": i } as React.CSSProperties} />)}
        </div>
        <div>
          <div className="cap-tabs" role="tablist" aria-label="Capability groups">
            {GROUPS.map((x, i) => (
              <button key={x.name} role="tab" aria-selected={g === i} onClick={() => setG(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setG(i)}>{x.name}</button>
            ))}
          </div>
          <ul key={g} className="cap-list">
            {GROUPS[g].items.map((it, i) => <li key={it} style={{ "--i": i } as React.CSSProperties}><span className="mono">0{i + 1}</span>{it}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
