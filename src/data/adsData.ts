export const ZDOTS_CONTACT = {
  brandName: "ZDOTS Ads",
  parentBrand: "ZDOTS",
  parentUrl: "https://zdots.net",
  email: "contact@zdots.net",
  // Add your international WhatsApp number (digits only, e.g. "8801XXXXXXXXX")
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
