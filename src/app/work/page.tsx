import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import ProjectCard from "@/components/ProjectCard";
import { services, projects } from "@/data/site";

export const metadata: Metadata = {
  title: "Work | Claxen",
};

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <SectionHeading
        eyebrow="services"
        title="What I build"
        description="Pick a lane below, or combine a few — most projects end up mixing frontend, a bot, and a backend."
      />
      <div className="grid gap-5 sm:grid-cols-2">
        {services.map((s) => (
          <ServiceCard key={s.id} service={s} />
        ))}
      </div>

      <div className="mt-20">
        <SectionHeading
          eyebrow="portfolio"
          title="Projects"
          description="A selection of things shipped so far, across bots, backends, and interfaces."
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
