import { PROJECTS } from "../../content/projects";
import ProjectCard from "../../components/ProjectCard";
import { Button, Title } from "../../components/ui";
import { gsap, ScrollTrigger } from "../../lib/motion";
import { useMotion } from "../../lib/hooks";

export default function SelectedWork() {
  const ref = useMotion<HTMLElement>((el) => {
    const mm = gsap.matchMedia();
    const track = el.querySelector<HTMLElement>(".hgal-track")!;
    mm.add("(min-width: 1024px) and (min-height: 641px)", () => {
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const size = () => (el.style.height = `${distance() + window.innerHeight}px`);
      size();
      ScrollTrigger.addEventListener("refreshInit", size);
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true },
      });
      gsap.to(el.querySelector(".hgal-progress i"), { scaleX: 1, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: true } });
      el.querySelectorAll(".pcard").forEach((card) => {
        const media = card.querySelector(".pcard-media");
        gsap.fromTo(media, { clipPath: "inset(18% 30% 18% 0% round 30px)" }, { clipPath: "inset(0% 0% 0% 0% round 30px)", ease: "none", scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 100%", end: "left 45%", scrub: true } });
        gsap.fromTo(card.querySelector(".mock-window"), { xPercent: 14 }, { xPercent: -5, ease: "none", scrollTrigger: { trigger: card, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
      });
      return () => {
        ScrollTrigger.removeEventListener("refreshInit", size);
        el.style.height = "";
      };
    });
    mm.add("(max-width: 1023px)", () => {
      el.querySelectorAll(".pcard-media").forEach((m) => {
        gsap.from(m, { clipPath: "inset(30% 12% 30% 12% round 30px)", duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: el.querySelector(".hgal-track"), start: "top 80%" } });
      });
    });
  });

  return (
    <section ref={ref} className="hgal on-plum" aria-label="Selected work">
      <div className="hgal-stick">
        <div className="wrap hgal-head w-full">
          <div>
            <p className="eyebrow">Selected work</p>
            <Title text="Studio *concepts.*" className="d3 mt-3" />
          </div>
          <p className="max-w-[30em] text-sm opacity-70">Self-initiated demo studies that show how we think. Client projects will join them here as they are cleared for publishing.</p>
        </div>
        <div className="hgal-track" data-lenis-prevent-touch>
          {PROJECTS.slice(0, 4).map((p, i) => <ProjectCard key={p.slug} p={p} index={i} />)}
          <div className="hgal-end">
            <p className="d3">There's more <em className="serif text-ember">in the archive.</em></p>
            <Button to="/work">View all work</Button>
          </div>
        </div>
        <div className="wrap w-full"><div className="hgal-progress" aria-hidden><i /></div></div>
      </div>
    </section>
  );
}
