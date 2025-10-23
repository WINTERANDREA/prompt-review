import { HeroSection } from "@/components/how-it-works/HeroSection";
import { DetailedWorkflow } from "@/components/how-it-works/DetailedWorkflow";
import { BeforeAfter } from "@/components/how-it-works/BeforeAfter";
import { TechnicalArchitecture } from "@/components/how-it-works/TechnicalArchitecture";
import { BenefitsDeepDive } from "@/components/how-it-works/BenefitsDeepDive";
import { WorkflowFAQ } from "@/components/how-it-works/WorkflowFAQ";

export const metadata = { title: "Come funziona" };

export default function Page() {
  return (
    <>
      <HeroSection />
      <DetailedWorkflow />
      <BeforeAfter />
      <TechnicalArchitecture />
      <BenefitsDeepDive />
      <WorkflowFAQ />
    </>
  );
}
