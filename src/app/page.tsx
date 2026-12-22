import { ConnectedWork } from "@/components/ConnectedWork";
import {BuildExamples} from "@/components/BuildExamples";
import { ProductStory } from "@/components/ProductStory";
import { HorizontalSolutionsShowcase } from "@/components/HorizontalSolutionsShowcase";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { ProcessSection } from "@/components/ProcessSection";
import { ContactBanner } from "@/components/ContactBanner";

export default function HomePage() {
  return (
    <>
      <ProductStory />

      <HorizontalSolutionsShowcase />
      <ConnectedWork />
      <ProjectsShowcase />
      <ProcessSection />
      <BuildExamples />
      <ContactBanner />
    </>
  );
}
