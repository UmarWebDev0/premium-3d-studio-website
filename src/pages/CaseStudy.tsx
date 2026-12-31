import { PROJECTS } from "../content/projects";
import { SERVICES } from "../content/services";
import { DesktopArt, MobileArt, Mockup } from "../visuals/ProjectArt";
import { Button, Title } from "../components/ui";
import { Link } from "../lib/router";
import { gsap } from "../lib/motion";
import { useMotion, useTilt } from "../lib/hooks";
import ProjectCard from "../components/ProjectCard";

export default function CaseStudy({ slug }: { slug: string }) {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  const p = PROJECTS[i];
  const tilt = useTilt<HTMLDivElement>();
  const ref = useMotion<HTMLElement>((el) => {
    gsap.from(el.querySelector(".case-hero .mock"), { rotateX: 28, y: 90, scale: 0.86, transformPerspective: 1400, ease: "none", scrollTrigger: { trigger: el.querySelector(".case-hero"), start: "top 90%", end: "center 45%", scrub: 1 } });
    gsap.from(el.querySelectorAll(".case-screens > div"), { clipPath: "inset(100% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut", stagger: 0.18, scrollTrigger: { trigger: el.querySelector(".case-screens"), start: "top 75%" } });
    gsap.from(el.querySelectorAll(".swatches span"), { flexGrow: 0.01, duration: 1.2, ease: "expo.out", stagger: 0.1, scrollTrigger: { trigger: el.querySelector(".swatches"), start: "top 85%" } });
  }, [slug]);

  if (!p) return <NotFound />;
  const service = SERVICES.find((s) => s.id === p.category)!;
  const next = PROJECTS[(i + 1) % PROJECTS.length];

  return (
    <article ref={ref}>
      <header className="on-ink pt-36 pb-16">
        <div className="wrap">
          <Link to="/work" className="tlink">← All work</Link>
          <p className="eyebrow mt-8 !flex">{p.concept ? "Studio concept — not client work" : "Case study"}</p>
          <Title as="h1" text={`${p.title} *${p.accentWord}*`} className="d1 mt-5" delay={0.2} />
          <p className="lead mt-7">{p.summary}</p>
          <dl className="case-facts">
            <div><dt>Discipline</dt><dd>{service.title}</dd></div>
            <div><dt>Type</dt><dd>{p.concept ? "Self-initiated concept" : "Client project"}</dd></div>
            <div><dt>Visuals</dt><dd>{p.concept ? "Temporary demo artwork" : "Screenshots"}</dd></div>
            <div><dt>Results</dt><dd>{p.concept ? "None claimed" : "—"}</dd></div>
          </dl>
          <div className="case-hero mt-12">
            <div ref={tilt} className="pcard">
              <div className="pcard-media" style={{ "--tone": p.palette[1], "--tone2": p.palette[2] } as React.CSSProperties}>
                <div className="pcard-mask"><Mockup slug={p.slug} /></div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="section on-bone">
        <div className="wrap case-split">
          <div>
            <p className="eyebrow">The brief</p>
            <Title text={p.brief} className="d3 mt-5 !leading-[1.1]" />
          </div>
          <div>
            <p className="eyebrow">The challenge</p>
            <p className="lead mt-4 mb-10">{p.challenge}</p>
            <p className="eyebrow mb-4">The approach</p>
            <ol className="case-steps">
              {p.approach.map(([t, d], k) => (
                <li key={t}>
                  <span className="serif text-2xl">0{k + 1}</span>
                  <div><h3>{t}</h3><p className="opacity-75">{d}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section on-plum">
        <div className="wrap">
          <p className="eyebrow">Screens</p>
          <Title text="Desktop and *mobile.*" className="d2 mt-4 mb-12" />
          <div className="case-screens">
            <div><DesktopArt slug={p.slug} /></div>
            <div className="phone"><MobileArt slug={p.slug} /></div>
          </div>
        </div>
      </section>

      <section className="section on-ink">
        <div className="wrap">
          <div className="case-split">
            <div>
              <p className="eyebrow">Typography</p>
              <p className="text-[8rem] leading-none mt-4 font-display">A<span className="serif text-ember">a</span></p>
              <p className="opacity-75">{p.type}</p>
              <p className="eyebrow mt-10">Motion</p>
              <p className="opacity-75 mt-3">{p.motion}</p>
            </div>
            <div>
              <p className="eyebrow mb-5">Colour</p>
              <div className="swatches">
                {p.palette.map((c) => <span key={c} style={{ background: c }}><b>{c}</b></span>)}
              </div>
              <div className="mt-10"><Button to={`/contact/${p.category}`}>Start something like this</Button></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section on-bone">
        <div className="wrap case-next">
          <div>
            <p className="eyebrow">Next study</p>
            <Title text={`${next.title} *${next.accentWord}*`} className="d2 mt-4" />
          </div>
          <ProjectCard p={next} index={(i + 1) % PROJECTS.length} />
        </div>
      </section>
    </article>
  );
}

export function NotFound() {
  return (
    <section className="on-ink min-h-screen grid place-content-center justify-items-center text-center gap-6 gutter">
      <p className="eyebrow">404</p>
      <h1 className="d2">This page <em className="serif text-ember">wandered off.</em></h1>
      <Button to="/">Back home</Button>
    </section>
  );
}
