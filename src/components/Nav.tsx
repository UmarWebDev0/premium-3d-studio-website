import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "../lib/router";
import { NAV, SITE } from "../content/site";
import { SERVICES } from "../content/services";
import { lockScroll } from "../lib/motion";
import { Arrow, Logo } from "./ui";
import { cn } from "../utils/cn";

const isActive = (route: string, to: string) => (to === "/" ? route === "/" : route.startsWith(to));

export default function Nav({ route }: { route: string }) {
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [preview, setPreview] = useState(0);
  const list = useRef<HTMLUListElement>(null);
  const ink = useRef<HTMLSpanElement>(null);
  const timer = useRef(0);

  const placeInk = (el?: HTMLElement | null) => {
    const target = el ?? list.current?.querySelector<HTMLElement>("[aria-current]");
    if (!ink.current) return;
    ink.current.style.opacity = target ? "1" : "0";
    if (target) {
      ink.current.style.width = `${target.offsetWidth}px`;
      ink.current.style.transform = `translateX(${target.offsetLeft}px)`;
    }
  };

  useLayoutEffect(() => {
    placeInk();
    document.fonts.ready.then(() => placeInk());
    const on = () => placeInk();
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, [route]);

  useEffect(() => {
    setOpen(false);
    setDrop(false);
    setHidden(false);
  }, [route]);

  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      setHidden(y > last && y > window.innerHeight * 0.8);
      last = y;
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", esc);
    };
  }, [open]);

  const openDrop = (v: boolean) => {
    window.clearTimeout(timer.current);
    if (v) setDrop(true);
    else timer.current = window.setTimeout(() => setDrop(false), 160);
  };

  return (
    <>
      <header className={cn("nav", hidden && !open && !drop && "is-hidden", open && "is-open")}>
        <Link to="/" className="nav-brand" aria-label={`${SITE.name} — home`} onClick={() => setOpen(false)}>
          <Logo size={30} />
          <span>{SITE.name}</span>
        </Link>

        <nav className="nav-main" aria-label="Primary">
          <ul ref={list} onMouseLeave={() => placeInk()}>
            <span className="nav-ink" ref={ink} aria-hidden />
            {NAV.slice(1, -1).map((n) => (
              <li
                key={n.to}
                onMouseEnter={(e) => {
                  placeInk(e.currentTarget.querySelector("a"));
                  if (n.to === "/services") openDrop(true);
                }}
                onMouseLeave={() => n.to === "/services" && openDrop(false)}
              >
                <Link to={n.to} aria-current={isActive(route, n.to) ? "page" : undefined}>
                  {n.label}
                </Link>
                {n.to === "/services" && (
                  <button className="nav-caret" aria-expanded={drop} aria-label="Show services menu" onClick={() => setDrop((d) => !d)}>
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m2 3.5 3 3 3-3" /></svg>
                  </button>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <Link to="/contact" className="nav-cta">
          Start a project <Arrow size={12} />
        </Link>

        <button className="nav-burger" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
          <i /><i />
        </button>

        <div
          className={cn("nav-drop", drop && "is-open")}
          onMouseEnter={() => openDrop(true)}
          onMouseLeave={() => openDrop(false)}
          onKeyDown={(e) => e.key === "Escape" && setDrop(false)}
        >
          <div className="nav-drop-list">
            {SERVICES.map((s, i) => (
              <Link key={s.id} to={`/services/${s.id}`} tabIndex={drop ? 0 : -1} onMouseEnter={() => setPreview(i)} onFocus={() => setPreview(i)} onClick={() => setDrop(false)}>
                <span className="mono">{s.no}</span>
                <span>{s.title}</span>
                <Arrow size={12} />
              </Link>
            ))}
          </div>
          <div className={`nav-drop-preview pv-${SERVICES[preview].id}`}>
            <div className="pv-art" aria-hidden><i /><i /><i /><i /></div>
            <p>{SERVICES[preview].line}</p>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className={cn("menu", open && "is-open")} aria-hidden={!open} inert={!open}>
        <ul>
          {NAV.map((n, i) => (
            <li key={n.to} style={{ "--i": i } as React.CSSProperties}>
              <Link to={n.to} onClick={() => setOpen(false)} aria-current={isActive(route, n.to) ? "page" : undefined}>
                <span className="mono">0{i + 1}</span>
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="menu-services">
          {SERVICES.map((s) => (
            <Link key={s.id} to={`/services/${s.id}`} className="chip" onClick={() => setOpen(false)}>{s.short}</Link>
          ))}
        </div>
        <p className="mono menu-mail">{SITE.email}</p>
      </div>
    </>
  );
}
