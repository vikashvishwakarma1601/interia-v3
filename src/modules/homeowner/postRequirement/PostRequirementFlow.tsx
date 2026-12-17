"use client";

import * as React from "react";

import { useRouter } from "next/navigation";

import { PostRequirementFooterActions } from "@/modules/homeowner/postRequirement/components/post-requirement-footer-actions/PostRequirementFooterActions";
import { PostRequirementScreenHeader } from "@/modules/homeowner/postRequirement/components/post-requirement-screen-header/PostRequirementScreenHeader";
import { RequirementJourneyStepper } from "@/modules/homeowner/postRequirement/components/requirement-journey-stepper/RequirementJourneyStepper";
import { canAdvancePostRequirementStep } from "@/modules/homeowner/postRequirement/PostRequirementValidation";
import { getPostRequirementPhaseLabel } from "@/modules/homeowner/postRequirement/StepMeta";
import { StepPlanDetails } from "@/modules/homeowner/postRequirement/steps/StepPlanDetails";
import { StepProjectType } from "@/modules/homeowner/postRequirement/steps/StepProjectType";
import { StepReviewSubmit } from "@/modules/homeowner/postRequirement/steps/StepReviewSubmit";
import { StepUploadInspiration } from "@/modules/homeowner/postRequirement/steps/StepUploadInspiration";
import type { PostRequirementStep } from "@/modules/homeowner/postRequirement/types";
import { usePostRequirementForm } from "@/modules/homeowner/postRequirement/usePostRequirementForm";

function PostRequirementFlow() {
  const router = useRouter();
  const { step, form, updateForm, saveDraft, goNext, goBack, goToStep } =
    usePostRequirementForm();

  const phase = getPostRequirementPhaseLabel(step as PostRequirementStep);
  const canAdvance = canAdvancePostRequirementStep(
    step as PostRequirementStep,
    form,
  );

  const primaryLabel = step === 4 ? "Submit requirement" : "Continue";
  const showBack = step > 1;

  const handlePrimary = () => {
    if (step === 4) {
      router.push("/homeowner/requirements");
      return;
    }
    if (canAdvance) {
      goNext();
    }
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-background">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8 md:gap-8 md:px-6 md:py-10 lg:px-10">
        <PostRequirementScreenHeader
          eyebrow="New Project Journey"
          title="Post a Requirement"
        />
        <div className="flex flex-col gap-4">
          <p className="text-sm font-semibold text-foreground">
            Step {step} of 4: {phase}
          </p>
          <RequirementJourneyStepper
            currentStep={step as PostRequirementStep}
          />
        </div>

        {step === 1 ? (
          <StepProjectType
            form={form}
            onSelectType={(id) => updateForm({ projectTypeId: id })}
          />
        ) : null}
        {step === 2 ? (
          <StepPlanDetails form={form} onChange={updateForm} />
        ) : null}
        {step === 3 ? (
          <StepUploadInspiration form={form} onChange={updateForm} />
        ) : null}
        {step === 4 ? (
          <StepReviewSubmit form={form} onEditGallery={() => goToStep(3)} />
        ) : null}

        <PostRequirementFooterActions
          showBack={showBack}
          onBack={goBack}
          onDraft={saveDraft}
          primaryLabel={primaryLabel}
          onPrimary={handlePrimary}
          primaryDisabled={step < 4 ? !canAdvance : false}
        />
      </div>
    </div>
  );
}

PostRequirementFlow.displayName = "PostRequirementFlow";

export { PostRequirementFlow };
