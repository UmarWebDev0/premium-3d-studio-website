import { useState } from "react";
import { gsap } from "../../lib/motion";
import { useMotion } from "../../lib/hooks";
import { Title } from "../../components/ui";

const REASONS = [
  ["Designed for you", "No recycled themes dressed up as strategy. The visual idea starts from your product and your audience."],
  ["One team, three crafts", "Website, code and film are directed together, so nothing gets lost between suppliers."],
  ["Honest by default", "Clear scope, visible progress and no invented numbers. If something is a concept, we say so."],
  ["Built to hand over", "Documented code, editable content and training. You are never locked in."],
];

export default function WhyUs() {
  const [split, setSplit] = useState(52);
  const ref = useMotion<HTMLElement>((el) => {
    gsap.from(el.querySelectorAll(".why-fold"), {
      rotateX: -92,
      opacity: 0.2,
      transformOrigin: "50% 0%",
      transformPerspective: 900,
      ease: "none",
      stagger: 0.5,
      scrollTrigger: { trigger: el.querySelector(".why-list"), start: "top 85%", end: "bottom 80%", scrub: 0.6 },
    });
    const proxy = { v: 96 };
    gsap.to(proxy, {
      v: 48,
      duration: 1.8,
      ease: "power3.inOut",
      onUpdate: () => setSplit(proxy.v),
      scrollTrigger: { trigger: el.querySelector(".compare"), start: "top 65%", once: true },
    });
  });

  return (
    <section ref={ref} className="why section on-bone" aria-label="Why choose us">
      <div className="wrap">
        <p className="eyebrow">Why choose us</p>
        <Title text="The difference is *in the details.*" className="d2 mt-4" />
        <p className="lead mt-6">Drag the handle to compare a generic layout with an art-directed one, using the same content.</p>

        <div className="compare" style={{ "--split": `${split}%` } as React.CSSProperties}>
          <div className="cmp cmp-craft">
            <div className="cc-nav"><b>atelier—nine</b><span>Menu</span></div>
            <p className="cc-title">Bread worth <em className="serif">waking for.</em></p>
            <div className="cc-loaf" />
            <div className="cc-sun" />
            <span className="cc-btn">Reserve a loaf ↗</span>
          </div>
          <div className="cmp cmp-template" aria-hidden>
            <div className="ct-nav"><b>LOGO</b><span>Home · About · Services · Contact</span></div>
            <div className="ct-hero"><b>Welcome to our website</b><span>We offer the best quality products and services.</span><i>Learn more</i></div>
            <div className="ct-cards"><div /><div /><div /></div>
          </div>
          <span className="cmp-label l mono">Template</span>
          <span className="cmp-label r mono">Art-directed demo</span>
          <div className="cmp-handle" aria-hidden><i>↔</i></div>
          <input type="range" min={2} max={98} value={split} onChange={(e) => setSplit(+e.target.value)} aria-label="Compare template and art-directed design" />
        </div>

        <ol className="why-list">
          {REASONS.map(([t, d], i) => (
            <li className="why-fold" key={t}>
              <span className="serif">{["i", "ii", "iii", "iv"][i]}.</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
