/**
 * Site settings, read from environment variables at build time (set them in Render,
 * Service -> Environment, then trigger a redeploy).
 *
 *  NEXT_PUBLIC_SITE_URL                  this site's public address, for canonical links, social cards and the sitemap
 *  NEXT_PUBLIC_CONTACT_EMAIL             where clients reach us ("Book a demo", footer, privacy and terms); default contact@kinsena-ph.com
 *  NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION  optional Google Search Console verification token
 */
const trim = (v: string | undefined) => (v ?? "").trim().replace(/\/+$/, "");

export const site = {
  name: "Kinsena",
  title: "Kinsena: Philippine payroll software, timekeeping & BIR 2316",
  description:
    "Philippine payroll software and timekeeping system. Run biometric DTR, semi-monthly payroll, 13th month, last pay, SSS, PhilHealth, Pag-IBIG and BIR 2316.",
  keywords: [
    "Philippine payroll software",
    "payroll system Philippines",
    "timekeeping software Philippines",
    "biometric payroll software",
    "BIR 2316 software",
    "BIR 1601-C",
    "Alphalist Philippines",
    "SSS PhilHealth Pag-IBIG remittance",
    "13th month pay computation",
    "last pay computation Philippines",
    "HR and payroll web app Philippines",
  ],
  url: trim(process.env.NEXT_PUBLIC_SITE_URL) || "https://kinsena-ph.com",
  contactEmail: trim(process.env.NEXT_PUBLIC_CONTACT_EMAIL) || "contact@kinsena-ph.com",
  contactPhone: "+63 927 261 2719",
  contactPhoneHref: "tel:+639272612719",
  location: "Antipolo, Philippines",
  facebookUrl: "https://www.facebook.com/people/Kinsena-PH/61596599878619/",
  googleSiteVerification: (process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "").trim() || undefined,
};

export const demoHref = site.contactEmail
  ? `mailto:${site.contactEmail}?subject=${encodeURIComponent("Kinsena demo")}`
  : "/#demo";
