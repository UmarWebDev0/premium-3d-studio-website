import { useState } from "react";
import { STAGES } from "../content/process";
import PageHero from "../components/PageHero";
import { gsap, ScrollTrigger, scrollToEl } from "../lib/motion";
import { useMotion } from "../lib/hooks";
import { Faq, FinalCta } from "../sections/home/Closing";

const YOU = ["Share goals, constraints and existing material.", "Confirm priorities and sign off the scope.", "React to art direction and prototypes.", "Check staging previews and provide content.", "Try it on your own devices and flag anything odd.", "Approve launch and join the handover session."];

/** Each stage has its own diagram that draws as it enters. */
const Diagram = ({ i }: { i: number }) => (
  <svg viewBox="0 0 300 220" className="pdia" aria-hidden>
    {i === 0 && <>{[[60, 60], [240, 50], [80, 175], [225, 165], [150, 30]].map(([x, y]) => <g key={x}><path pathLength={1} d={`M150 110 L${x} ${y}`} /><circle cx={x} cy={y} r="12" /></g>)}<circle cx="150" cy="110" r="30" className="f" /></>}
    {i === 1 && <><path pathLength={1} d="M150 20v40M60 100V60h180v40M150 60v40" /><rect x="115" y="0" width="70" height="30" rx="6" className="f" />{[25, 115, 205].map((x) => <rect key={x} x={x} y="100" width="70" height="36" rx="6" />)}<path pathLength={1} d="M60 136v40M150 136v60M240 136v30" /></>}
    {i === 2 && <><rect x="30" y="20" width="240" height="180" rx="12" /><path pathLength={1} d="M30 55h240M50 80h110M50 100h80M50 130h90v40H50ZM175 80h75v100h-75Z" /><circle cx="212" cy="125" r="24" className="f" /><path pathLength={1} d="M20 200 C 90 190 150 30 280 20" strokeDasharray="1" /></>}
    {i === 3 && <><path pathLength={1} d="M90 60 40 110l50 50M210 60l50 50-50 50M175 35l-50 150" /><rect x="135" y="95" width="30" height="30" className="f" transform="rotate(45 150 110)" /></>}
    {i === 4 && <><rect x="20" y="40" width="160" height="110" rx="8" /><rect x="196" y="70" width="44" height="90" rx="8" /><rect x="252" y="95" width="32" height="65" rx="6" /><path pathLength={1} d="M60 95l28 28 52-56" className="hot" /><path pathLength={1} d="M20 185h264" /></>}
    {i === 5 && <><path pathLength={1} d="M150 160V30M120 62l30-34 30 34" className="hot" /><path pathLength={1} d="M40 130v60h220v-60" /><circle cx="150" cy="190" r="14" className="f" />{[60, 100, 200, 240].map((x, k) => <circle key={x} cx={x} cy={50 + (k % 2) * 40} r="5" className="f" />)}</>}
  </svg>
);

export default function Process() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const ref = useMotion<HTMLDivElement>((el) => {
    gsap.fromTo(el.querySelector(".tl-line i"), { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: el.querySelector(".tl"), start: "top 55%", end: "bottom 55%", scrub: true } });
    gsap.utils.toArray<HTMLElement>(".tl-item", el).forEach((item, i) => {
      gsap.from(item.querySelectorAll(".pdia [pathLength]"), { strokeDashoffset: 1, strokeDasharray: 1, duration: 1.6, ease: "power2.inOut", stagger: 0.1, scrollTrigger: { trigger: item, start: "top 70%" } });
      gsap.from(item.querySelector(".tl-card"), { x: i % 2 ? 90 : -90, rotateY: i % 2 ? -18 : 18, opacity: 0, transformPerspective: 1100, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: item, start: "top 78%" } });
    });
  });
  const tabs = useMotion<HTMLElement>(() => {
    STAGES.forEach((s, i) => {
      ScrollTrigger.create({ trigger: document.getElementById(`stage-${s.id}`), start: "top 55%", end: "bottom 55%", onToggle: (t) => t.isActive && setActive(i) });
    });
  });

  return (
    <div ref={ref}>
      <PageHero eyebrow="Our process" title="From first question to *live and handed over.*" text="Six stages with clear outputs. Select any stage to jump to it, and open it to see what we need from you." />
      <nav ref={tabs} className="tl-tabs on-ink" aria-label="Process stages">
        <div className="wrap">
          {STAGES.map((s, i) => (
            <button key={s.id} aria-current={active === i ? "step" : undefined} onClick={() => { setActive(i); scrollToEl(document.getElementById(`stage-${s.id}`), -170); }}>
              <span className="mono">0{i + 1}</span> {s.name}
            </button>
          ))}
        </div>
      </nav>
      <section className="section on-ink">
        <div className="wrap tl">
          <div className="tl-line" aria-hidden><i /></div>
          {STAGES.map((s, i) => (
            <div className={`tl-item ${active === i ? "is-on" : ""}`} id={`stage-${s.id}`} key={s.id}>
              <span className="tl-node" aria-hidden>{i + 1}</span>
              <div className="tl-card glass">
                <p className="serif text-ember text-3xl">{s.verb}.</p>
                <h2 className="d3 mt-1">{s.name}</h2>
                <p className="mt-4 opacity-80">{s.text}</p>
                <div className="flex flex-wrap gap-2 mt-5">{s.outputs.map((o) => <span className="chip" key={o}>{o}</span>)}</div>
                <button className="tlink mt-6" aria-expanded={open === i} onClick={() => { setOpen(open === i ? null : i); requestAnimationFrame(() => ScrollTrigger.refresh()); }}>
                  {open === i ? "Hide your part −" : "Your part +"}
                </button>
                {open === i && <p className="tl-you">{YOU[i]}</p>}
              </div>
              <div className="tl-art"><Diagram i={i} /></div>
            </div>
          ))}
        </div>
      </section>
      <Faq />
      <FinalCta title="Ready for *stage one?*" />
    </div>
  );
}
