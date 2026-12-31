import { Fragment, type ReactNode } from "react";
import { Link } from "../lib/router";
import { gsap } from "../lib/motion";
import { useMotion } from "../lib/hooks";
import { cn } from "../utils/cn";

export const Arrow = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
    <path d="M3 13 13 3M5 3h8v8" />
  </svg>
);

type ButtonProps = {
  to?: string;
  onClick?: () => void;
  children: ReactNode;
  variant?: "primary" | "ghost" | "dark";
  type?: "button" | "submit";
  className?: string;
};

export function Button({ to, onClick, children, variant = "primary", type = "button", className }: ButtonProps) {
  const cls = cn("btn", variant === "ghost" && "btn-ghost", variant === "dark" && "btn-dark", className);
  const inner = (
    <>
      <span>{children}</span>
      <span className="btn-ico">
        <Arrow />
        <Arrow />
      </span>
    </>
  );
  return to ? (
    <Link to={to} className={cls} onClick={onClick}>
      {inner}
    </Link>
  ) : (
    <button type={type} className={cls} onClick={onClick}>
      {inner}
    </button>
  );
}

/** Splits a string into masked words. Wrap words in *asterisks* for the serif accent. */
export function Words({ text }: { text: string }) {
  let serif = false;
  return (
    <>
      {text.split(" ").map((raw, i) => {
        const starts = raw.startsWith("*");
        const ends = /\*[.,!?]?$/.test(raw);
        if (starts) serif = true;
        const isSerif = serif;
        if (ends) serif = false;
        return (
          <Fragment key={i}>
            <span className="split-word">
              <span className={cn("split-inner", isSerif && "serif text-ember")}>{raw.replace(/\*/g, "")}</span>
            </span>{" "}
          </Fragment>
        );
      })}
    </>
  );
}

/** Headline whose words rise out of a mask when scrolled into view. */
export function Title({ text, as: Tag = "h2", className, delay = 0 }: { text: string; as?: "h1" | "h2" | "h3"; className?: string; delay?: number }) {
  const ref = useMotion<HTMLDivElement>(
    (el) => {
      gsap.from(el.querySelectorAll(".split-inner"), {
        yPercent: 115,
        rotate: 5,
        transformOrigin: "0 100%",
        duration: 1.1,
        delay,
        ease: "expo.out",
        stagger: 0.055,
        scrollTrigger: { trigger: el, start: "top 88%" },
      });
    },
    [text],
  );
  return (
    <div ref={ref}>
      <Tag className={className} aria-label={text.replace(/\*/g, "")}>
        <span aria-hidden>
          <Words text={text} />
        </span>
      </Tag>
    </div>
  );
}

export const Logo = ({ size = 34 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden className="logo-mark">
    <path className="lm lm-a" d="M4 7h14l9 27-6 8L4 7Z" fill="#ff5c2f" />
    <path className="lm lm-b" d="M44 7H32L21 42l6-8L44 7Z" fill="#c9a46a" />
    <path className="lm lm-c" d="M32 7 27 34 18 7h14Z" fill="#86bba8" opacity=".85" />
  </svg>
);
