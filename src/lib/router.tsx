import { useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent } from "react";
import { scrollToTop } from "./motion";

/** Tiny hash router: works from a single static file and any local server. */
const read = () => window.location.hash.replace(/^#/, "") || "/";

const subscribe = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
};

export const useRoute = () => useSyncExternalStore(subscribe, read);
export const navigate = (to: string) => {
  window.location.hash = to;
};

export function Link({ to, onClick, ...rest }: { to: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  return (
    <a
      {...rest}
      href={`#${to}`}
      onClick={(e: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(e);
        if (read() === to) scrollToTop();
      }}
    />
  );
}
