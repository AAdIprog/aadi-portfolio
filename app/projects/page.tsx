import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import ProjectsExplorer from "@/components/ProjectsExplorer";
import { featured } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work",
  description: "Projects Aadi Shah worked on, with his actual role and status on each one.",
};

export default function ProjectsPage() {
  const projects = featured.map((p) => ({
    slug: p.slug,
    name: p.name,
    objective: p.objective,
    role: p.role,
    status: p.status,
    statusKind: p.statusKind,
    blip: p.blip,
  }));

  return (
    <div className="mx-auto max-w-shell px-5 pb-24 pt-14 sm:px-8">
      <Reveal>
        <p className="mono">Work</p>
        <h1 className="display h1 mt-4 max-w-[13ch]">
          Three things, <span className="accent">honestly</span> labelled.
        </h1>
        <p className="lede mt-6">
          Each one states what I actually did and where it stands. If a teammate built the hard part, the case study
          says so.
        </p>
      </Reveal>

      <div className="mt-12">
        <ProjectsExplorer projects={projects} />
      </div>
    </div>
  );
}
