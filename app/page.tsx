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
import { Walkthrough } from "@/components/Walkthrough";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Walkthrough />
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
