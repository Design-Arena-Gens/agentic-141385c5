type StatBadgeProps = {
  label: string;
  value: string;
};

export function StatBadge({ label, value }: StatBadgeProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-center shadow-glow">
      <dt className="text-xs font-semibold uppercase tracking-wide text-accent-blue">{label}</dt>
      <dd className="mt-2 font-display text-2xl font-semibold text-white">{value}</dd>
    </div>
  );
}
