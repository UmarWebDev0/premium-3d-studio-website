import { useEffect, useState } from "react";
import { PROJECTS } from "../content/projects";
import { SERVICES, type ServiceId } from "../content/services";
import PageHero from "../components/PageHero";
import ProjectCard from "../components/ProjectCard";
import { ScrollTrigger } from "../lib/motion";
import { FinalCta } from "../sections/home/Closing";

export default function Work() {
  const [filter, setFilter] = useState<ServiceId | "all">("all");
  const list = PROJECTS.filter((p) => filter === "all" || p.category === filter);
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [filter]);
  return (
    <>
      <PageHero eyebrow="Our work" title="The work, *shown large.*" text="These are self-initiated studio concepts with demo visuals, not completed client projects. Real work will be added as it is approved for publishing." />
      <section className="section on-ink !pt-6" aria-label="Project gallery">
        <div className="wrap">
          <div className="filters" role="group" aria-label="Filter projects">
            {[{ id: "all" as const, short: "All" }, ...SERVICES].map((s) => (
              <button key={s.id} aria-pressed={filter === s.id} onClick={() => setFilter(s.id)}>
                {s.short}
                <sup>{s.id === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.category === s.id).length}</sup>
              </button>
            ))}
          </div>
          <div className="wgrid" key={filter}>
            {list.map((p) => <ProjectCard key={p.slug} p={p} index={PROJECTS.indexOf(p)} />)}
          </div>
        </div>
      </section>
      <FinalCta title="Your project could *sit here.*" />
    </>
  );
}
