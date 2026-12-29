import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { EcosystemSection } from "./components/EcosystemSection";
import { AdFormatPreview } from "./components/AdFormatPreview";
import { ProcessAndBenefits } from "./components/ProcessAndBenefits";
import { PricingSection } from "./components/PricingSection";
import { BookingSection } from "./components/BookingSection";
import { FaqSection } from "./components/FaqSection";
import { Footer } from "./components/Footer";

export function App() {
  const [selectedPlan, setSelectedPlan] = useState("Ecosystem Growth ($149/month)");

  const handleSelectPlan = (planName: string) => {
    if (planName.includes("Starter")) {
      setSelectedPlan("Starter Spotlight ($49/week)");
    } else if (planName.includes("Takeover")) {
      setSelectedPlan("Ecosystem Takeover (Custom)");
    } else {
      setSelectedPlan("Ecosystem Growth ($149/month)");
    }
    const el = document.getElementById("book");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-surface text-ink">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <EcosystemSection />
        <AdFormatPreview />
        <ProcessAndBenefits />
        <PricingSection onSelectPlan={handleSelectPlan} />
        <BookingSection selectedPlan={selectedPlan} />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
