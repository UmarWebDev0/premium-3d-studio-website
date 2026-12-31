import { Link } from "../lib/router";
import { NAV, SITE } from "../content/site";
import { SERVICES } from "../content/services";
import { gsap, scrollToEl } from "../lib/motion";
import { useMotion } from "../lib/hooks";

export default function Footer() {
  const ref = useMotion<HTMLElement>((el) => {
    gsap.from(el.querySelectorAll(".foot-word span"), {
      yPercent: 100,
      stagger: 0.06,
      ease: "power3.out",
      scrollTrigger: { trigger: el.querySelector(".foot-word"), start: "top bottom", end: "bottom bottom", scrub: 1 },
    });
  });

  return (
    <footer className="footer on-ink" ref={ref}>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <p className="d3">Have something <em className="serif text-ember">worth building?</em></p>
            <Link to="/contact" className="tlink mt-6">Tell us about it →</Link>
          </div>
          <nav aria-label="Footer">
            <p className="eyebrow">Studio</p>
            {NAV.map((n) => <Link key={n.to} to={n.to}>{n.label}</Link>)}
          </nav>
          <nav aria-label="Services">
            <p className="eyebrow">Services</p>
            {SERVICES.map((s) => <Link key={s.id} to={`/services/${s.id}`}>{s.short}</Link>)}
          </nav>
          <div className="foot-contact">
            <p className="eyebrow">Contact</p>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <span>{SITE.location}</span>
            <p className="mono mt-4 opacity-60">
              {SITE.socials.map((s) => (s.url ? <a key={s.label} href={s.url} target="_blank" rel="noreferrer">{s.label} </a> : null))}
              {SITE.socials.every((s) => !s.url) && "Social links coming soon"}
            </p>
          </div>
        </div>
        <div className="foot-word" aria-hidden>
          {SITE.name.split("").map((c, i) => <span key={i}>{c}</span>)}
        </div>
        <div className="foot-base mono">
          <span>© {new Date().getFullYear()} {SITE.name} {SITE.descriptor}</span>
          <button onClick={() => scrollToEl(document.body, 0)}>Back to top ↑</button>
        </div>
      </div>
    </footer>
  );
}
