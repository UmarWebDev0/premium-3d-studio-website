import { useEffect, useRef, useState } from "react";
import { createHeroScene, STAGE_STOPS } from "../../three/heroScene";
import { gsap, ScrollTrigger, reducedMotion, scrollToEl } from "../../lib/motion";
import { Button, Words } from "../../components/ui";
import { Link } from "../../lib/router";
import { onIntroDone } from "../../components/Preloader";

const CHAPTERS = [
  { no: "01", name: "Web", title: "Websites, assembled *with intent.*", text: "Every slab has a place. Content, commerce and interface lock into one coherent system on every screen.", to: "/services", cta: "Web services" },
  { no: "02", name: "Code", title: "Architecture you *can build on.*", text: "Behind the surface: layered, documented front-end code that stays fast and is ready for what comes next.", to: "/process", cta: "How we build" },
  { no: "03", name: "Motion", title: "Stories that *refuse* to sit still.", text: "Editing and animation that give the same brand a rhythm, from a six-second loop to a full film.", to: "/work", cta: "See concept work" },
];

/* visibility windows [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd] in hero progress */
const WINDOWS: [number, number, number, number][] = [
  [-1, -0.5, 0.05, 0.12],
  [0.15, 0.22, 0.31, 0.37],
  [0.39, 0.46, 0.55, 0.61],
  [0.63, 0.7, 0.8, 0.85],
  [0.87, 0.93, 2, 3],
];

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);
  const reduced = reducedMotion();

  useEffect(() => {
    const el = root.current!;
    let scene: ReturnType<typeof createHeroScene> | null = null;
    let cancelled = false;
    let offIntro = () => {};
    let progress = 0;

    const boot = async () => {
      // make sure canvas textures use the brand fonts
      await Promise.race([
        Promise.all(["600 40px Bricolage", "italic 40px 'Instrument Serif'", "20px 'Plex Mono'", "600 20px Manrope"].map((f) => document.fonts.load(f))),
        new Promise((r) => setTimeout(r, 1200)),
      ]);
      if (cancelled) return;
      try {
        scene = createHeroScene(canvas.current!, { reduced });
        scene.setProgress(progress);
        offIntro = onIntroDone(() => scene?.enter());
      } catch (err) {
        console.warn("WebGL unavailable, using fallback visual.", err);
        setFailed(true);
      }
    };
    boot();

    const io = new IntersectionObserver(([e]) => scene?.setActive(e.isIntersecting));
    io.observe(el);

    const move = (e: PointerEvent) => scene?.setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    // touch devices: tilt follows the finger for a mobile-specific response
    window.addEventListener("pointermove", move, { passive: true });

    const ctx = gsap.context(() => {
      if (reduced) return;
      const panels = gsap.utils.toArray<HTMLElement>("[data-chapter]");
      const rail = gsap.utils.toArray<HTMLElement>("[data-rail]");
      const hint = el.querySelector<HTMLElement>(".hero-hint")!;
      const apply = (p: number) => {
        panels.forEach((panel, i) => {
          const [a, b, c, d] = WINDOWS[i];
          const inn = gsap.utils.clamp(0, 1, (p - a) / (b - a));
          const out = gsap.utils.clamp(0, 1, (p - c) / (d - c));
          const o = inn * (1 - out);
          panel.style.opacity = String(o);
          panel.style.visibility = o < 0.01 ? "hidden" : "visible";
          panel.style.setProperty("--shift", String((1 - inn) - out));
        });
        rail.forEach((r, i) => {
          const start = STAGE_STOPS[i][0];
          const end = STAGE_STOPS[i + 1][0];
          r.style.setProperty("--fill", String(gsap.utils.clamp(0, 1, (p - start) / (end - start))));
          r.classList.toggle("is-on", p >= start && p < end);
        });
        hint.style.opacity = String(1 - gsap.utils.clamp(0, 1, p * 20));
        el.style.setProperty("--p", p.toFixed(4));
        const stage = p < 0.14 ? 0 : p < 0.38 ? 1 : p < 0.62 ? 2 : p < 0.86 ? 3 : 4;
        el.dataset.stage = String(stage);
      };
      apply(0);
      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          progress = self.progress;
          scene?.setProgress(progress);
          apply(progress);
        },
      });
    }, el);

    return () => {
      cancelled = true;
      offIntro();
      io.disconnect();
      window.removeEventListener("pointermove", move);
      ctx.revert();
      scene?.dispose();
    };
  }, [reduced]);

  // headline entrance
  useEffect(() => {
    if (reduced) return;
    const el = root.current!;
    const q = gsap.utils.selector(el);
    gsap.set(q(".hero-title .split-inner"), { yPercent: 118, rotate: 6 });
    gsap.set(q(".hero-fade"), { autoAlpha: 0, y: 28 });
    const off = onIntroDone(() => {
      gsap.to(q(".hero-title .split-inner"), { yPercent: 0, rotate: 0, duration: 1.25, ease: "expo.out", stagger: 0.075, delay: 0.15 });
      gsap.to(q(".hero-fade"), { autoAlpha: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.12, delay: 0.7 });
    });
    return () => {
      off();
      gsap.killTweensOf(q(".hero-title .split-inner, .hero-fade"));
    };
  }, [reduced]);

  const jump = (stage: number) => {
    const el = root.current!;
    const p = STAGE_STOPS[stage][1] + 0.05;
    scrollToEl(el, p * (el.offsetHeight - window.innerHeight));
  };

  return (
    <section ref={root} className={`hero ${reduced ? "is-static" : ""}`} data-stage="0" aria-label="Introduction">
      <div className="hero-stick grain">
        <div className="hero-glow" aria-hidden />
        {failed ? (
          <div className="hero-fallback" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ "--i": i } as React.CSSProperties} />
            ))}
          </div>
        ) : (
          <canvas ref={canvas} className="hero-canvas" role="img" aria-label="A sculpture of metal slabs that reorganises into a website, a code structure and a film strip" />
        )}
        <div className="hero-veil" aria-hidden />

        <div className="hero-panel hero-intro" data-chapter>
          <p className="eyebrow hero-fade">Vermeil — Creative Digital Studio</p>
          <h1 className="hero-title" aria-label="We create digital experiences that move brands forward.">
            <span aria-hidden>
              <span className="hl"><Words text="We create digital" /></span>
              <span className="hl"><Words text="experiences that" /></span>
              <span className="hl"><Words text="*move* brands" /></span>
              <span className="hl"><Words text="forward." /></span>
            </span>
          </h1>
          <div className="hero-foot">
            <p className="hero-fade hero-sub">Web design and development, creative code and motion, crafted together by one studio.</p>
            <div className="hero-fade hero-ctas">
              <Button to="/contact">Start a project</Button>
              <Button to="/work" variant="ghost">Explore work</Button>
            </div>
          </div>
        </div>

        {!reduced &&
          CHAPTERS.map((c) => (
            <div className="hero-panel hero-chapter" data-chapter key={c.no} style={{ visibility: "hidden" }}>
              <p className="eyebrow">{c.no} — {c.name}</p>
              <h2>
                {c.title.split("*").map((part, i) => (i % 2 ? <em key={i} className="serif">{part}</em> : part))}
              </h2>
              <p className="hero-sub">{c.text}</p>
              <Link to={c.to} className="tlink">{c.cta} →</Link>
            </div>
          ))}

        {!reduced && (
          <div className="hero-panel hero-finale" data-chapter style={{ visibility: "hidden" }}>
            <p className="eyebrow">Web × Code × Motion</p>
            <h2>One studio.<br /><em className="serif">Three crafts.</em></h2>
          </div>
        )}

        {!reduced && (
          <div className="hero-rail hero-fade" aria-label="Hero chapters">
            {CHAPTERS.map((c, i) => (
              <button key={c.no} data-rail onClick={() => jump(i)}>
                <span><b>{c.no}</b> {c.name}</span>
                <i />
              </button>
            ))}
          </div>
        )}
        <div className="hero-hint mono" aria-hidden><span>Scroll to transform</span><i /></div>
      </div>
    </section>
  );
}
