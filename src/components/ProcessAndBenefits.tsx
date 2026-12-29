import { BarChart3, Layers, Palette, Rocket, ShieldCheck, Target } from "lucide-react";

const PILLARS = [
  {
    title: "Direct First-Party Audience",
    description:
      "No third-party ad-network clutter. Reach real users actively using Crkle and ZDOTS products every day.",
    icon: Target,
    color: "text-[#0a84ff]",
  },
  {
    title: "Clean, High-Attention UI",
    description:
      "Every ad slot is engineered into our Apple-inspired interface so your creative stands out naturally.",
    icon: Layers,
    color: "text-[#8e5cff]",
  },
  {
    title: "Studio Creative Support",
    description:
      "Need posters or motion ads? ZDOTS Studio designs custom creatives tailored for Crkle & web placements.",
    icon: Palette,
    color: "text-[#ff5c8a]",
  },
  {
    title: "Transparent Reporting",
    description:
      "Track impressions, clicks, and CTR with clear summaries and full UTM tracking support.",
    icon: BarChart3,
    color: "text-[#30d158]",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Choose Your Placement & Goal",
    description:
      "Pick Crkle, a specific ZDOTS web portal, or the full ecosystem—and select your ideal ad format and duration.",
    icon: ShieldCheck,
  },
  {
    step: "02",
    title: "Share Creative or Let Us Design",
    description:
      "Send your banner, copy, and destination link via WhatsApp or our booking form—or request a ZDOTS Studio design.",
    icon: Palette,
  },
  {
    step: "03",
    title: "Go Live Within 24 Hours",
    description:
      "Our team deploys your campaign across the selected ZDOTS inventory and shares performance updates.",
    icon: Rocket,
  },
];

export function ProcessAndBenefits() {
  return (
    <section id="process" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="eyebrow font-mono uppercase tracking-[0.08em] text-accent">
            Why ZDOTS Ads
          </p>
          <h2 className="headline-lg mt-2.5 text-ink">
            Built for visibility, not noise.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-3xl border border-line/70 bg-mist/55 p-6 transition-colors duration-200 hover:bg-mist"
              >
                <div className="inline-flex size-10 items-center justify-center rounded-2xl border border-line/80 bg-surface">
                  <Icon className={`size-5 ${item.color}`} />
                </div>
                <h3 className="mt-5 text-[18px] font-semibold tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-mute">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* 3-Step Process */}
        <div className="mt-20 rounded-3xl border border-line/70 bg-mist/40 p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.08em] text-accent">
                How It Works
              </p>
              <h3 className="headline-md mt-2 text-ink">From inquiry to live in 3 steps.</h3>
            </div>
            <a
              href="#book"
              className="text-[14px] font-medium text-accent hover:underline"
            >
              Start step 1 now →
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {STEPS.map((s) => (
              <div
                key={s.step}
                className="rounded-2xl border border-line/70 bg-surface p-6"
              >
                <span className="font-mono text-[12px] font-semibold text-accent">
                  STEP {s.step}
                </span>
                <h4 className="mt-3 text-[18px] font-semibold tracking-tight text-ink">
                  {s.title}
                </h4>
                <p className="mt-2 text-[14px] leading-relaxed text-mute">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
