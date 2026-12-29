export const ZDOTS_CONTACT = {
  brandName: "ZDOTS Ads",
  parentBrand: "ZDOTS",
  parentUrl: "https://zdots.net",
  email: "contact@zdots.net",
  // Replace with your exact WhatsApp number in international format (digits only, e.g. "8801XXXXXXXXX")
  whatsappNumber: "",
  whatsappHandle: "@zdotsofficial",
  telegramUrl: "https://t.me/zdotsnet",
  discordUrl: "https://discord.gg/3kj2JdS9Mx",
  githubUrl: "https://github.com/zdot-cloud",
  linkedinUrl: "https://www.linkedin.com/company/zdots",
  instagramUrl: "https://www.instagram.com/zdotsofficial/",
  youtubeUrl: "https://www.youtube.com/@zdotsofficial",
  xUrl: "https://x.com/zdotsnet",
};

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  if (ZDOTS_CONTACT.whatsappNumber.trim()) {
    return `https://wa.me/${ZDOTS_CONTACT.whatsappNumber.replace(/\D/g, "")}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}

export interface EcosystemProperty {
  id: string;
  name: string;
  category: string;
  platforms: string[];
  status: "Live Inventory" | "Featured" | "Expanding";
  description: string;
  audience: string;
  placements: string[];
  accentColor: string;
}

export const ECOSYSTEM_PROPERTIES: EcosystemProperty[] = [
  {
    id: "crkle",
    name: "Crkle",
    category: "Social & Community App",
    platforms: ["Android", "Windows", "Web"],
    status: "Featured",
    description:
      "Flagship ZDOTS social & communication platform with high daily session times, active feeds, and engaged tech-savvy communities.",
    audience: "Gen-Z, Creators & Everyday Mobile Users",
    placements: ["In-Feed Native Card", "Splash Interstitial", "Sponsored Spotlight"],
    accentColor: "#0a84ff",
  },
  {
    id: "zdots-jobs",
    name: "ZDOTS Jobs",
    category: "Career & Hiring Portal",
    platforms: ["Web", "Mobile Web"],
    status: "Live Inventory",
    description:
      "Targeted job board and talent network connecting skilled developers, designers, and professionals with growing companies.",
    audience: "Job Seekers, Tech Talent & Recruiters",
    placements: ["Featured Listing", "Top Banner", "Sidebar Card"],
    accentColor: "#30d158",
  },
  {
    id: "zdots-shop",
    name: "ZDOTS Shop",
    category: "Digital Commerce & Storefront",
    platforms: ["Web", "Mobile Web"],
    status: "Live Inventory",
    description:
      "High-intent shopping environment where users actively browse digital products, tools, and branded merchandise.",
    audience: "Online Shoppers & Digital Buyers",
    placements: ["Hero Carousel Slot", "Product Grid Native", "Checkout Banner"],
    accentColor: "#8e5cff",
  },
  {
    id: "zdots-link",
    name: "ZDOTS Link",
    category: "Smart Bio & Creator Links",
    platforms: ["Web"],
    status: "Live Inventory",
    description:
      "High-traffic link hubs shared across social bios, delivering crisp brand visibility to mobile-first visitors.",
    audience: "Social Media Traffic & Creator Followers",
    placements: ["Footer Brand Strip", "Sponsored Link Card"],
    accentColor: "#ff9f0a",
  },
  {
    id: "zdots-suite",
    name: "ZDOTS Web & Utility Suite",
    category: "Apps, Portals & Tools",
    platforms: ["Web", "Android", "Desktop"],
    status: "Expanding",
    description:
      "Cross-network reach across ZDOTS Task, Fit, Pay, and upcoming ZDOTS web applications from a single managed campaign.",
    audience: "Productivity, Utility & Agency Ecosystem Users",
    placements: ["Cross-App Banner", "Native Utility Card", "Ecosystem Takeover"],
    accentColor: "#ff5c8a",
  },
];

export interface AdFormatSpec {
  id: "native-feed" | "banner" | "interstitial" | "sponsored-spotlight";
  name: string;
  tag: string;
  placementContext: string;
  dimensions: string;
  bestFor: string;
  avgCtr: string;
  description: string;
  highlights: string[];
}

export const AD_FORMATS: AdFormatSpec[] = [
  {
    id: "native-feed",
    name: "In-Feed Native Card",
    tag: "CRKLE & FEED APPS",
    placementContext: "Blends seamlessly inside the Crkle home & explore feeds",
    dimensions: "1200 × 628 px (1.91:1) + Title & CTA",
    bestFor: "Brand discovery, app installs, product launches",
    avgCtr: "2.8% – 4.6% Est. CTR",
    description:
      "Matches the native card design of Crkle and ZDOTS feeds with a clean 'Sponsored' label—earning natural attention without disrupting user flow.",
    highlights: [
      "Zero banner blindness inside active feeds",
      "Custom headline, visual media & direct CTA button",
      "Supports external URLs, WhatsApp, or App Store links",
    ],
  },
  {
    id: "banner",
    name: "Adaptive Display Banner",
    tag: "WEB & APP HEADERS",
    placementContext: "Pinned top/bottom or inline across ZDOTS web portals",
    dimensions: "728 × 90 px (Desktop) · 320 × 100 px (Mobile)",
    bestFor: "Always-on brand awareness & recurring offers",
    avgCtr: "1.4% – 2.5% Est. CTR",
    description:
      "Lightweight, ultra-fast responsive banners engineered to keep ZDOTS websites crisp while maintaining continuous brand recall.",
    highlights: [
      "Automatic Light & Dark mode framing",
      "Instant load with zero layout shift",
      "Ideal for long-running weekly or monthly presence",
    ],
  },
  {
    id: "interstitial",
    name: "Full-Screen Splash / Interstitial",
    tag: "HIGH-IMPACT LAUNCH",
    placementContext: "Shown at natural transition moments in mobile & desktop apps",
    dimensions: "1080 × 1920 px (Mobile) · 1600 × 900 px (Desktop)",
    bestFor: "Flash sales, event announcements, major launches",
    avgCtr: "5.2% – 8.4% Est. CTR",
    description:
      "Unmissable full-viewport canvas with smart frequency capping so users stay delighted while your campaign captures 100% share of voice.",
    highlights: [
      "Frequency-capped for respectful user experience",
      "Supports rich poster art or short motion graphics",
      "Direct tap-through to landing page or WhatsApp",
    ],
  },
  {
    id: "sponsored-spotlight",
    name: "Sponsored Spotlight & Pin",
    tag: "ECOSYSTEM FEATURED",
    placementContext: "Pinned featured slot on ZDOTS Jobs, Shop & Crkle Explore",
    dimensions: "Square 800 × 800 px + Brand Badge",
    bestFor: "High-intent leads, featured products, hiring drives",
    avgCtr: "3.4% – 5.9% Est. CTR",
    description:
      "Positions your brand as a verified partner right where users are already making decisions—perfect for high-converting offers.",
    highlights: [
      "Verified partner badge & priority placement",
      "High purchase & inquiry intent context",
      "Optional creative design by ZDOTS Studio",
    ],
  },
];

export interface AdPackage {
  id: string;
  name: string;
  badge: string;
  price: string;
  period: string;
  description: string;
  highlighted?: boolean;
  features: string[];
  ctaText: string;
}

export const AD_PACKAGES: AdPackage[] = [
  {
    id: "starter",
    name: "Starter Spotlight",
    badge: "SINGLE APP",
    price: "$49",
    period: "/ week",
    description:
      "Test the ZDOTS network with targeted placements inside Crkle or any single ZDOTS web portal.",
    features: [
      "1 ZDOTS App or Website (e.g., Crkle)",
      "In-Feed Native or Adaptive Banner slot",
      "Direct link to Website or WhatsApp",
      "Campaign launch within 24 hours",
      "End-of-week impression & click summary",
    ],
    ctaText: "Book Starter",
  },
  {
    id: "growth",
    name: "Ecosystem Growth",
    badge: "MOST POPULAR",
    price: "$149",
    period: "/ month",
    highlighted: true,
    description:
      "Always-on visibility across Crkle and multiple ZDOTS web properties for consistent leads and brand growth.",
    features: [
      "Multi-property reach (Crkle + ZDOTS Web Suite)",
      "Native Feed + Banner + Sponsored Spotlight",
      "1 complimentary ad creative banner by ZDOTS Studio",
      "Bi-weekly performance & CTR report",
      "Priority WhatsApp campaign manager",
    ],
    ctaText: "Launch Growth",
  },
  {
    id: "takeover",
    name: "Ecosystem Takeover",
    badge: "CUSTOM SCALE",
    price: "Custom",
    period: "/ campaign",
    description:
      "Maximum share-of-voice across every ZDOTS app and website with custom motion creatives and full-screen splash slots.",
    features: [
      "100% network coverage across all ZDOTS apps & sites",
      "Full-Screen Splash Interstitial + Native + Banners",
      "Custom graphic & motion ad kit by ZDOTS Studio",
      "Dedicated slot reservation & exclusivity option",
      "Real-time optimization & custom reporting",
    ],
    ctaText: "Request Custom Quote",
  },
];

export const FAQ_ITEMS = [
  {
    question: "Where exactly will my ads appear?",
    answer:
      "Your ads run directly inside ZDOTS-owned applications and websites—including Crkle (Android, Windows & Web), ZDOTS Jobs, ZDOTS Shop, ZDOTS Link, and expanding ZDOTS utility apps. You can target a single app or run across the full ecosystem.",
  },
  {
    question: "How fast can my ad campaign go live?",
    answer:
      "Once you confirm your placement and share your creative via WhatsApp or the inquiry form, our team reviews and deploys your campaign within 24 hours.",
  },
  {
    question: "What if I don't have ad banners or visuals ready?",
    answer:
      "No problem—ZDOTS Studio can design high-converting static posters, UI-native cards, or animated motion ads tailored specifically for Crkle and ZDOTS placements.",
  },
  {
    question: "Can ads link directly to my WhatsApp, Facebook page, or website?",
    answer:
      "Yes. Every ad slot supports direct click-through URLs to your website, landing page, WhatsApp chat, App Store / Play Store listing, or social profile.",
  },
  {
    question: "How do I track ad performance?",
    answer:
      "We provide transparent impression, click, and CTR summaries for every campaign—plus UTM parameter support so you can verify traffic directly in your own analytics.",
  },
];
