import { ReactNode } from "react";

type GlowCardProps = {
  title: string;
  description: string;
  icon?: ReactNode;
  footer?: ReactNode;
};

export function GlowCard({ title, description, icon, footer }: GlowCardProps) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-surface/60 p-6 shadow-glow transition hover:border-accent-blue/40 hover:shadow-glow">
      <div className="absolute -top-32 right-0 h-64 w-64 rounded-full bg-accent-purple/20 blur-3xl" />
      <div className="relative space-y-4">
        {icon ? <div className="text-3xl text-accent-blue">{icon}</div> : null}
        <h3 className="font-display text-xl text-white">{title}</h3>
        <p className="text-sm text-white/70 sm:text-base">{description}</p>
        {footer ? <div className="pt-4 text-sm text-accent-blue">{footer}</div> : null}
      </div>
    </div>
  );
}
