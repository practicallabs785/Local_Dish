export const siteConfig = {
  brandName: "Order It",
  tagline: "Local Taste. Delivered Fast.",
  phoneDisplay: "+233 24 000 0000",
  /** E.164 without spaces for tel: links */
  phoneTel: "+233240000000",
  /** WhatsApp wa.me number: country code + number, no + or leading 0 */
  whatsappNumber: "233240000000",
  email: "hello@orderit.gh",
  location: "East Legon, Accra, Ghana",
  hours: "Mon–Sat 9:00–21:00 · Sun 11:00–18:00",
  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    tiktok: "https://tiktok.com/",
  },
} as const;

export function whatsappOrderUrl(message: string) {
  const text = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
}
