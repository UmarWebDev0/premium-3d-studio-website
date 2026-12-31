import { useState } from "react";
import { STAGES } from "../../content/process";
import { gsap, reducedMotion, ScrollTrigger, scrollToEl } from "../../lib/motion";
import { useMotion } from "../../lib/hooks";
import { Button } from "../../components/ui";

export default function ProcessDrum() {
  const [active, setActive] = useState(0);
  const still = reducedMotion();
  const ref = useMotion<HTMLElement>((el) => {
    const drum = el.querySelector<HTMLElement>(".drum-ring")!;
    ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (s) => {
        const v = s.progress * (STAGES.length - 1);
        gsap.set(drum, { "--rot": v });
        setActive(Math.round(v));
      },
    });
  });

  const jump = (i: number) => {
    if (still) return setActive(i);
    const el = ref.current!;
    scrollToEl(el, (i / (STAGES.length - 1)) * (el.offsetHeight - window.innerHeight));
  };
  const s = STAGES[active];

  return (
    <section ref={ref} className={`drum on-ink ${still ? "is-still" : ""}`} aria-label="Our process">
      <div className="drum-stick">
        <div className="wrap drum-grid">
          <div className="drum-head">
            <p className="eyebrow">Our process</p>
            <p className="d3 mt-3">Six turns, <em className="serif text-ember">one direction.</em></p>
          </div>
          <div className="drum-window">
            <div className="drum-ring">
              {STAGES.map((st, i) => (
                <button key={st.id} style={{ "--i": i } as React.CSSProperties} className={i === active ? "is-on" : ""} onClick={() => jump(i)}>
                  <span className="mono">0{i + 1}</span>
                  {st.name}
                </button>
              ))}
            </div>
          </div>
          <div className="drum-detail" key={s.id} aria-live="polite">
            <p className="drum-verb serif">{s.verb}.</p>
            <p>{s.text}</p>
            <div className="flex flex-wrap gap-2">{s.outputs.map((o) => <span className="chip" key={o}>{o}</span>)}</div>
          </div>
          <div className="drum-cta">
            <Button to="/process" variant="ghost">Explore the full process</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
