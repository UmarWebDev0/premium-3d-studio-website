import { useEffect } from "react";
import { SERVICES, type Service } from "../content/services";
import { PROJECTS } from "../content/projects";
import PageHero from "../components/PageHero";
import ServiceVisual from "../visuals/ServiceVisuals";
import { Button, Title } from "../components/ui";
import { Link } from "../lib/router";
import { gsap, scrollToEl } from "../lib/motion";
import { useMotion, useTilt } from "../lib/hooks";
import { FinalCta } from "../sections/home/Closing";

const THEME: Record<string, string> = { wordpress: "on-bone", shopify: "on-patina", code: "on-ink", editing: "on-plum", animation: "on-bone" };

function Detail({ s }: { s: Service }) {
  const stage = useTilt<HTMLDivElement>();
  const ref = useMotion<HTMLElement>((el) => {
    gsap.from(el.querySelector(".sd-no"), { xPercent: -40, opacity: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 25%", scrub: true } });
    gsap.from(el.querySelector(".sd-stage"), { clipPath: "inset(16% 16% 16% 16% round 60px)", ease: "none", scrollTrigger: { trigger: el.querySelector(".sd-stage"), start: "top bottom", end: "top 30%", scrub: true } });
    gsap.from(el.querySelectorAll(".sd-step"), { rotateY: -70, opacity: 0, transformOrigin: "0 50%", transformPerspective: 900, duration: 1, ease: "power3.out", stagger: 0.15, scrollTrigger: { trigger: el.querySelector(".sd-steps"), start: "top 82%" } });
  });
  const related = PROJECTS.find((p) => p.category === s.id);
  return (
    <section ref={ref} id={`service-${s.id}`} className={`section sd ${THEME[s.id]}`} aria-label={s.title}>
      <div className="wrap">
        <span className="sd-no serif" aria-hidden>{s.no}</span>
        <div className="sd-top">
          <div>
            <p className="eyebrow">{s.short}</p>
            <Title text={s.title} className="d2 mt-4" />
          </div>
          <div>
            <p className="lead">{s.description}</p>
            <div className="mt-7 flex flex-wrap gap-4 items-center">
              <Button to={`/contact/${s.id}`} variant={s.id === "wordpress" || s.id === "animation" ? "dark" : "primary"}>{s.cta}</Button>
              {related && <Link to={`/work/${related.slug}`} className="tlink">See a concept study →</Link>}
            </div>
          </div>
        </div>
        <div ref={stage} className={`sd-stage scard scard-${s.id}`}>
          <div className="scard-light" />
          <div className="scard-stage"><ServiceVisual id={s.id} /></div>
        </div>
        <div className="sd-bottom">
          <div className="sd-steps">
            {s.stages.map(([t, d], i) => (
              <div className="sd-step" key={t}>
                <span className="mono">Step {i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
          <div className="sd-lists">
            <div>
              <p className="eyebrow">What's included</p>
              <ul>{s.details.map((d) => <li key={d}>{d}</li>)}</ul>
            </div>
            <div>
              <p className="eyebrow">You receive</p>
              <div className="flex flex-wrap gap-2 mt-4">{s.deliverables.map((d) => <span className="chip" key={d}>{d}</span>)}</div>
              <p className="eyebrow mt-8">Good fit for</p>
              <p className="mt-3 opacity-80">{s.goodFor}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Services({ focus }: { focus?: string }) {
  useEffect(() => {
    if (!focus) return;
    const t = window.setTimeout(() => scrollToEl(document.getElementById(`service-${focus}`), 0), 500);
    return () => window.clearTimeout(t);
  }, [focus]);
  return (
    <>
      <PageHero eyebrow="Services" title="Websites, stores and films, *made to belong together.*" text="Choose one craft or combine them. Either way, the same studio directs the result.">
        <div className="svc-index">
          {SERVICES.map((s) => (
            <button key={s.id} onClick={() => scrollToEl(document.getElementById(`service-${s.id}`), 0)}>
              <span className="mono">{s.no}</span>{s.short}<i>↓</i>
            </button>
          ))}
        </div>
      </PageHero>
      {SERVICES.map((s) => <Detail s={s} key={s.id} />)}
      <FinalCta title="Not sure which one *you need?*" />
    </>
  );
}
