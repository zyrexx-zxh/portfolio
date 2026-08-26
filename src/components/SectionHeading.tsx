export default function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-10">
      <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-signal">
        {`// ${eyebrow}`}
      </p>
      <h2 className="font-display text-3xl font-medium text-ink md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-2xl text-muted">{description}</p>
      )}
    </div>
  );
}
