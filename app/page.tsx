import { Hero } from "@/components/landing/sections/Hero";
import { HowItWorks } from "@/components/landing/sections/HowItWorks";
import { Features } from "@/components/landing/sections/Features";
import { Pricing } from "@/components/landing/sections/Pricing";
import { FinalCTA } from "@/components/landing/sections/FinalCTA";
import { Footer } from "@/components/landing/sections/Footer";

export default function LandingPage() {
  return (
    <main className="bg-[#0A0A0A] min-h-screen">
      <Hero />
      <HowItWorks />
      <Features />
      <Pricing />
      <FinalCTA />
      <Footer />
    </main>
  );
}
