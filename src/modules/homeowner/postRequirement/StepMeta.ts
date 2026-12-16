import type { PostRequirementStep } from "@/modules/homeowner/postRequirement/types";

const PHASE_LABELS: Record<PostRequirementStep, string> = {
  1: "Project Type",
  2: "Plan Details",
  3: "Upload Inspiration",
  4: "Review & Submit",
};

export function getPostRequirementPhaseLabel(
  step: PostRequirementStep,
): string {
  return PHASE_LABELS[step];
}

export const POST_REQUIREMENT_STEP_LABELS = [
  { short: "Type", key: "type" as const },
  { short: "Planning", key: "planning" as const },
  { short: "Inspiration", key: "inspiration" as const },
  { short: "Review", key: "review" as const },
];
