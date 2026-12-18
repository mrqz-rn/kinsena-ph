import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const SITE_LAST_MODIFIED = "2026-12-18";
const LEGAL_LAST_MODIFIED = "2026-12-17";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 1,
      images: [
        `${site.url}/screens/dashboard.png`,
        `${site.url}/screens/attendance.png`,
        `${site.url}/screens/timekeeping.png`,
        `${site.url}/screens/pipeline.png`,
        `${site.url}/screens/journal.png`,
        `${site.url}/screens/payslip.png`,
        `${site.url}/screens/thirteenth.png`,
        `${site.url}/screens/employee.png`,
        `${site.url}/screens/roles.png`,
        `${site.url}/screens/workforce.png`,
      ],
    },
    {
      url: `${site.url}/privacy`,
      lastModified: LEGAL_LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${site.url}/terms`,
      lastModified: LEGAL_LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
