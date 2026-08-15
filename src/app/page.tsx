import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { StudyPackPreview } from "@/components/landing/study-pack-preview";
import { FeaturesGrid } from "@/components/landing/features-grid";
import { WhyStudyForge } from "@/components/landing/why-studyforge";
import { CtaSection } from "@/components/landing/cta-section";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <HowItWorks />
      <StudyPackPreview />
      <FeaturesGrid />
      <WhyStudyForge />
      <CtaSection />
    </div>
  );
}
