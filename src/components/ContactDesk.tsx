import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Copy, Mail, MessageCircle, Send } from "lucide-react";
import { useState } from "react";
import { ZDOTS_CONTACT, buildWhatsAppUrl } from "../data/adsData";

const ECOSYSTEM_TAGS = [
  "Crkle",
  "ZDOTS Web Portals",
  "ZDOTS Mobile & Desktop Apps",
  "ZDOTS Ecosystem Services",
];

const AD_BRIEF_CHECKLIST = [
  "Your brand or business name & website/social link",
  "Which ZDOTS app or website you want to advertise on (e.g., Crkle)",
  "Your ad creative / details (poster, banner, or message copy)",
  "Preferred campaign duration & start date",
];

export function ContactDesk() {
  const [copied, setCopied] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    "Hello ZDOTS team! I would like to advertise across ZDOTS apps & websites (e.g., Crkle). Here are my ad details:"
  );

  const emailSubject = encodeURIComponent("Advertising Inquiry — ZDOTS Ads");
  const emailBody = encodeURIComponent(
    [
      "Hello ZDOTS Team,",
      "",
      "I would like to place an advertisement across ZDOTS apps / websites.",
      "",
      "Brand / Business Name:",
      "Target App / Website (e.g., Crkle):",
      "Destination Link (Website / WhatsApp / Page):",
      "Ad Details & Preferred Duration:",
      "",
      "Looking forward to hearing from you.",
    ].join("\n")
  );
  const mailtoHref = `mailto:${ZDOTS_CONTACT.email}?subject=${emailSubject}&body=${emailBody}`;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(ZDOTS_CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section className="relative overflow-hidden pb-24 pt-16 sm:pb-32 sm:pt-24">
      {/* Subtle Apple-style radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 mx-auto h-[420px] max-w-4xl rounded-full bg-accent/[0.09] blur-[110px] dark:bg-accent/[0.16]"
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-line/80 bg-mist/90 px-3.5 py-1.5 backdrop-blur-sm">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#30d158] opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-[#30d158]" />
            </span>
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-mute">
              Official Advertising Desk · ZDOTS
            </span>
          </div>

          <h1 className="headline-xl text-ink">
            Advertise with{" "}
            <span className="bg-gradient-to-r from-[#0071e3] via-[#2997ff] to-[#8e5cff] bg-clip-text text-transparent">
              ZDOTS.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-[17px] leading-relaxed text-mute sm:text-[20px]">
            Want to promote your brand inside <strong className="font-semibold text-ink">Crkle</strong> and
            other <strong className="font-semibold text-ink">ZDOTS</strong> apps &amp; websites? Contact our
            team directly on <strong className="font-semibold text-ink">WhatsApp</strong> or{" "}
            <strong className="font-semibold text-ink">Email</strong> with your complete ad details.
          </p>

          {/* Ecosystem pills */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
            {ECOSYSTEM_TAGS.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-line/80 bg-mist/70 px-3.5 py-1 font-mono text-[11px] font-medium text-mute"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Primary Contact Cards */}
        <motion.div
          id="contact"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {/* WhatsApp Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-line/80 bg-mist/55 p-7 transition-[transform,border-color,background-color] duration-300 ease-apple hover:-translate-y-1 hover:border-[#25D366]/50 hover:bg-mist sm:p-8">
            <div>
              <div className="flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-[#25D366]/15 text-[#25D366]">
                  <MessageCircle className="size-6" />
                </span>
                <span className="rounded-full bg-[#25D366]/15 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#1fa855] dark:text-[#30d158]">
                  Fastest Reply
                </span>
              </div>

              <h2 className="mt-6 text-[26px] font-semibold tracking-tight text-ink">
                Contact on WhatsApp
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-mute">
                Message ZDOTS directly on WhatsApp and share your brand, target app (e.g., Crkle),
                and ad details to get started right away.
              </p>

              <p className="mt-4 font-mono text-[13px] text-soft">
                WhatsApp:{" "}
                <span className="font-medium text-ink">{ZDOTS_CONTACT.whatsappDisplay}</span>{" "}
                <span className="text-mute">({ZDOTS_CONTACT.whatsappHandle})</span>
              </p>
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-6 text-[15px] font-medium text-white transition-[background-color,transform] duration-200 ease-apple hover:bg-[#0077ed] active:scale-[0.98]"
            >
              <MessageCircle className="size-4" />
              Message ZDOTS on WhatsApp
              <ArrowUpRight className="size-4" />
            </a>
          </div>

          {/* Email Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-line/80 bg-mist/55 p-7 transition-[transform,border-color,background-color] duration-300 ease-apple hover:-translate-y-1 hover:border-accent/50 hover:bg-mist sm:p-8">
            <div>
              <div className="flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                  <Mail className="size-6" />
                </span>
                <span className="rounded-full bg-accent/12 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-accent">
                  Full Ad Details
                </span>
              </div>

              <h2 className="mt-6 text-[26px] font-semibold tracking-tight text-ink">
                Send Details via Email
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-mute">
                Email your complete advertisement brief, posters, links, and campaign requirements
                directly to the ZDOTS team.
              </p>

              <div className="mt-4 flex items-center gap-2">
                <span className="font-mono text-[14px] font-medium text-ink">
                  {ZDOTS_CONTACT.email}
                </span>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1 rounded-full border border-line bg-surface px-2.5 py-0.5 text-[11px] font-medium text-mute transition-colors hover:text-ink"
                >
                  {copied ? (
                    <>
                      <CheckCircle2 className="size-3 text-[#30d158]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="size-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            <a
              href={mailtoHref}
              className="mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-line bg-surface px-6 text-[15px] font-medium text-ink transition-[background-color,border-color,transform] duration-200 ease-apple hover:border-ink/30 hover:bg-mist-hover active:scale-[0.98]"
            >
              <Mail className="size-4" />
              Email {ZDOTS_CONTACT.email}
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </motion.div>

        {/* Simple Checklist: What to include in your Email / WhatsApp */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 rounded-3xl border border-line/70 bg-mist/35 p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
            <div className="max-w-sm">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-accent">
                Before You Message
              </p>
              <h3 className="mt-2 text-[20px] font-semibold tracking-tight text-ink">
                What to include in your Email or WhatsApp
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-mute">
                Sending these details upfront helps our team review and respond faster.
              </p>
            </div>

            <ul className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
              {AD_BRIEF_CHECKLIST.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-2xl border border-line/60 bg-surface p-3.5 text-[14px] leading-snug text-ink"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line/60 pt-5 text-[13px] text-mute">
            <span>Prefer Telegram? Reach ZDOTS on Telegram as well.</span>
            <a
              href={ZDOTS_CONTACT.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-accent hover:underline"
            >
              <Send className="size-3.5" />
              @zdotsnet
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
