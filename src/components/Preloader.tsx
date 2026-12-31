import { useEffect, useRef, useState } from "react";
import { gsap, lockScroll, reducedMotion } from "../lib/motion";
import { Logo } from "./ui";
import { SITE } from "../content/site";

let done = false;
const listeners = new Set<() => void>();

/** Run `cb` once the intro has lifted (immediately if it already has). Returns an unsubscribe. */
export function onIntroDone(cb: () => void) {
  if (done) {
    cb();
    return () => {};
  }
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

const finish = () => {
  done = true;
  document.documentElement.classList.add("is-ready");
  // Deferred so tweens started by listeners don't join the preloader's GSAP context
  // (which is reverted when the preloader unmounts).
  window.setTimeout(() => {
    listeners.forEach((l) => l());
    listeners.clear();
  }, 0);
};

export default function Preloader() {
  const [gone, setGone] = useState(() => done || reducedMotion());
  const ref = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (gone) {
      finish();
      return;
    }
    lockScroll(true);
    const counter = { v: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.from(".logo-mark .lm", { y: (i) => [-30, 34, -22][i], x: (i) => [-26, 22, 0][i], opacity: 0, rotate: (i) => [-30, 30, 90][i], transformOrigin: "50% 50%", duration: 0.9, ease: "expo.out", stagger: 0.1 })
        .from(".pl-name span", { yPercent: 110, duration: 0.7, ease: "expo.out", stagger: 0.04 }, 0.25)
        .to(counter, { v: 100, duration: 1.5, ease: "power2.inOut", onUpdate: () => { if (num.current) num.current.textContent = String(Math.round(counter.v)).padStart(3, "0"); } }, 0)
        .to(".pl-bar i", { scaleX: 1, duration: 1.5, ease: "power2.inOut" }, 0)
        .to(".pl-center", { y: -40, opacity: 0, duration: 0.45, ease: "power2.in" }, 1.6)
        .add(() => {
          lockScroll(false);
          finish();
        }, 1.9)
        .to(".pl-slat", { yPercent: -101, duration: 0.9, ease: "expo.inOut", stagger: 0.07 }, 1.85)
        .add(() => setGone(true));
    }, ref);
    return () => {
      lockScroll(false);
      ctx.revert();
    };
  }, [gone]);

  if (gone) return null;
  return (
    <div className="preloader" ref={ref} aria-hidden>
      {Array.from({ length: 5 }, (_, i) => (
        <div className="pl-slat" key={i} style={{ left: `${i * 20}%` }} />
      ))}
      <div className="pl-center">
        <Logo size={84} />
        <div className="pl-name">
          {SITE.name.split("").map((c, i) => (
            <span key={i}>{c}</span>
          ))}
        </div>
        <p className="mono">{SITE.descriptor}</p>
        <div className="pl-bar"><i /></div>
        <span className="mono" ref={num}>000</span>
      </div>
    </div>
  );
}
