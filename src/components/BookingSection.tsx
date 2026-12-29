import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, Mail, MessageCircle, Send } from "lucide-react";
import {
  AD_FORMATS,
  ECOSYSTEM_PROPERTIES,
  ZDOTS_CONTACT,
  buildWhatsAppUrl,
} from "../data/adsData";

interface BookingSectionProps {
  selectedPlan: string;
}

export function BookingSection({ selectedPlan }: BookingSectionProps) {
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [contact, setContact] = useState("");
  const [targetApp, setTargetApp] = useState("Crkle");
  const [format, setFormat] = useState(AD_FORMATS[0].name);
  const [packageChoice, setPackageChoice] = useState(selectedPlan || "Ecosystem Growth");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedPlan) {
      setPackageChoice(selectedPlan);
    }
  }, [selectedPlan]);

  const composeSummary = () => {
    return [
      "Hello ZDOTS Ads Team!",
      "",
      `Name: ${name || "Not provided"}`,
      `Brand / Business: ${brand || "Not provided"}`,
      `Email / Phone: ${contact || "Not provided"}`,
      `Target App / Property: ${targetApp}`,
      `Preferred Ad Format: ${format}`,
      `Package: ${packageChoice}`,
      notes ? `Campaign Notes: ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const message = composeSummary();
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  const emailSubject = encodeURIComponent(`ZDOTS Ads Campaign Inquiry — ${brand || "New Brand"}`);
  const emailBody = encodeURIComponent(composeSummary());
  const mailtoHref = `mailto:${ZDOTS_CONTACT.email}?subject=${emailSubject}&body=${emailBody}`;

  return (
    <section id="book" className="border-t border-line/60 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Info Column */}
          <div className="lg:col-span-5">
            <p className="eyebrow font-mono uppercase tracking-[0.08em] text-accent">
              Launch Your Campaign
            </p>
            <h2 className="headline-lg mt-2.5 text-ink">
              Book your ad slot today.
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-mute">
              Tell us which ZDOTS app or website you want to advertise on—like{" "}
              <strong className="font-semibold text-ink">Crkle</strong>—and our team will respond
              promptly with slot availability, media kit, and launch timeline.
            </p>

            <div className="mt-8 space-y-3.5">
              <a
                href={buildWhatsAppUrl(
                  "Hi ZDOTS Ads! I'd like to discuss advertising on Crkle and ZDOTS apps."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-line/80 bg-mist/60 p-4 transition-colors hover:border-accent/50 hover:bg-mist"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#25D366]">
                    <MessageCircle className="size-5" />
                  </span>
                  <div>
                    <p className="text-[14px] font-semibold text-ink">Direct WhatsApp Desk</p>
                    <p className="text-[13px] text-mute">
                      Fastest response · {ZDOTS_CONTACT.whatsappHandle}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-[12px] text-accent">Chat →</span>
              </a>

              <a
                href={`mailto:${ZDOTS_CONTACT.email}`}
                className="flex items-center justify-between rounded-2xl border border-line/80 bg-mist/60 p-4 transition-colors hover:border-accent/50 hover:bg-mist"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-accent/15 text-accent">
                    <Mail className="size-5" />
                  </span>
                  <div>
                    <p className="text-[14px] font-semibold text-ink">Email Advertising Team</p>
                    <p className="text-[13px] text-mute">{ZDOTS_CONTACT.email}</p>
                  </div>
                </div>
                <span className="font-mono text-[12px] text-accent">Mail →</span>
              </a>

              <a
                href={ZDOTS_CONTACT.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-line/80 bg-mist/60 p-4 transition-colors hover:border-accent/50 hover:bg-mist"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-[#2997ff]/15 text-[#2997ff]">
                    <Send className="size-5" />
                  </span>
                  <div>
                    <p className="text-[14px] font-semibold text-ink">Telegram Channel</p>
                    <p className="text-[13px] text-mute">@zdotsnet</p>
                  </div>
                </div>
                <span className="font-mono text-[12px] text-accent">Open →</span>
              </a>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-line/80 bg-mist/45 p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="ads-name"
                    className="mb-1.5 block text-[13px] font-medium text-ink"
                  >
                    Your Name *
                  </label>
                  <input
                    id="ads-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rahim Ahmed"
                    className="h-11 w-full rounded-xl border border-line bg-surface px-3.5 text-[14px] text-ink placeholder:text-soft focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ads-brand"
                    className="mb-1.5 block text-[13px] font-medium text-ink"
                  >
                    Brand / Company *
                  </label>
                  <input
                    id="ads-brand"
                    type="text"
                    required
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="e.g. Apex Tech BD"
                    className="h-11 w-full rounded-xl border border-line bg-surface px-3.5 text-[14px] text-ink placeholder:text-soft focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ads-contact"
                    className="mb-1.5 block text-[13px] font-medium text-ink"
                  >
                    WhatsApp or Email *
                  </label>
                  <input
                    id="ads-contact"
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="+880 1XXX-XXXXXX or email"
                    className="h-11 w-full rounded-xl border border-line bg-surface px-3.5 text-[14px] text-ink placeholder:text-soft focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ads-target"
                    className="mb-1.5 block text-[13px] font-medium text-ink"
                  >
                    Target ZDOTS Property
                  </label>
                  <select
                    id="ads-target"
                    value={targetApp}
                    onChange={(e) => setTargetApp(e.target.value)}
                    className="h-11 w-full rounded-xl border border-line bg-surface px-3.5 text-[14px] text-ink focus:border-accent focus:outline-none"
                  >
                    <option value="Full ZDOTS Ecosystem (All Apps & Websites)">
                      Full ZDOTS Ecosystem (All Apps &amp; Sites)
                    </option>
                    {ECOSYSTEM_PROPERTIES.map((prop) => (
                      <option key={prop.id} value={prop.name}>
                        {prop.name} ({prop.category})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="ads-format"
                    className="mb-1.5 block text-[13px] font-medium text-ink"
                  >
                    Preferred Ad Format
                  </label>
                  <select
                    id="ads-format"
                    value={format}
                    onChange={(e) => setFormat(e.target.value)}
                    className="h-11 w-full rounded-xl border border-line bg-surface px-3.5 text-[14px] text-ink focus:border-accent focus:outline-none"
                  >
                    {AD_FORMATS.map((f) => (
                      <option key={f.id} value={f.name}>
                        {f.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="ads-package"
                    className="mb-1.5 block text-[13px] font-medium text-ink"
                  >
                    Campaign Package
                  </label>
                  <select
                    id="ads-package"
                    value={packageChoice}
                    onChange={(e) => setPackageChoice(e.target.value)}
                    className="h-11 w-full rounded-xl border border-line bg-surface px-3.5 text-[14px] text-ink focus:border-accent focus:outline-none"
                  >
                    <option value="Starter Spotlight ($49/week)">Starter Spotlight ($49/week)</option>
                    <option value="Ecosystem Growth ($149/month)">Ecosystem Growth ($149/month)</option>
                    <option value="Ecosystem Takeover (Custom)">Ecosystem Takeover (Custom)</option>
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="ads-notes"
                  className="mb-1.5 block text-[13px] font-medium text-ink"
                >
                  Campaign Goals / Destination Link
                </label>
                <textarea
                  id="ads-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share your website/offer link, target start date, or let us know if you need banner design..."
                  className="w-full rounded-xl border border-line bg-surface p-3.5 text-[14px] text-ink placeholder:text-soft focus:border-accent focus:outline-none"
                />
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-accent px-6 text-[15px] font-medium text-white transition-[background-color,transform] duration-200 ease-apple hover:bg-[#0077ed] active:scale-[0.98]"
                >
                  <MessageCircle className="size-4" />
                  Send Brief via WhatsApp
                </button>
                <a
                  href={mailtoHref}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line bg-surface px-6 text-[15px] font-medium text-ink transition-colors hover:bg-mist"
                >
                  <Mail className="size-4" />
                  Send via Email
                </a>
              </div>

              {submitted && (
                <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#30d158]/30 bg-[#30d158]/10 px-4 py-3 text-[13px] text-ink">
                  <CheckCircle2 className="size-4 shrink-0 text-[#30d158]" />
                  <span>
                    Campaign brief prepared in WhatsApp! You can also email us directly at{" "}
                    <strong>{ZDOTS_CONTACT.email}</strong>.
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
