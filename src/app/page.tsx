import { ProductStory } from "@/components/ProductStory";
import { HorizontalSolutionsShowcase } from "@/components/HorizontalSolutionsShowcase";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { CapabilitiesMatrixSection } from "@/components/CapabilitiesMatrixSection";
import { ProcessSection } from "@/components/ProcessSection";
import { ContactBanner } from "@/components/ContactBanner";

export default function HomePage() {
  return (
    <>
      <ProductStory />

      <HorizontalSolutionsShowcase />
      <ProjectsShowcase />
      <WhyChooseSection />
      <CapabilitiesMatrixSection />
      <ProcessSection />
      <ContactBanner />
    </>
  );
}
