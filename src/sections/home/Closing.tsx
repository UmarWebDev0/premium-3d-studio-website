import { useState } from "react";
import { gsap, ScrollTrigger, finePointer, reducedMotion } from "../../lib/motion";
import { useMotion } from "../../lib/hooks";
import { Button, Title } from "../../components/ui";

export function Testimonials() {
  const ref = useMotion<HTMLElement>((el) => {
    gsap.from(el.querySelectorAll(".tq path"), { strokeDashoffset: 1, duration: 2, ease: "power2.inOut", stagger: 0.2, scrollTrigger: { trigger: el, start: "top 70%" } });
    gsap.from(el.querySelector(".tq-body"), { clipPath: "inset(0 100% 0 0)", duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: el, start: "top 65%" } });
  });
  return (
    <section ref={ref} className="section on-plum" aria-label="Testimonials">
      <div className="wrap tq-wrap">
        <svg className="tq" viewBox="0 0 160 110" aria-hidden>
          <path pathLength={1} d="M62 8C30 20 10 45 10 72a27 27 0 1 0 27-27c-3 0-6 0-8 1 5-14 17-25 36-32Z" />
          <path pathLength={1} d="M148 8c-32 12-52 37-52 64a27 27 0 1 0 27-27c-3 0-6 0-8 1 5-14 17-25 36-32Z" />
        </svg>
        <div className="tq-body">
          <p className="eyebrow">Client words</p>
          <p className="d3 mt-4">This space is being kept for <em className="serif text-ember">real voices.</em></p>
          <p className="lead mt-5">We publish testimonials only when actual clients give them, in their own words and with their permission.</p>
        </div>
      </div>
    </section>
  );
}

export const FAQS = [
  ["How much does a project cost?", "It depends on scope. After a short discovery conversation you receive a written custom quote with clear inclusions. We don't publish invented fixed prices."],
  ["How long does it take?", "Timelines follow scope, content readiness and feedback speed. We propose milestones with your quote so you can see the path before you commit."],
  ["WordPress, Shopify or custom code?", "WordPress suits content-led sites, Shopify suits product stores, custom code suits distinctive experiences. We recommend the simplest option that meets your goals."],
  ["Can you work with our existing brand?", "Yes. We extend your identity into digital and motion, and flag anything that needs adapting for screens."],
  ["Will motion slow down the website?", "It shouldn't. We set performance budgets, pause off-screen animation and provide reduced-motion alternatives."],
  ["What happens after launch?", "You get handover notes and training. Ongoing care or new content can be scoped as a separate agreement."],
];

export function Faq({ items = FAQS }: { items?: string[][] }) {
  const [open, setOpen] = useState(0);
  const ref = useMotion<HTMLElement>((el) => {
    el.querySelectorAll(".faq-item").forEach((item, i) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: item, start: "top 92%" } });
      tl.from(item.querySelector(".faq-rule"), { scaleX: 0, duration: 1, ease: "expo.inOut" }).from(item.querySelector("button"), { x: i % 2 ? 60 : -60, opacity: 0, duration: 0.8, ease: "power3.out" }, 0.25);
    });
  });
  return (
    <section ref={ref} className="section on-bone" aria-label="Frequently asked questions">
      <div className="wrap faq">
        <div className="faq-side">
          <p className="eyebrow">FAQ</p>
          <Title text="Good questions, *straight answers.*" className="d3 mt-4" />
          <p className="faq-big serif" aria-hidden key={open}>{String(Math.max(open, 0) + 1).padStart(2, "0")}</p>
        </div>
        <div>
          {items.map(([q, a], i) => (
            <div className={`faq-item ${open === i ? "is-open" : ""}`} key={q}>
              <i className="faq-rule" />
              <h3>
                <button id={`faq-b${i}`} aria-expanded={open === i} aria-controls={`faq-p${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
                  {q}<span aria-hidden />
                </button>
              </h3>
              <div className="faq-a" id={`faq-p${i}`} role="region" aria-labelledby={`faq-b${i}`} inert={open !== i} onTransitionEnd={() => ScrollTrigger.refresh()}>
                <div><p>{a}</p></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta({ title = "Let's make something *that moves.*" }: { title?: string }) {
  const ref = useMotion<HTMLElement>((el) => {
    gsap.fromTo(el.querySelector(".cta-iris"), { clipPath: "circle(8% at 50% 60%)" }, { clipPath: "circle(125% at 50% 60%)", ease: "none", scrollTrigger: { trigger: el, start: "top 90%", end: "top 15%", scrub: true } });
    gsap.from(el.querySelectorAll(".cta-ring"), { scale: 0.3, rotate: -120, ease: "none", stagger: 0.1, scrollTrigger: { trigger: el, start: "top bottom", end: "bottom bottom", scrub: 1 } });
  });
  const magnet = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!finePointer() || reducedMotion()) return;
    const r = e.currentTarget.getBoundingClientRect();
    gsap.to(e.currentTarget.firstElementChild, { x: (e.clientX - r.left - r.width / 2) * 0.3, y: (e.clientY - r.top - r.height / 2) * 0.45, duration: 0.4 });
  };
  return (
    <section ref={ref} className="cta on-ink" aria-label="Start a project">
      <div className="cta-iris on-ember">
        <i className="cta-ring r1" aria-hidden /><i className="cta-ring r2" aria-hidden /><i className="cta-ring r3" aria-hidden />
        <div className="wrap cta-inner">
          <p className="eyebrow">Start a project</p>
          <Title text={title} className="d1" />
          <div className="magnet" onPointerMove={magnet} onPointerLeave={(e) => gsap.to(e.currentTarget.firstElementChild, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1,0.4)" })}>
            <div><Button to="/contact" variant="dark">Tell us about your project</Button></div>
          </div>
        </div>
      </div>
    </section>
  );
}
