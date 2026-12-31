import { gsap } from "../../lib/motion";
import { useMotion } from "../../lib/hooks";
import { Button, Title } from "../../components/ui";

const STANDARDS = [
  ["Craft", "Every screen art-directed, none auto-filled."],
  ["Clarity", "Visitors understand what to do next."],
  ["Performance", "Motion budgets set for ordinary phones."],
  ["Access", "Keyboard, contrast and reduced-motion paths."],
];

export function Recognition() {
  const ref = useMotion<HTMLElement>((el) => {
    gsap.fromTo(
      el,
      { clipPath: "inset(0% 14% 0% 14% round 240px 240px 0px 0px)" },
      { clipPath: "inset(0% 0% 0% 0% round 0px 0px 0px 0px)", ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 12%", scrub: true } },
    );
    gsap.from(el.querySelectorAll(".rec-frame path"), {
      strokeDashoffset: 1,
      ease: "none",
      stagger: 0.15,
      scrollTrigger: { trigger: el.querySelector(".rec-grid"), start: "top 85%", end: "center 55%", scrub: 1 },
    });
    gsap.from(el.querySelectorAll(".rec-item > div"), {
      scale: 0.7,
      rotate: -6,
      opacity: 0,
      stagger: 0.12,
      ease: "back.out(1.6)",
      duration: 0.9,
      scrollTrigger: { trigger: el.querySelector(".rec-grid"), start: "top 75%" },
    });
  });
  return (
    <section ref={ref} className="rec on-bone" aria-labelledby="rec-h">
      <div className="wrap">
        <div className="rec-head">
          <p className="eyebrow" id="rec-h">Recognition & Awards</p>
          <p>We only list what has genuinely been earned, so this shelf starts empty. Until then, these are the standards we hold our work to.</p>
        </div>
        <ul className="rec-grid">
          {STANDARDS.map(([name, text], i) => (
            <li className="rec-item" key={name}>
              <svg className="rec-frame" viewBox="0 0 200 250" preserveAspectRatio="none" aria-hidden>
                <path pathLength={1} d="M1 249V100a99 99 0 0 1 198 0v149Z" />
              </svg>
              <div>
                <svg width="54" height="54" viewBox="0 0 54 54" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.3">
                  {i === 0 && <><path d="M27 3 51 27 27 51 3 27Z" /><path d="M27 14 40 27 27 40 14 27Z" fill="#ff5c2f" stroke="none" /></>}
                  {i === 1 && <><circle cx="27" cy="27" r="24" /><circle cx="27" cy="27" r="13" /><circle cx="27" cy="27" r="4" fill="#ff5c2f" stroke="none" /></>}
                  {i === 2 && <><path d="M5 40a24 24 0 1 1 44 0" /><path d="M27 32 41 17" stroke="#ff5c2f" strokeWidth="3" /><circle cx="27" cy="32" r="4" /></>}
                  {i === 3 && <><circle cx="27" cy="27" r="24" /><path d="M27 3a24 24 0 0 1 0 48Z" fill="#ff5c2f" stroke="none" /></>}
                </svg>
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const STATEMENT = "We are a creative digital studio where design, code and motion sit at the same table — so your website, your store and your films feel like they came from one mind, because they did.";

export function Intro() {
  const ref = useMotion<HTMLElement>((el) => {
    gsap.fromTo(el.querySelectorAll(".st-w"), { opacity: 0.12 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el.querySelector(".statement"), start: "top 80%", end: "bottom 45%", scrub: true } });
    gsap.fromTo(el.querySelectorAll(".st-shape"), { scaleX: 0 }, { scaleX: 1, ease: "none", stagger: 0.4, scrollTrigger: { trigger: el.querySelector(".statement"), start: "top 75%", end: "bottom 55%", scrub: true } });
  });
  return (
    <section ref={ref} className="intro section on-bone">
      <div className="wrap">
        <p className="eyebrow">The studio</p>
        <p className="statement">
          {STATEMENT.split(" ").map((w, i) => (
            <span key={i}>
              <span className="st-w">{w}</span>{" "}
              {w === "design," && <span className="st-shape s1" aria-hidden />}
              {w === "code" && <span className="st-shape s2" aria-hidden />}
              {w === "motion" && <span className="st-shape s3" aria-hidden />}
            </span>
          ))}
        </p>
        <div className="intro-foot">
          <p className="lead">Small by design. You work directly with the people shaping your project, from the first sketch to the launch checklist.</p>
          <Button to="/about" variant="dark">About the studio</Button>
        </div>
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, text, children }: { eyebrow: string; title: string; text?: string; children?: React.ReactNode }) {
  return (
    <header className="shead">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <Title text={title} className="d2" />
      </div>
      <div className="shead-side">
        {text && <p className="lead">{text}</p>}
        {children}
      </div>
    </header>
  );
}
