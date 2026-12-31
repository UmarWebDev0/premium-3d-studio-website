import type { Project } from "../content/projects";
import { Link } from "../lib/router";
import { useTilt } from "../lib/hooks";
import { Mockup } from "../visuals/ProjectArt";
import { Arrow } from "./ui";
import { cn } from "../utils/cn";

export default function ProjectCard({ p, index, className, phone = true }: { p: Project; index: number; className?: string; phone?: boolean }) {
  const ref = useTilt<HTMLElement>();
  return (
    <article ref={ref} className={cn("pcard", className)}>
      <Link to={`/work/${p.slug}`} data-cursor="View">
        <div className="pcard-media" style={{ "--tone": p.palette[1], "--tone2": p.palette[2] } as React.CSSProperties}>
          <div className="pcard-mask">
            <Mockup slug={p.slug} phone={phone} />
          </div>
          {p.concept && <span className="pcard-flag mono">Studio concept · demo visual</span>}
        </div>
        <div className="pcard-meta">
          <span className="mono">{String(index + 1).padStart(2, "0")}</span>
          <h3>
            {p.title} <em className="serif">{p.accentWord}</em>
          </h3>
          <span className="chip">{p.label}</span>
          <span className="pcard-cta">View project <Arrow size={12} /></span>
        </div>
      </Link>
    </article>
  );
}
