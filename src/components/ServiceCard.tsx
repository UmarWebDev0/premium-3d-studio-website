import { useState } from "react";
import type { Service } from "../content/services";
import { useTilt } from "../lib/hooks";
import { ScrollTrigger } from "../lib/motion";
import ServiceVisual from "../visuals/ServiceVisuals";
import { Button } from "./ui";
import { cn } from "../utils/cn";

export default function ServiceCard({ s }: { s: Service }) {
  const ref = useTilt<HTMLElement>();
  const [open, setOpen] = useState(false);
  return (
    <article ref={ref} className={cn("scard", `scard-${s.id}`, open && "is-open")}>
      <div className="scard-light" aria-hidden />
      <div className="scard-copy">
        <p className="eyebrow">{s.no} — {s.short}</p>
        <h3>{s.title}</h3>
        <p className="scard-line serif">{s.line}</p>
        <div className="scard-more" id={`more-${s.id}`} onTransitionEnd={() => ScrollTrigger.refresh()} inert={!open}>
          <div>
            <p>{s.description}</p>
            <ul>{s.details.map((d) => <li key={d}>{d}</li>)}</ul>
          </div>
        </div>
        <div className="scard-actions">
          <Button to={`/contact/${s.id}`} variant={s.id === "wordpress" || s.id === "animation" ? "dark" : "primary"}>{s.cta}</Button>
          <button className="scard-toggle" aria-expanded={open} aria-controls={`more-${s.id}`} onClick={() => setOpen((o) => !o)}>
            <span>{open ? "Less" : "Details"}</span><i aria-hidden />
          </button>
        </div>
      </div>
      <div className="scard-stage">
        <ServiceVisual id={s.id} />
      </div>
    </article>
  );
}
