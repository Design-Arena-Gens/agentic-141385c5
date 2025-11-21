type ShowcaseCardProps = {
  title: string;
  summary: string;
  tags: string[];
  aspect: "wide" | "vertical" | "square";
};

const aspectMap: Record<ShowcaseCardProps["aspect"], string> = {
  wide: "aspect-[16/9]",
  vertical: "aspect-[9/16]",
  square: "aspect-square"
};

export function ShowcaseCard({ title, summary, tags, aspect }: ShowcaseCardProps) {
  return (
    <article className="overflow-hidden rounded-3xl border border-white/10 bg-surface/60 shadow-glow transition hover:border-accent-purple/60 hover:shadow-glow">
      <div className={`relative ${aspectMap[aspect]} bg-gradient-to-br from-white/10 to-white/5`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(74,215,255,0.3),transparent)]" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <span className="rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white/70">
            Kling Render Preview
          </span>
        </div>
      </div>
      <div className="space-y-4 p-6">
        <h3 className="font-display text-xl text-white">{title}</h3>
        <p className="text-sm text-white/70">{summary}</p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-accent-blue/40 px-3 py-1 text-xs font-medium uppercase tracking-wide text-accent-blue"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
