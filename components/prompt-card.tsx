type PromptCardProps = {
  title: string;
  prompt: string;
  tips: string[];
};

export function PromptCard({ title, prompt, tips }: PromptCardProps) {
  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-surface/80 p-6 transition hover:border-accent-purple/50 hover:shadow-glow">
      <h3 className="font-display text-lg text-white">{title}</h3>
      <code className="block whitespace-pre-wrap rounded-2xl bg-black/40 p-4 text-sm leading-relaxed text-accent-blue">
        {prompt}
      </code>
      <ul className="list-disc space-y-2 pl-5 text-sm text-white/70">
        {tips.map((tip) => (
          <li key={tip}>{tip}</li>
        ))}
      </ul>
    </div>
  );
}
