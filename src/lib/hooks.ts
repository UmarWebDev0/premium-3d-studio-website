import { useEffect, useLayoutEffect, useRef, useState, type DependencyList, type RefObject } from "react";
import { gsap, finePointer, reducedMotion } from "./motion";

/** Scoped GSAP context that cleans itself up. Skipped entirely under reduced motion. */
export function useMotion<T extends HTMLElement>(setup: (el: T) => void | (() => void), deps: DependencyList = []) {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    let cleanup: void | (() => void);
    const ctx = gsap.context(() => {
      cleanup = setup(el);
    }, el);
    return () => {
      cleanup?.();
      ctx.revert();
    };
  }, deps);
  return ref;
}

export function useInView<T extends Element>(ref: RefObject<T | null>, rootMargin = "100px") {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);
  return inView;
}

export function useMedia(query: string) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const m = window.matchMedia(query);
    const on = () => setMatch(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, [query]);
  return match;
}

/** Writes --mx/--my (-1..1) and --gx/--gy (%) for tilt and lighting effects. */
export function useTilt<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !finePointer() || reducedMotion()) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--mx", (x * 2 - 1).toFixed(3));
      el.style.setProperty("--my", (y * 2 - 1).toFixed(3));
      el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
      el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
    };
    const leave = () => {
      el.style.setProperty("--mx", "0");
      el.style.setProperty("--my", "0");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);
  return ref;
}
