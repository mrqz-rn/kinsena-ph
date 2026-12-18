import type { Metadata } from "next";
import { Closing, Footer } from "@/components/Closing";
import { Faq } from "@/components/Faq";
import { FeatureTabs } from "@/components/FeatureTabs";
import { Government } from "@/components/Government";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { PayslipExplorer } from "@/components/PayslipExplorer";
import { Pricing } from "@/components/Pricing";
import { Security } from "@/components/Security";
import { Stats } from "@/components/Stats";
import { SuiteGrid } from "@/components/SuiteGrid";
import { Walkthrough } from "@/components/Walkthrough";
import { homeJsonLd, serializeJsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: { "en-PH": "/", "x-default": "/" },
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeJsonLd()) }}
      />
      <Nav />
      <main id="main-content">
        <Hero />
        <Stats />
        <Walkthrough />
        <SuiteGrid />
        <FeatureTabs />
        <PayslipExplorer />
        <Government />
        <Security />
        <Pricing />
        <Faq />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
