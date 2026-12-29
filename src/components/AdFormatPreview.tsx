import { useState } from "react";
import { Check, ExternalLink, Sparkles } from "lucide-react";
import { AD_FORMATS, type AdFormatSpec } from "../data/adsData";

function FormatMockup({ format }: { format: AdFormatSpec }) {
  if (format.id === "native-feed") {
    return (
      <div className="mx-auto w-full max-w-[340px] rounded-[28px] border border-line bg-surface p-4 shadow-xl">
        <div className="mb-3 flex items-center justify-between border-b border-line/60 pb-2.5">
          <span className="text-[14px] font-semibold tracking-tight text-ink">Crkle Feed</span>
          <span className="font-mono text-[10px] uppercase text-soft">Live Preview</span>
        </div>
        {/* Mock organic post */}
        <div className="mb-3 rounded-2xl bg-mist p-3 opacity-60">
          <div className="flex items-center gap-2">
            <div className="size-6 rounded-full bg-line" />
            <div className="h-2.5 w-24 rounded bg-line" />
          </div>
          <div className="mt-2 h-2 w-full rounded bg-line/80" />
          <div className="mt-1.5 h-2 w-3/4 rounded bg-line/80" />
        </div>
        {/* Sponsored Native Ad Card */}
        <div className="rounded-2xl border border-accent/40 bg-gradient-to-b from-accent/[0.08] to-surface p-3.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex size-7 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-white">
                YB
              </div>
              <div>
                <p className="text-[12px] font-semibold text-ink">Your Brand</p>
                <p className="font-mono text-[10px] text-accent">Sponsored · Crkle</p>
              </div>
            </div>
            <Sparkles className="size-3.5 text-accent" />
          </div>
          <div className="mt-3 flex h-28 items-center justify-center rounded-xl bg-gradient-to-tr from-[#0071e3] to-[#8e5cff] p-4 text-center text-white">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider opacity-85">
                1200 × 628 Native Visual
              </p>
              <p className="mt-1 text-[15px] font-semibold">Launch Your Offer Here</p>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <p className="text-[11px] text-mute">Direct click-through to Web / WhatsApp</p>
            <span className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-[11px] font-medium text-white">
              Shop Now
              <ExternalLink className="size-2.5" />
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (format.id === "banner") {
    return (
      <div className="mx-auto w-full max-w-[440px] rounded-2xl border border-line bg-surface p-4 shadow-xl">
        <div className="mb-3 flex items-center gap-1.5 border-b border-line/60 pb-2.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-2 font-mono text-[11px] text-soft">jobs.zdots.net / shop.zdots.net</span>
        </div>
        {/* Adaptive Top Banner */}
        <div className="flex items-center justify-between gap-3 rounded-xl border border-accent/40 bg-gradient-to-r from-[#0071e3]/15 via-[#8e5cff]/15 to-[#0a84ff]/10 px-4 py-3">
          <div>
            <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-accent">
              AD · 728×90 ADAPTIVE BANNER
            </span>
            <p className="text-[13px] font-semibold text-ink">
              Promote your service across ZDOTS web portals
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-accent px-3 py-1.5 text-[11px] font-medium text-white">
            Learn More
          </span>
        </div>
        {/* Page content skeleton */}
        <div className="mt-4 space-y-2.5 opacity-55">
          <div className="h-3 w-1/3 rounded bg-line" />
          <div className="grid grid-cols-2 gap-2.5">
            <div className="h-20 rounded-xl bg-mist" />
            <div className="h-20 rounded-xl bg-mist" />
          </div>
          <div className="h-14 rounded-xl bg-mist" />
        </div>
      </div>
    );
  }

  if (format.id === "interstitial") {
    return (
      <div className="mx-auto w-full max-w-[300px] rounded-[32px] border border-line bg-[#0a0a0c] p-4 text-white shadow-2xl">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[10px]">
            Sponsored
          </span>
          <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] text-white/75">
            Skip in 3s
          </span>
        </div>
        <div className="mt-6 flex h-56 flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-[#0071e3] via-[#5e5ce6] to-[#ff5c8a] p-5 text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/80">
            100% Share of Voice
          </p>
          <h4 className="mt-2 text-[22px] font-semibold leading-tight">
            Full-Screen Brand Takeover
          </h4>
          <p className="mt-2 text-[12px] text-white/85">
            Ideal for product launches, sales &amp; app installs inside Crkle.
          </p>
        </div>
        <div className="mt-4 flex h-10 items-center justify-center rounded-full bg-white text-[13px] font-semibold text-[#1d1d1f]">
          Explore Offer
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[380px] rounded-2xl border border-line bg-surface p-5 shadow-xl">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[13px] font-semibold text-ink">Featured Partners</span>
        <span className="font-mono text-[10px] uppercase text-accent">Pinned Slot</span>
      </div>
      <div className="rounded-2xl border border-accent/40 bg-mist p-4">
        <div className="flex items-start gap-3.5">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0a84ff] to-[#30d158] font-mono text-[13px] font-bold text-white">
            AD
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <p className="text-[15px] font-semibold text-ink">Verified Partner Brand</p>
              <span className="rounded-full bg-accent/15 px-2 py-0.5 font-mono text-[9px] font-semibold text-accent">
                FEATURED
              </span>
            </div>
            <p className="mt-1 text-[12px] leading-relaxed text-mute">
              Pinned at the top of ZDOTS Shop, ZDOTS Jobs, or Crkle Explore for high-intent discovery.
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-[12px] font-semibold text-accent">
              Visit Partner
              <ExternalLink className="size-3" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AdFormatPreview() {
  const [selectedId, setSelectedId] = useState<AdFormatSpec["id"]>("native-feed");
  const active = AD_FORMATS.find((f) => f.id === selectedId) ?? AD_FORMATS[0];

  return (
    <section id="formats" className="border-y border-line/60 bg-mist/40 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="eyebrow font-mono uppercase tracking-[0.08em] text-accent">
            Interactive Preview
          </p>
          <h2 className="headline-lg mt-2.5 text-ink">
            Ad formats built for clean UI.
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-mute">
            Select a format below to preview how your creative appears inside Crkle and ZDOTS web
            properties.
          </p>
        </div>

        {/* Format Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {AD_FORMATS.map((item) => {
            const isSelected = item.id === active.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`rounded-full px-4 py-2 text-[14px] font-medium transition-[background-color,color,border-color] duration-200 ${
                  isSelected
                    ? "bg-ink text-surface"
                    : "border border-line bg-surface text-mute hover:text-ink"
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>

        {/* Preview Stage + Specs */}
        <div className="mt-8 grid grid-cols-1 items-center gap-8 rounded-3xl border border-line/70 bg-surface p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <FormatMockup format={active} />
          </div>

          <div className="lg:col-span-6">
            <span className="inline-block rounded-full bg-accent/12 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-accent">
              {active.tag}
            </span>
            <h3 className="headline-md mt-4 text-ink">{active.name}</h3>
            <p className="mt-3 text-[16px] leading-relaxed text-mute">{active.description}</p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-line/70 bg-mist/60 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-soft">
                  Recommended Size
                </p>
                <p className="mt-1 text-[13px] font-semibold text-ink">{active.dimensions}</p>
              </div>
              <div className="rounded-2xl border border-line/70 bg-mist/60 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-soft">
                  Engagement Benchmark
                </p>
                <p className="mt-1 text-[13px] font-semibold text-ink">{active.avgCtr}</p>
              </div>
            </div>

            <ul className="mt-6 space-y-2.5">
              {active.highlights.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-[14px] text-ink">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                    <Check className="size-3" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
