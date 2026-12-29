import { ArrowRight, Check } from "lucide-react";
import { AD_PACKAGES } from "../data/adsData";

interface PricingSectionProps {
  onSelectPlan: (planName: string) => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  return (
    <section id="pricing" className="border-t border-line/60 bg-mist/40 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow font-mono uppercase tracking-[0.08em] text-accent">
            Campaign Packages
          </p>
          <h2 className="headline-lg mt-2.5 text-ink">
            Simple, transparent ad slots.
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-mute">
            Start with a single-app spotlight on Crkle or scale across the entire ZDOTS ecosystem.
            Custom local BDT &amp; USD invoicing available.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {AD_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative flex flex-col justify-between rounded-3xl border p-7 transition-[transform,border-color] duration-300 ease-apple hover:-translate-y-1 ${
                pkg.highlighted
                  ? "border-accent bg-surface shadow-xl ring-1 ring-accent/30"
                  : "border-line/80 bg-surface"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-accent">
                    {pkg.badge}
                  </span>
                  {pkg.highlighted && (
                    <span className="rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-medium text-white">
                      Recommended
                    </span>
                  )}
                </div>

                <h3 className="mt-3 text-[24px] font-semibold tracking-tight text-ink">
                  {pkg.name}
                </h3>

                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="text-[40px] font-semibold tracking-tight text-ink">
                    {pkg.price}
                  </span>
                  <span className="text-[14px] text-mute">{pkg.period}</span>
                </div>

                <p className="mt-3 text-[14px] leading-relaxed text-mute">
                  {pkg.description}
                </p>

                <ul className="mt-6 space-y-3 border-t border-line/60 pt-6">
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-[14px] text-ink">
                      <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                        <Check className="size-2.5" strokeWidth={3} />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectPlan(pkg.name)}
                className={`mt-8 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full text-[15px] font-medium transition-[background-color,color,transform] duration-200 ease-apple active:scale-[0.98] ${
                  pkg.highlighted
                    ? "bg-accent text-white hover:bg-[#0077ed]"
                    : "border border-line bg-mist text-ink hover:border-ink/30 hover:bg-mist-hover"
                }`}
              >
                {pkg.ctaText}
                <ArrowRight className="size-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
