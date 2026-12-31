import { useEffect, useRef, useState } from "react";
import { SERVICES } from "../../content/services";
import ServiceCard from "../../components/ServiceCard";
import { Button } from "../../components/ui";
import { gsap, ScrollTrigger } from "../../lib/motion";
import { useMotion } from "../../lib/hooks";
import { SectionHead } from "./Opening";

export default function ServicesDeck() {
  const rail = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const ref = useMotion<HTMLElement>((el) => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const items = gsap.utils.toArray<HTMLElement>(".deck-item", el);
      items.forEach((item, i) => {
        const card = item.firstElementChild;
        // each card arrives tilted and settles flat
        gsap.from(card, { rotateX: -14, scale: 0.9, transformPerspective: 1400, transformOrigin: "50% 0%", ease: "none", scrollTrigger: { trigger: item, start: "top bottom", end: "top 30%", scrub: true } });
        const next = items[i + 1];
        if (next) {
          gsap.to(item, { scale: 0.92 + i * 0.01, filter: "brightness(0.55)", ease: "none", scrollTrigger: { trigger: next, start: "top 85%", end: "top 15%", scrub: true } });
        }
      });
    });
    mm.add("(max-width: 1023px)", () => {
      gsap.from(el.querySelector(".deck"), { x: "30vw", ease: "power3.out", duration: 1.2, scrollTrigger: { trigger: el.querySelector(".deck"), start: "top 80%" } });
      ScrollTrigger.refresh();
    });
  });

  useEffect(() => {
    const el = rail.current!;
    const on = () => {
      const mid = el.scrollLeft + el.clientWidth / 2;
      const items = Array.from(el.children) as HTMLElement[];
      let best = 0;
      items.forEach((c, i) => {
        if (Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid) < Math.abs(items[best].offsetLeft + items[best].offsetWidth / 2 - mid)) best = i;
      });
      setActive(best);
    };
    el.addEventListener("scroll", on, { passive: true });
    return () => el.removeEventListener("scroll", on);
  }, []);

  const go = (i: number) => {
    const el = rail.current!;
    const c = el.children[i] as HTMLElement;
    el.scrollTo({ left: c.offsetLeft - (el.clientWidth - c.offsetWidth) / 2, behavior: "smooth" });
  };

  return (
    <section ref={ref} className="section on-ink services-home" aria-label="Services">
      <div className="wrap">
        <SectionHead eyebrow="Services" title="Five crafts, *five worlds.*" text="Each service has its own rhythm. Touch, drag and hover — these are working pieces, not pictures.">
          <Button to="/services" variant="ghost">All services</Button>
        </SectionHead>
        <div className="deck" ref={rail}>
          {SERVICES.map((s, i) => (
            <div className="deck-item" key={s.id} style={{ "--i": i } as React.CSSProperties}>
              <ServiceCard s={s} />
            </div>
          ))}
        </div>
        <div className="deck-dots">
          {SERVICES.map((s, i) => <button key={s.id} aria-label={`Show ${s.title}`} aria-current={i === active} onClick={() => go(i)} />)}
        </div>
      </div>
    </section>
  );
}
