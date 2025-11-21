import { Navbar } from "@/components/navbar";
import { SectionHeader } from "@/components/section-header";
import { GlowCard } from "@/components/glow-card";
import { StatBadge } from "@/components/stat-badge";
import { PromptCard } from "@/components/prompt-card";
import { Timeline } from "@/components/timeline";
import { ShowcaseCard } from "@/components/showcase-card";
import { FAQSection } from "@/components/faq";
import { Footer } from "@/components/footer";

const capabilityHighlights = [
  {
    title: "Hollywood Grade Motion",
    description:
      "Kling captures dynamic camera moves with accurate parallax, rack focus, and smooth lens transitions that rival live-action rigs.",
    footer: (
      <span>
        Max resolution 4K @ 30s • Motion fidelity score <strong>92%</strong>
      </span>
    )
  },
  {
    title: "Expressive Character Craft",
    description:
      "Frame-consistent characters with nuanced facial expressions, hair physics, and wardrobe continuity across shots.",
    footer: <span>Supports IMG2VID, style locks, and subject preservation toggles.</span>
  },
  {
    title: "Physical Simulation Engine",
    description:
      "Advanced fluid, cloth, and particle rendering ensures believable destruction, smoke, rain, and volumetric lighting.",
    footer: <span>Best-in-class volumetric light response under low exposure scenes.</span>
  }
];

const promptRecipes = [
  {
    title: "Neo Tokyo Neon Chase",
    prompt:
      "4k neon-drenched cyberpunk alley, rain-slick reflective pavement, handheld pursuit shot, drone accent lighting, cinematic smoke layers, protagonist sprinting with reactive lighting, depth-of-field f/1.8, anamorphic lens flare, volumetric god rays, rain droplets on lens",
    tips: [
      "Add camera directive (handheld, dolly, drone) to steer motion path.",
      "Pair with Kling IMG lock to keep hero consistent across cuts.",
      "Adjust exposure control to +0.7 to pop neon signage."
    ]
  },
  {
    title: "Fantasy Glacier Reveal",
    prompt:
      "Sweeping aerial establishing shot over crystalline glaciers, pale sunrise light, fog drifting between peaks, monumental ancient temple emerging through clouds, cinematic lens, subtle motion blur, orchestral crescendo energy",
    tips: [
      "Leverage wide aerial path to emphasize scale.",
      "Use soundtrack sync markers to align with custom score.",
      "Increase motion smoothness for gliding drone feel."
    ]
  },
  {
    title: "Micro Cosmos Terrarium",
    prompt:
      "Macro shot of bioluminescent terrarium, shallow depth-of-field, slow push-in, luminescent spores pulsating, nano drones hovering, cinematic color grade teal & amber, soft bokeh, photoreal textures",
    tips: [
      "Enable macro-focus preset to enhance depth-of-field.",
      "Pair with 12s clip duration for meditative pacing.",
      "Apply LUT import in post for final polish."
    ]
  }
];

const workflowSteps = [
  {
    title: "Ideate & Moodboard",
    description:
      "Collect reference frames, color palettes, and motion cues. Translate them into a scene brief capturing camera moves, emotional tone, and setting scale.",
    duration: "15 min"
  },
  {
    title: "Prompt Authoring",
    description:
      "Craft layered prompts specifying subject, environment, lighting, lens, and motion verbs. Save variants in Kling Studio prompt bank for quick iteration.",
    duration: "20 min"
  },
  {
    title: "Preview & Lock",
    description:
      "Generate low-res drafts to validate composition and character continuity. Use timeline markers to note beats, then upscale final picks to 4K.",
    duration: "30 min"
  },
  {
    title: "Post & Delivery",
    description:
      "Download EXR passes, apply LUTs, and sync with score cues. Finalize delivery package with branded intro, captions, and social crops.",
    duration: "25 min"
  }
];

const showcaseClips = [
  {
    title: "Aurora Monorail Symphony",
    summary:
      "A maglev train glides over a bioluminescent forest while the camera weaves through pillars of light, showcasing Kling’s volumetric rendering.",
    tags: ["Volumetrics", "Transportation", "Night"],
    aspect: "wide" as const
  },
  {
    title: "Subsurface Portrait Study",
    summary:
      "An intimate character portrait demonstrating skin translucency, eye micro-reflections, and dynamic lighting shifts inside a studio light box.",
    tags: ["Portrait", "Character", "Realism"],
    aspect: "square" as const
  },
  {
    title: "Desert Quantum Bloom",
    summary:
      "Time-lapse of alien flora bursting through desert sand, captured with macro focus and layered particle simulations.",
    tags: ["Macro", "Sci-Fi", "Particles"],
    aspect: "vertical" as const
  }
];

const faqs = [
  {
    question: "What makes Kling different from other video generators?",
    answer:
      "Kling combines advanced motion physics, temporal consistency, and cinematic lens controls to deliver footage that feels directed rather than randomized. It balances creativity and control via scene graphs, style locks, and physical simulation."
  },
  {
    question: "Does Kling support storyboards with multiple shots?",
    answer:
      "Yes. You can chain prompts into sequences, reusing character locks and environment seeds so each shot aligns with your overarching storyboard. Kling Studio’s timeline view helps orchestrate arcs across shots."
  },
  {
    question: "How do I keep subjects consistent between prompts?",
    answer:
      "Enable Subject Lock and provide either reference frames or detailed descriptors. In Kling Studio, save subject templates with tone, outfit, and pose tags, then reuse them across new prompts."
  },
  {
    question: "Can I integrate Kling outputs into existing pipelines?",
    answer:
      "Kling exports ProRes, MP4, and image sequences plus alpha channels for compositing. You can ingest assets into Premiere, DaVinci Resolve, or Unreal for finishing touches."
  }
];

export default function Page() {
  return (
    <div className="relative min-h-screen">
      <div className="absolute inset-0 -z-10 bg-grid-pattern [background-size:32px_32px] opacity-40" />
      <Navbar />
      <main className="mx-auto flex max-w-6xl flex-col gap-24 px-6 pb-32 pt-12">
        <section className="grid gap-12 lg:grid-cols-[1.1fr,0.9fr]">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent-purple/40 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-accent-purple">
              Kling Creative Hub
              <span className="rounded-full bg-accent-blue/20 px-2 py-1 text-[10px] text-accent-blue">
                Beta Toolkit
              </span>
            </div>
            <h1 className="font-display text-5xl leading-tight text-white sm:text-6xl">
              Direct cinematic AI stories with{" "}
              <span className="bg-gradient-to-r from-accent-blue via-accent-purple to-accent-pink bg-clip-text text-transparent">
                Kling Studio
              </span>
            </h1>
            <p className="text-lg text-white/70">
              A launchpad for filmmakers exploring ByteDance’s Kling model. Master prompt writing,
              dial-in motion language, and deliver studio-grade sequences faster than ever.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#workflows"
                className="rounded-full bg-gradient-to-tr from-accent-blue to-accent-purple px-6 py-3 text-sm font-semibold text-black shadow-glow transition hover:scale-105"
              >
                Explore Workflow
              </a>
              <a
                href="#prompts"
                className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-accent-blue hover:text-accent-blue"
              >
                View Prompt Bank
              </a>
            </div>
            <dl className="grid gap-4 sm:grid-cols-3">
              <StatBadge label="Production-ready" value="4K @ 30s" />
              <StatBadge label="Prompt Recipes" value="48+" />
              <StatBadge label="Render Turnaround" value="8 min avg" />
            </dl>
          </div>
          <div className="relative">
            <div className="absolute -top-20 right-12 h-40 w-40 rounded-full bg-accent-blue/30 blur-3xl" />
            <div className="absolute -bottom-12 left-0 h-48 w-48 rounded-full bg-accent-purple/40 blur-3xl" />
            <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-white/5 shadow-glow">
              <div className="bg-[radial-gradient(circle_at_top,rgba(255,122,214,0.25),transparent_65%)]">
                <div className="space-y-6 px-8 py-10">
                  <div className="flex items-center justify-between text-xs uppercase tracking-wide text-white/60">
                    <span>Director Console</span>
                    <span>Session #127</span>
                  </div>
                  <div className="space-y-4">
                    <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                      <p className="text-sm text-accent-blue">
                        “Hyperlapse over neon rooftop market, lens flare dancing across chrome, rain
                        scattering as protagonist spins, f/2.0 bokeh.”
                      </p>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded-2xl border border-accent-blue/30 bg-black/30 p-4">
                        <p className="text-[11px] uppercase tracking-wide text-white/50">
                          Motion Profile
                        </p>
                        <p className="mt-2 text-sm text-white">Drone Orbit • 22s</p>
                      </div>
                      <div className="rounded-2xl border border-accent-purple/30 bg-black/30 p-4">
                        <p className="text-[11px] uppercase tracking-wide text-white/50">
                          Subject Lock
                        </p>
                        <p className="mt-2 text-sm text-white">Hero v3 • Outfit B</p>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                    <p className="text-xs uppercase tracking-wide text-white/50">Render Timeline</p>
                    <div className="mt-3 h-2 rounded-full bg-white/10">
                      <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-accent-blue to-accent-pink" />
                    </div>
                    <p className="mt-2 text-xs text-white/60">ETA: 6 minutes remaining</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="capabilities" className="space-y-10">
          <SectionHeader
            eyebrow="Capabilities"
            title="Leverage Kling’s cinematic toolset"
            description="Tap into motion physics, narrative continuity, and photoreal textures tuned for big-screen storytelling."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {capabilityHighlights.map((capability) => (
              <GlowCard
                key={capability.title}
                title={capability.title}
                description={capability.description}
                footer={capability.footer}
              />
            ))}
          </div>
        </section>

        <section id="workflows" className="space-y-10">
          <SectionHeader
            eyebrow="Workflow"
            title="From storyboard to final cut in under 90 minutes"
            description="Use our production-ready workflow to move from concept to delivery with predictable quality."
          />
          <Timeline steps={workflowSteps} />
        </section>

        <section id="prompts" className="space-y-10">
          <SectionHeader
            eyebrow="Prompt Bank"
            title="Featured prompt recipes"
            description="Battle-tested prompts crafted by directors to unlock Kling’s most cinematic results."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {promptRecipes.map((recipe) => (
              <PromptCard
                key={recipe.title}
                title={recipe.title}
                prompt={recipe.prompt}
                tips={recipe.tips}
              />
            ))}
          </div>
        </section>

        <section id="showcase" className="space-y-10">
          <SectionHeader
            eyebrow="Showcase"
            title="Latest Kling Studio renders"
            description="A curated reel of scenes demonstrating lighting finesse, camera choreography, and subject fidelity."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {showcaseClips.map((clip) => (
              <ShowcaseCard
                key={clip.title}
                title={clip.title}
                summary={clip.summary}
                tags={clip.tags}
                aspect={clip.aspect}
              />
            ))}
          </div>
        </section>

        <section id="resources" className="space-y-10">
          <SectionHeader
            eyebrow="Playbook"
            title="Frequently asked"
            description="Essential knowledge for new directors adopting Kling into their production stack."
          />
          <FAQSection items={faqs} />
        </section>

        <section id="cta" className="relative overflow-hidden rounded-3xl border border-accent-purple/40 bg-gradient-to-br from-accent-blue/20 via-accent-purple/10 to-accent-pink/20 p-10">
          <div className="absolute -top-24 right-12 h-48 w-48 rounded-full bg-accent-blue/30 blur-3xl" />
          <div className="absolute -bottom-32 left-10 h-56 w-56 rounded-full bg-accent-pink/30 blur-3xl" />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-3">
              <h2 className="font-display text-3xl text-white">
                Join the next Kling Studio lab
              </h2>
              <p className="max-w-2xl text-sm text-white/80">
                Receive weekly breakdowns of cinematic techniques, downloadable project files, and
                behind-the-scenes render settings from top creators.
              </p>
            </div>
            <form className="flex flex-col gap-3 rounded-2xl border border-white/20 bg-black/30 p-4 shadow-glow sm:flex-row sm:items-center">
              <input
                type="email"
                required
                placeholder="name@studio.com"
                className="min-w-[240px] rounded-full border border-white/20 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-accent-blue focus:outline-none focus:ring-2 focus:ring-accent-blue/60"
              />
              <button
                type="submit"
                className="rounded-full bg-gradient-to-tr from-accent-blue to-accent-purple px-6 py-3 text-sm font-semibold text-black shadow-glow transition hover:scale-[1.02]"
              >
                Request Access
              </button>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
