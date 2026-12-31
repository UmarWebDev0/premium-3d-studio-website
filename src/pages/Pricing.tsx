import { useState } from "react";
import PageHero from "../components/PageHero";
import { Button, Title } from "../components/ui";
import { SERVICES, type ServiceId } from "../content/services";
import { gsap } from "../lib/motion";
import { useMotion } from "../lib/hooks";
import { Faq, FAQS, FinalCta } from "../sections/home/Closing";

const PACKS: { name: string; tag: string; theme: string; services: ServiceId[]; items: string[] }[] = [
  { name: "Launch", tag: "A focused presence, done properly.", theme: "on-bone", services: ["wordpress"], items: ["Art direction for one brand", "Compact page set", "WordPress or Shopify theme", "Responsive build and testing", "Handover guide"] },
  { name: "Growth", tag: "A custom site or store built to expand.", theme: "on-ember", services: ["shopify", "code"], items: ["Strategy and sitemap workshop", "Custom design system", "CMS or commerce build", "Purposeful interface motion", "Performance and accessibility pass", "Editor training"] },
  { name: "Flagship", tag: "Web, code and film as one launch.", theme: "on-patina", services: ["code", "editing", "animation"], items: ["Campaign-level creative direction", "Custom front-end with 3D or scroll storytelling", "Launch film or animation", "Social cut-downs", "Priority review rounds", "Launch support plan"] },
];

export default function Pricing() {
  const [picked, setPicked] = useState<ServiceId[]>([]);
  const ref = useMotion<HTMLDivElement>((el) => {
    gsap.from(el.querySelectorAll(".pack"), { y: 140, rotateZ: (i) => [-8, 0, 8][i], x: (i) => [90, 0, -90][i], transformOrigin: "50% 100%", ease: "none", scrollTrigger: { trigger: el.querySelector(".packs"), start: "top bottom", end: "top 30%", scrub: 0.8 } });
  });
  const toggle = (id: ServiceId) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  return (
    <div ref={ref}>
      <PageHero eyebrow="Pricing" title="Clear scope. *Custom quote.*" text="Every project is quoted on what it actually needs. These packages show typical shapes and inclusions, not fixed prices." />
      <section className="section on-ink !pt-4">
        <div className="wrap packs">
          {PACKS.map((p, i) => (
            <article className={`pack ${p.theme}`} key={p.name}>
              <div className={`pack-art a${i}`} aria-hidden>{Array.from({ length: i + 2 }, (_, k) => <i key={k} style={{ "--k": k } as React.CSSProperties} />)}</div>
              <h2>{p.name}</h2>
              <p className="pack-tag serif">{p.tag}</p>
              <p className="pack-price">Custom quote</p>
              <ul>{p.items.map((it) => <li key={it}>{it}</li>)}</ul>
              <Button to={`/contact/${p.services.join("+")}`} variant={p.theme === "on-patina" ? "primary" : "dark"}>Request {p.name} quote</Button>
            </article>
          ))}
        </div>
      </section>

      <section className="section on-bone">
        <div className="wrap builder">
          <div>
            <p className="eyebrow">Build your own</p>
            <Title text="Compose a *custom scope.*" className="d2 mt-4" />
            <p className="lead mt-6">Pick the crafts you need. We carry your selection into the enquiry form.</p>
          </div>
          <div>
            <div className="builder-list">
              {SERVICES.map((s) => (
                <button key={s.id} aria-pressed={picked.includes(s.id)} onClick={() => toggle(s.id)}>
                  <span className="mono">{s.no}</span><b>{s.title}</b><i aria-hidden />
                </button>
              ))}
            </div>
            <div className="builder-foot">
              <div className="builder-meter" aria-hidden>{SERVICES.map((s) => <span key={s.id} className={picked.includes(s.id) ? "is-on" : ""} />)}</div>
              <p aria-live="polite">{picked.length ? `${picked.length} selected · custom quote` : "Nothing selected yet"}</p>
              <Button to={picked.length ? `/contact/${picked.join("+")}` : "/contact"} variant="dark">Request quote</Button>
            </div>
          </div>
        </div>
      </section>
      <Faq items={[FAQS[0], FAQS[1], FAQS[5]]} />
      <FinalCta />
    </div>
  );
}
