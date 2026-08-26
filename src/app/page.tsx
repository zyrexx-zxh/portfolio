import Link from "next/link";
import { ArrowRight } from "lucide-react";
import TerminalHero from "@/components/TerminalHero";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import { profile, services, projects } from "@/data/site";

export default function HomePage() {
  const featured = projects.slice(0, 2);

  return (
    <div>
      <section className="mx-auto flex max-w-5xl flex-col items-center px-6 pb-20 pt-16 text-center md:pt-24">
        <p className="mb-4 font-mono text-sm uppercase tracking-[0.3em] text-muted">
          {profile.location}
        </p>
        <h1 className="text-glow font-display text-4xl font-medium leading-tight text-ink md:text-6xl">
          {profile.name}
          <span className="text-signal"> | </span>
          {profile.title}
        </h1>
        <p className="mt-5 max-w-xl text-lg text-muted">{profile.tagline}</p>

        <div className="mt-10 w-full">
          <TerminalHero />
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/work"
            className="flex items-center gap-2 rounded-md bg-signal px-5 py-3 font-mono text-sm font-medium text-base transition-opacity hover:opacity-90"
          >
            View work <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="rounded-md border border-line px-5 py-3 font-mono text-sm text-ink transition-colors hover:border-signal hover:text-signal"
          >
            Start a project
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-20">
        <SectionHeading
          eyebrow="what-i-do"
          title="Services"
          description="Four areas I work in most — from a single landing page to a bot that runs your community end to end."
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {services.map((s) => (
            <ServiceCard key={s.id} service={s} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-24">
        <SectionHeading eyebrow="recent-builds" title="Featured work" />
        <div className="grid gap-5 sm:grid-cols-2">
          {featured.map((p) => (
            <div key={p.id} className="card p-6">
              <h3 className="font-display text-xl text-ink">{p.name}</h3>
              <p className="mt-2 text-sm text-muted">{p.description}</p>
            </div>
          ))}
        </div>
        <Link
          href="/work"
          className="mt-6 inline-flex items-center gap-2 font-mono text-sm text-signal hover:underline"
        >
          See all projects <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
