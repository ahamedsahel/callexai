import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { ProblemSection } from "@/components/home/ProblemSection";
import { SolutionSection } from "@/components/home/SolutionSection";
import { UseCasesSection } from "@/components/home/UseCasesSection";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { DashboardSection } from "@/components/home/DashboardSection";
import { BenefitsSection } from "@/components/home/BenefitsSection";
import { PricingPreviewSection } from "@/components/home/PricingPreviewSection";
import { TrustSection } from "@/components/home/TrustSection";
import { FaqPreviewSection } from "@/components/home/FaqPreviewSection";
import { CtaSection } from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "CallexAI — AI Voice Agents for UAE & GCC Businesses | 24/7 Call Handling",
  description:
    "Replace missed calls with intelligent AI conversations. CallexAI deploys AI receptionists, sales agents, and support agents for UAE & GCC businesses. Answer calls, qualify leads, book appointments — all automatically.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <UseCasesSection />
      <FeaturesSection />
      <HowItWorksSection />
      <IndustriesSection />
      <DashboardSection />
      <BenefitsSection />
      <PricingPreviewSection />
      <TrustSection />
      <FaqPreviewSection />
      <CtaSection />
    </>
  );
}
