import Link from "next/link";

const resourceLinks = [
  { label: "Kling Research Paper", href: "https://kling.tiktok.com/research" },
  { label: "Prompt Engineering", href: "#prompts" },
  { label: "Community Discord", href: "https://discord.gg/" },
  { label: "Brand Kit", href: "#" }
];

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-16 md:flex-row md:justify-between">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-accent-blue via-accent-purple to-accent-pink shadow-glow" />
            <span className="font-display text-xl text-white">Kling Studio</span>
          </div>
          <p className="max-w-sm text-sm text-white/60">
            A creative launchpad for directors, storytellers, and world builders exploring Kling’s
            cinematic generative video capabilities.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-white/70">
            Resources
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-white/60">
            {resourceLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="hover:text-accent-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue"
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Kling Studio. All rights reserved.
      </div>
    </footer>
  );
}
