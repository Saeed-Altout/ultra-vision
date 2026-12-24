/**
 * Central site configuration.
 *
 * ⚠️  PLACEHOLDERS: every value marked `TODO` must be replaced with the real
 * company data before going live. They are intentionally obvious so they are
 * never mistaken for verified information.
 */
export const siteConfig = {
  name: "Ultra Vision",
  nameAr: "ألترا فيجن",
  /** Production URL — set NEXT_PUBLIC_SITE_URL in Vercel. */
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://ultra-vision.vercel.app",
  ogImage: "/opengraph-image",
  locale: { default: "ar", supported: ["ar", "en"] as const },
  country: { code: "SY", nameEn: "Syria", nameAr: "سوريا" },

  contact: {
    phone: "+963 11 000 0000", // TODO: real landline
    phoneHref: "tel:+963110000000", // TODO
    whatsapp: "+963 900 000 000", // TODO: real WhatsApp business number
    whatsappHref: "https://wa.me/963900000000", // TODO
    email: "info@ultravision-sy.com", // TODO: real email
    salesEmail: "sales@ultravision-sy.com", // TODO
    serviceEmail: "service@ultravision-sy.com", // TODO
    addressEn: "Damascus, Syria", // TODO: street / building
    addressAr: "دمشق، سوريا", // TODO
    city: "Damascus",
    mapUrl: "https://maps.google.com/?q=Damascus,Syria", // TODO: exact pin
    hoursEn: "Sat – Thu · 9:00 – 17:00",
    hoursAr: "السبت – الخميس · 9:00 – 17:00",
    geo: { latitude: 33.5138, longitude: 36.2765 }, // TODO: exact office coordinates
  },

  social: {
    facebook: "https://www.facebook.com/", // TODO
    instagram: "https://www.instagram.com/", // TODO
    linkedin: "https://www.linkedin.com/", // TODO
    youtube: "https://www.youtube.com/@SamsungHealthcare",
  },

  /** Official manufacturer reference (used for outbound "learn more" links). */
  manufacturerUrl: "https://www.samsunghealthcare.com",
} as const;

export type SiteConfig = typeof siteConfig;
