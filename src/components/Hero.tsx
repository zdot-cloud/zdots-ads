import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Radio, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { buildWhatsAppUrl } from "../data/adsData";

const HERO_STATS = [
  {
    label: "Flagship Network",
    value: "Crkle + ZDOTS Suite",
    icon: Radio,
    color: "text-[#0a84ff]",
  },
  {
    label: "Campaign Launch",
    value: "< 24 Hours",
    icon: Zap,
    color: "text-[#30d158]",
  },
  {
    label: "Ad Experience",
    value: "Native & Non-Intrusive",
    icon: Sparkles,
    color: "text-[#8e5cff]",
  },
  {
    label: "Brand Safety",
    value: "100% ZDOTS-Owned",
    icon: ShieldCheck,
    color: "text-[#ff9f0a]",
  },
];

export function Hero() {
  const quickWhatsApp = buildWhatsAppUrl(
    "Hello ZDOTS Ads team! I want to advertise my brand across Crkle & ZDOTS apps/websites. Please share available slots and rates."
  );

  return (
    <section className="relative overflow-hidden border-b border-line/60 pb-20 pt-16 sm:pb-28 sm:pt-24">
      {/* Subtle Apple-style radial accent glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 mx-auto h-[420px] max-w-4xl rounded-full bg-accent/[0.09] blur-[110px] dark:bg-accent/[0.16]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-4xl text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-line/80 bg-mist/90 px-3.5 py-1.5 backdrop-blur-sm">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#30d158] opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-[#30d158]" />
            </span>
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-mute">
              Live Ad Inventory · Crkle &amp; ZDOTS Ecosystem
            </span>
          </div>

          <h1 className="headline-xl text-ink">
            Put your brand inside{" "}
            <span className="bg-gradient-to-r from-[#0071e3] via-[#2997ff] to-[#8e5cff] bg-clip-text text-transparent">
              every ZDOTS app.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-[17px] leading-relaxed text-mute sm:text-[20px]">
            Reach engaged users directly inside <strong className="font-semibold text-ink">Crkle</strong> and
            ZDOTS-powered websites &amp; applications. Crisp native placements, fast managed launch, and direct
            WhatsApp booking.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <a
              href={quickWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-7 text-[16px] font-medium text-white shadow-sm transition-[background-color,transform] duration-300 ease-apple hover:bg-[#0077ed] active:scale-[0.97] sm:w-auto"
            >
              <MessageCircle className="size-4" />
              Book via WhatsApp
            </a>
            <a
              href="#book"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-line bg-surface px-7 text-[16px] font-medium text-ink transition-[background-color,border-color,transform] duration-300 ease-apple hover:border-ink/30 hover:bg-mist active:scale-[0.97] sm:w-auto"
            >
              Request Campaign Quote
              <ArrowRight className="size-4" />
            </a>
          </div>
        </motion.div>

        {/* Capability / Reach Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {HERO_STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-line/70 bg-mist/60 p-5 backdrop-blur-sm transition-colors duration-200 hover:bg-mist"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-soft">
                    {stat.label}
                  </span>
                  <Icon className={`size-4 ${stat.color}`} aria-hidden="true" />
                </div>
                <p className="mt-2.5 text-[16px] font-semibold tracking-tight text-ink">
                  {stat.value}
                </p>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
