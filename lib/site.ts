/**
 * Site settings, read from environment variables at build time (set them in Vercel,
 * Project Settings, Environment Variables, then redeploy).
 *
 *  NEXT_PUBLIC_SITE_URL       this site's public address, for links shared on social media and the sitemap
 *  NEXT_PUBLIC_CONTACT_EMAIL  where clients reach us ("Book a demo", footer, privacy and terms); default contact@kinsenaph.com
 */
const trim = (v: string | undefined) => (v ?? "").trim().replace(/\/+$/, "");

export const site = {
  name: "Kinsena",
  description:
    "Timekeeping, semi-monthly payroll, 13th month, last pay and government reports in one web app for Philippine HR and payroll teams.",
  url: trim(process.env.NEXT_PUBLIC_SITE_URL) || "https://kinsena-ph.com",
  contactEmail: trim(process.env.NEXT_PUBLIC_CONTACT_EMAIL) || "contact@kinsenaph.com",
};

export const demoHref = site.contactEmail
  ? `mailto:${site.contactEmail}?subject=${encodeURIComponent("Kinsena demo")}`
  : "/#demo";
