import PageHero from "../components/PageHero";
import { Title } from "../components/ui";
import { gsap } from "../lib/motion";
import { useMotion } from "../lib/hooks";
import { FinalCta, Testimonials } from "../sections/home/Closing";

const PHILOSOPHY = [
  ["Idea before effects", "Motion and 3D have to explain something. If an effect can be removed without loss, we remove it.", "on-bone"],
  ["Craft is respect", "Careful type, spacing and timing tell visitors their attention matters.", "on-ember"],
  ["Fast is part of beautiful", "A stunning page that stutters is unfinished. We design for average phones and slow connections.", "on-patina"],
  ["Tell the truth", "No invented awards, results or testimonials. Trust is the most premium material we have.", "on-plum"],
];

const Crafts = () => (
  <svg viewBox="0 0 400 400" className="crafts">
    {[["WEB", "#ff5c2f", 0], ["CODE", "#c9a46a", 120], ["MOTION", "#86bba8", 240]].map(([name, c, a]) => (
      <g key={name} className="orbit" style={{ transform: `rotate(${a}deg)` }}>
        <circle cx="200" cy="138" r="104" fill={c as string} fillOpacity=".16" stroke={c as string} strokeWidth="1.5" />
        <text x="200" y="76" textAnchor="middle" fill={c as string} fontSize="13" letterSpacing="4" style={{ fontFamily: "var(--font-mono)" }}>{name}</text>
      </g>
    ))}
    <path d="M178 182h16l8 30 8-30h16l-19 46h-10Z" fill="#f1e9dc" />
  </svg>
);

export default function About() {
  const ref = useMotion<HTMLDivElement>((el) => {
    const panels = gsap.utils.toArray<HTMLElement>(".phil", el);
    panels.forEach((p, i) => {
      if (panels[i + 1]) gsap.to(p.firstElementChild, { scale: 0.88, rotate: i % 2 ? 2.5 : -2.5, opacity: 0.5, ease: "none", scrollTrigger: { trigger: panels[i + 1], start: "top bottom", end: "top 20%", scrub: true } });
    });
    gsap.fromTo(el.querySelector(".vision-text"), { backgroundSize: "0% 100%" }, { backgroundSize: "100% 100%", ease: "none", scrollTrigger: { trigger: el.querySelector(".vision-text"), start: "top 80%", end: "bottom 45%", scrub: true } });
  });
  return (
    <div ref={ref}>
      <PageHero eyebrow="About us" title="A studio for brands that *refuse to look default.*" text="Vermeil is a creative digital studio bringing web development, creative code and motion design under one direction." art={<Crafts />} />

      <section className="section on-bone">
        <div className="wrap">
          <p className="eyebrow">Our vision</p>
          <p className="vision-text">A web where small and ambitious brands can feel as considered as the best in the world — because craft, not budget theatre, is what people notice.</p>
          <div className="about-cols">
            <div>
              <h3 className="d3">The name</h3>
              <p>Vermeil is silver with a layer of gold: solid underneath, refined on top. It is how we like to build. Sound engineering first, then the finish that makes it memorable.</p>
            </div>
            <div>
              <h3 className="d3">How we collaborate</h3>
              <p>Short feedback loops, plain language and working previews. You see the real thing early, not a slideshow about it.</p>
            </div>
            <div>
              <h3 className="d3">Who we fit</h3>
              <p>Founders, product brands, cultural organisations and teams who want their digital presence to feel deliberately made.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section on-ink">
        <div className="wrap">
          <p className="eyebrow">Philosophy</p>
          <Title text="Four things we *won't trade.*" className="d2 mt-4 mb-14" />
          {PHILOSOPHY.map(([t, d, theme], i) => (
            <div className="phil" key={t} style={{ "--i": i } as React.CSSProperties}>
              <div className={`phil-card ${theme}`}>
                <span className="serif">0{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Testimonials />
      <FinalCta title="Come and *build with us.*" />
    </div>
  );
}
