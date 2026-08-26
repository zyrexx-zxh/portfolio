import type { Project } from "@/data/site";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="card p-6 transition-colors hover:border-pulse/50">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-display text-xl text-ink">{project.name}</h3>
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
          {project.category}
        </span>
      </div>
      <p className="text-sm leading-relaxed text-muted">
        {project.description}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.stack.map((s) => (
          <span
            key={s}
            className="rounded border border-line px-2 py-1 font-mono text-[11px] text-signal"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}
