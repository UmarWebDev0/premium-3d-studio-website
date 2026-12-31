import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useRoute } from "./lib/router";
import { gsap, reducedMotion, ScrollTrigger, scrollToTop, startSmoothScroll } from "./lib/motion";
import Preloader from "./components/Preloader";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Cursor from "./components/Cursor";
import { Logo } from "./components/ui";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Work from "./pages/Work";
import CaseStudy, { NotFound } from "./pages/CaseStudy";
import About from "./pages/About";
import Process from "./pages/Process";
import Pricing from "./pages/Pricing";
import Contact from "./pages/Contact";
import Admin from "./pages/Admin";
import { SITE } from "./content/site";

const pageKey = (route: string) => (route.startsWith("/services") ? "/services" : route);

function render(route: string) {
  const [, section = "", param] = route.split("/");
  switch (section) {
    case "": return <Home />;
    case "services": return <Services focus={param} />;
    case "work": return param ? <CaseStudy slug={param} /> : <Work />;
    case "about": return <About />;
    case "process": return <Process />;
    case "pricing": return <Pricing />;
    case "contact": return <Contact preset={param} />;
    case "admin": return <Admin />;
    default: return <NotFound />;
  }
}

export default function App() {
  const route = useRoute();
  const [shown, setShown] = useState(route);
  const curtain = useRef<HTMLDivElement>(null);
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);

  useEffect(() => startSmoothScroll(), []);

  // cinematic page change: cover, swap, reveal
  useEffect(() => {
    if (route === shown) return;
    const el = curtain.current!;
    if (reducedMotion() || pageKey(route) === pageKey(shown)) {
      setShown(route);
      return;
    }
    const layers = el.querySelectorAll("i");
    const tl = gsap
      .timeline()
      .set(el, { visibility: "visible" })
      .fromTo(layers, { yPercent: 101 }, { yPercent: 0, duration: 0.55, ease: "expo.inOut", stagger: 0.08 })
      .fromTo(el.querySelector("svg"), { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.3 }, "-=0.2")
      .add(() => setShown(route));
    return () => {
      tl.kill();
    };
  }, [route, shown]);

  useLayoutEffect(() => {
    const title = shown.split("/")[1];
    document.title = `${title ? title[0].toUpperCase() + title.slice(1) + " — " : ""}${SITE.name} · ${SITE.descriptor}`;
    if (first.current) {
      first.current = false;
      return;
    }
    scrollToTop();
    main.current?.focus({ preventScroll: true });
    const el = curtain.current!;
    if (!reducedMotion() && getComputedStyle(el).visibility === "visible") {
      gsap
        .timeline({ delay: 0.15 })
        .to(el.querySelector("svg"), { opacity: 0, duration: 0.2 })
        .to(el.querySelectorAll("i"), { yPercent: -101, duration: 0.7, ease: "expo.inOut", stagger: -0.08 }, 0)
        .set(el, { visibility: "hidden" });
    }
  }, [pageKey(shown)]);

  useEffect(() => {
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 250);
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => window.clearTimeout(t);
  }, [shown]);

  const isAdmin = shown.startsWith("/admin");

  return (
    <>
      {!isAdmin && (
        <>
          <button className="skip" onClick={() => main.current?.focus()}>Skip to content</button>
          <Preloader />
          <Nav route={route} />
          <Cursor />
        </>
      )}
      <main ref={main} tabIndex={-1} className="outline-none" key={pageKey(shown)}>
        {render(shown)}
      </main>
      {!isAdmin && <Footer key={`f-${pageKey(shown)}`} />}
      <div className="curtain" ref={curtain} aria-hidden>
        <i /><i />
        <Logo size={70} />
      </div>
    </>
  );
}
