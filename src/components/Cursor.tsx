import { useEffect, useRef, useState } from "react";
import { finePointer, gsap, reducedMotion } from "../lib/motion";

/** A trailing ring that grows over controls and shows a label over [data-cursor]. */
export default function Cursor() {
  const [on] = useState(() => finePointer() && !reducedMotion());
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!on) return;
    const el = ring.current!;
    const x = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3" });
    const move = (e: PointerEvent) => {
      x(e.clientX);
      y(e.clientY);
      el.classList.add("is-on");
    };
    const over = (e: Event) => {
      const t = e.target as HTMLElement;
      const tagged = t.closest<HTMLElement>("[data-cursor]");
      el.classList.toggle("is-label", !!tagged);
      el.classList.toggle("is-link", !tagged && !!t.closest("a,button,input,select,textarea,label,summary"));
      if (label.current) label.current.textContent = tagged?.dataset.cursor ?? "";
    };
    const out = () => el.classList.remove("is-on");
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", out);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", out);
    };
  }, [on]);

  if (!on) return null;
  return (
    <div className="cursor" ref={ring} aria-hidden>
      <div><span ref={label} /></div>
    </div>
  );
}
