type TimelineStep = {
  title: string;
  description: string;
  duration: string;
};

type TimelineProps = {
  steps: TimelineStep[];
};

export function Timeline({ steps }: TimelineProps) {
  return (
    <ol className="relative space-y-10 before:absolute before:-left-4 before:top-1 before:h-full before:w-px before:bg-gradient-to-b before:from-accent-purple/60 before:to-accent-blue/40 sm:before:-left-8">
      {steps.map((step, index) => (
        <li key={step.title} className="relative pl-6 sm:pl-12">
          <div className="absolute -left-5 top-1 flex h-8 w-8 items-center justify-center rounded-full border border-accent-purple/40 bg-surface text-sm font-semibold text-accent-blue sm:-left-9">
            {index + 1}
          </div>
          <div className="rounded-3xl border border-white/10 bg-surface/60 p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="font-display text-lg text-white">{step.title}</h3>
              <span className="rounded-full border border-accent-blue/30 px-3 py-1 text-xs font-medium uppercase tracking-wide text-accent-blue">
                {step.duration}
              </span>
            </div>
            <p className="mt-4 text-sm text-white/70">{step.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
