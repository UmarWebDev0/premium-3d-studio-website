import type { ReactNode } from "react";
import { gsap } from "../lib/motion";
import { useMotion } from "../lib/hooks";
import { Title } from "./ui";
import { cn } from "../utils/cn";

/** Shared opening for inner pages; each page passes its own art. */
export default function PageHero({ eyebrow, title, text, art, children, theme = "on-ink" }: { eyebrow: string; title: string; text: string; art?: ReactNode; children?: ReactNode; theme?: string }) {
  const ref = useMotion<HTMLElement>((el) => {
    gsap.from(el.querySelectorAll(".ph-in"), { y: 30, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.12, delay: 0.35 });
    const art = el.querySelector(".ph-art");
    if (art) {
      gsap.from(art, { scale: 0.75, rotate: -14, opacity: 0, duration: 1.6, ease: "expo.out", delay: 0.2 });
      gsap.to(art, { yPercent: 22, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } });
    }
  });
  return (
    <header ref={ref} className={cn("phero grain", theme)}>
      <div className={cn("wrap phero-grid", !art && "no-art")}>
        <div className="phero-copy">
          <p className="eyebrow ph-in">{eyebrow}</p>
          <Title as="h1" text={title} className="phero-title" delay={0.25} />
          <p className="lead ph-in">{text}</p>
          {children && <div className="ph-in">{children}</div>}
        </div>
        {art && <div className="ph-art" aria-hidden>{art}</div>}
      </div>
    </header>
  );
}
