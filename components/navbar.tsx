import Link from "next/link";

const navItems = [
  { label: "Capabilities", href: "#capabilities" },
  { label: "Workflows", href: "#workflows" },
  { label: "Prompts", href: "#prompts" },
  { label: "Showcase", href: "#showcase" },
  { label: "Resources", href: "#resources" }
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-accent-blue via-accent-purple to-accent-pink shadow-glow" />
          <span className="font-display text-xl tracking-tight text-white">Kling Studio</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-white/70 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition hover:text-accent-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href="#cta"
          className="rounded-full bg-gradient-to-tr from-accent-blue to-accent-purple px-5 py-2 text-sm font-semibold text-black shadow-glow transition hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue/80"
        >
          Launch Pad
        </a>
      </div>
    </header>
  );
}
