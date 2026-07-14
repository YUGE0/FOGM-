import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { MarketData } from "@/components/market-data";
import { PrecisionInfrastructure } from "@/components/precision-infrastructure";
import { AccountTypes } from "@/components/account-types";
import { RegulationsFAQ } from "@/components/regulations-faq";
import { BottomCTA } from "@/components/bottom-cta";
import { Footer } from "@/components/footer";
import { StackSection } from "@/components/stack-section";

export default function Home() {
  return (
    <div className="bg-bg-base">
      <Navbar />
      <main>
        <StackSection index={0} tone="base">
          <Hero />
        </StackSection>
        <StackSection index={1} tone="base">
          <MarketData />
        </StackSection>
        <StackSection index={2} tone="raised">
          <PrecisionInfrastructure />
        </StackSection>
        <StackSection index={3} tone="base">
          <AccountTypes />
        </StackSection>
        <StackSection index={4} tone="raised">
          <RegulationsFAQ />
        </StackSection>
        <StackSection index={5} tone="footer">
          <BottomCTA />
        </StackSection>
      </main>
      <Footer />
    </div>
  );
}
