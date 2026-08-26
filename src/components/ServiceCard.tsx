import type { Service } from "@/data/site";

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <div className="card group relative overflow-hidden p-6 transition-colors hover:border-signal/50">
      <span className="font-mono text-xs uppercase tracking-widest text-pulse">
        {service.tag}
      </span>
      <h3 className="mt-3 font-display text-xl text-ink">{service.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {service.description}
      </p>
      <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-signal/0 blur-2xl transition-colors group-hover:bg-signal/10" />
    </div>
  );
}
