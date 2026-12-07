import { InteractiveParticleHero } from "@/components/InteractiveParticleHero";
import { HorizontalSolutionsShowcase } from "@/components/HorizontalSolutionsShowcase";
import { ServicesOverviewSection } from "@/components/ServicesOverviewSection";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { CapabilitiesMatrixSection } from "@/components/CapabilitiesMatrixSection";
import { ProcessSection } from "@/components/ProcessSection";
import { ContactBanner } from "@/components/ContactBanner";

export default function HomePage() {
  return (
    <>
      <InteractiveParticleHero />

      <HorizontalSolutionsShowcase />
      <ServicesOverviewSection />
      <ProjectsShowcase />
      <WhyChooseSection />
      <CapabilitiesMatrixSection />
      <ProcessSection />
      <ContactBanner />
    </>
  );
}
