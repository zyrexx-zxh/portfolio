import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import SkillGrid from "@/components/SkillGrid";
import { profile, skills } from "@/data/site";

export const metadata: Metadata = {
  title: "About | Claxen",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <SectionHeading eyebrow="whoami" title="About" />

      <div className="card mb-16 p-8">
        <p className="font-mono text-xs uppercase tracking-widest text-signal">
          {profile.name} · {profile.title}
        </p>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink">
          {profile.bio}
        </p>
      </div>

      <SectionHeading
        eyebrow="stack"
        title="Skills & tools"
        description="What's currently in rotation, grouped by where it's used."
      />
      <SkillGrid categories={skills} />
    </div>
  );
}
