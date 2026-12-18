import { faqs } from "./faq";
import { applyPromo, plans } from "./pricing";
import { site } from "./site";

/** Safely serialize JSON-LD for a `<script type="application/ld+json">` tag. */
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** Structured data graph for the homepage: Organization, WebSite, SoftwareApplication, and FAQPage. */
export function homeJsonLd(): Record<string, unknown> {
  const orgId = `${site.url}/#organization`;
  const websiteId = `${site.url}/#website`;
  const softwareId = `${site.url}/#software`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: site.name,
        url: site.url,
        logo: {
          "@type": "ImageObject",
          url: `${site.url}/brand/kinsena-mark-512.png`,
          width: 512,
          height: 512,
        },
        email: site.contactEmail,
        telephone: site.contactPhone,
        sameAs: [site.facebookUrl],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Antipolo",
          addressCountry: "PH",
        },
        areaServed: {
          "@type": "Country",
          name: "Philippines",
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          email: site.contactEmail,
          telephone: site.contactPhone,
          areaServed: "PH",
          availableLanguage: ["English"],
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: site.url,
        name: site.name,
        description: site.description,
        inLanguage: "en-PH",
        publisher: { "@id": orgId },
      },
      {
        "@type": "SoftwareApplication",
        "@id": softwareId,
        name: site.name,
        url: site.url,
        description: site.description,
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "Payroll and Timekeeping Software",
        operatingSystem: "Web",
        inLanguage: "en-PH",
        screenshot: `${site.url}/screens/dashboard.png`,
        publisher: { "@id": orgId },
        provider: { "@id": orgId },
        featureList: [
          "Biometric punch file upload and attendance logs",
          "Daily time records (DTR), overtime, undertime, night differential, offsets and leave",
          "Semi-monthly, monthly and daily-rated payroll computation",
          "13th month pay and unused leave conversion",
          "Last pay computation and final payslip",
          "SDSA loans, cash advances and recurring allowances",
          "BIR 1601-C, BIR 2316 PDF on the official form and Alphalist schedules 1 and 2",
          "SSS, PhilHealth and Pag-IBIG contribution and loan remittance reports",
          "Role-based access control and Google Authenticator TOTP two-factor authentication",
        ],
        offers: plans.map((plan) => {
          const regularPrice = plan.base ?? plan.startingPrice;
          const price = regularPrice !== undefined ? applyPromo(regularPrice) : undefined;
          return {
            "@type": "Offer",
            name: `${site.name} ${plan.name}`,
            description: `${plan.tagline}. Best for ${plan.bestFor.toLowerCase()}.`,
            url: `${site.url}/#pricing`,
            priceCurrency: "PHP",
            price,
            availability: "https://schema.org/InStock",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price,
              priceCurrency: "PHP",
              billingDuration: 1,
              unitCode: "MON",
            },
          };
        }),
      },
      {
        "@type": "FAQPage",
        "@id": `${site.url}/#faq`,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };
}

/** Breadcrumb and WebPage structured data for secondary pages (Privacy Policy, Terms of Service). */
export function legalPageJsonLd(title: string, path: string, description: string): Record<string, unknown> {
  const pageUrl = `${site.url}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        inLanguage: "en-PH",
        isPartOf: { "@id": `${site.url}/#website` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: site.name,
            item: site.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: title,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}
