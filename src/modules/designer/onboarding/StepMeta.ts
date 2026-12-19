import { DESIGNER_ONBOARDING_TOTAL_STEPS } from "@/modules/designer/onboarding/constants";

/** Step subtitles aligned with Figma “Designer Onboarding” frames (node 6:2). */
export const designerOnboardingStepSubtitle: Record<number, string> = {
  1: "Step 1 of 6: Account Setup",
  2: "Step 2 of 6: Professional Verification Status",
  3: "Step 3 of 6: Portfolio Setup",
  4: "Step 4 of 6: Professional Verification",
  5: "Step 5 of 6: Document Review Status",
  6: "Step 6 of 6: The Integrated Pro",
};

export function getDesignerOnboardingSubtitle(step: number): string {
  return (
    designerOnboardingStepSubtitle[step] ??
    `Step ${step} of ${DESIGNER_ONBOARDING_TOTAL_STEPS}`
  );
}
