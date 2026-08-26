import type { SkillCategory } from "@/data/site";

export default function SkillGrid({
  categories,
}: {
  categories: SkillCategory[];
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {categories.map((cat) => (
        <div key={cat.category} className="card p-6">
          <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-pulse">
            {cat.category}
          </h3>
          <div className="flex flex-wrap gap-2">
            {cat.items.map((item) => (
              <span
                key={item}
                className="rounded-full border border-line bg-surface2 px-3 py-1 text-sm text-ink"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
