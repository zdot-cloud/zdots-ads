import { ArrowUpRight, Globe, Layers, Smartphone } from "lucide-react";
import { ECOSYSTEM_PROPERTIES } from "../data/adsData";

export function EcosystemSection() {
  return (
    <section id="ecosystem" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="eyebrow font-mono uppercase tracking-[0.08em] text-accent">
            The ZDOTS Network
          </p>
          <h2 className="headline-lg mt-2.5 text-ink">
            Where your ads go live.
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-mute">
            Every placement runs inside first-party ZDOTS apps and websites—giving your brand clean,
            uncluttered visibility in front of real, active users.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ECOSYSTEM_PROPERTIES.map((prop, index) => (
            <div
              key={prop.id}
              className={`group relative flex flex-col justify-between rounded-3xl border border-line/70 bg-mist/55 p-6 transition-[transform,border-color,background-color] duration-300 ease-apple hover:-translate-y-1 hover:border-accent/40 hover:bg-mist ${
                index === 0 ? "md:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="inline-block size-2.5 rounded-full"
                      style={{ backgroundColor: prop.accentColor }}
                    />
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-mute">
                      {prop.category}
                    </span>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] ${
                      prop.status === "Featured"
                        ? "bg-accent/15 text-accent"
                        : "bg-black/[0.06] text-mute dark:bg-white/[0.08]"
                    }`}
                  >
                    {prop.status}
                  </span>
                </div>

                <h3 className="mt-4 text-[24px] font-semibold tracking-tight text-ink">
                  {prop.name}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-mute">
                  {prop.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {prop.platforms.map((platform) => (
                    <span
                      key={platform}
                      className="inline-flex items-center gap-1 rounded-full border border-line/80 bg-surface px-2.5 py-1 text-[12px] font-medium text-ink"
                    >
                      {platform === "Android" ? (
                        <Smartphone className="size-3 text-mute" />
                      ) : platform === "Web" || platform === "Mobile Web" ? (
                        <Globe className="size-3 text-mute" />
                      ) : (
                        <Layers className="size-3 text-mute" />
                      )}
                      {platform}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-line/60 pt-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-soft">
                  Audience · {prop.audience}
                </p>
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {prop.placements.map((slot) => (
                      <span
                        key={slot}
                        className="rounded-md bg-black/[0.04] px-2 py-0.5 font-mono text-[11px] text-mute dark:bg-white/[0.06]"
                      >
                        {slot}
                      </span>
                    ))}
                  </div>
                  <a
                    href="#book"
                    className="inline-flex items-center gap-1 text-[13px] font-medium text-accent transition-opacity hover:opacity-80"
                  >
                    Reserve
                    <ArrowUpRight className="size-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
