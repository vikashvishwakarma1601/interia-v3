import type {
  PostRequirementFormState,
  PostRequirementStep,
} from "@/modules/homeowner/postRequirement/types";

export function canAdvancePostRequirementStep(
  step: PostRequirementStep,
  form: PostRequirementFormState,
): boolean {
  switch (step) {
    case 1:
      return Boolean(form.projectTypeId);
    case 2:
      return (
        form.location.trim().length > 1 &&
        Boolean(form.budgetTierId) &&
        Boolean(form.timelineId)
      );
    case 3:
      return (
        form.projectTitle.trim().length > 2 &&
        form.projectDescription.trim().length > 10
      );
    case 4:
      return true;
    default:
      return false;
  }
}
