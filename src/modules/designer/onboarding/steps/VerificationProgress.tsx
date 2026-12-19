"use client";

import { ArrowLeft } from "@/icons/lucide";

import { getDesignerOnboardingSubtitle } from "@/modules/designer/onboarding/StepMeta";
import { HelpAndVideoSection } from "@/modules/designer/onboarding/steps/HelpAndVideoSection";
import { ReviewCards } from "@/modules/designer/onboarding/steps/ReviewCards";
import { VerificationChecklist } from "@/modules/designer/onboarding/steps/VerificationChecklist";
import { VerificationStats } from "@/modules/designer/onboarding/steps/VerificationStats";
import type { StepProps } from "@/modules/designer/onboarding/types";
import { DESIGNER_ONBOARDING_TOTAL_STEPS } from "@/modules/designer/onboarding/constants";

import { Icon } from "@/icons/Icon";
import { OnboardingLayout } from "@/components/shared/onboarding-layout/OnboardingLayout";
import { Button, Typography } from "@/components/ui";

export function VerificationProgressStep({
  onNext,
  onBack,
  onClose,
}: StepProps) {
  return (
    <OnboardingLayout
      currentStep={5}
      totalSteps={DESIGNER_ONBOARDING_TOTAL_STEPS}
      stepDescription={getDesignerOnboardingSubtitle(5)}
      onClose={onClose}
    >
      <div className="mx-auto flex max-w-4xl flex-col gap-8">
        <div className="flex flex-col gap-2">
          <Typography variant="headline2" color="default">
            Verification Progress
          </Typography>
          <Typography variant="body" color="muted">
            Only one document remaining, Business License.
          </Typography>
        </div>

        <ReviewCards />
        <VerificationStats />
        <VerificationChecklist />
        <HelpAndVideoSection />

        <div className="flex flex-col gap-6 border-t border-primary/10 pt-8">
          <div className="flex flex-col gap-4 sm:flex-row items-center justify-between">
            <Button
              type="button"
              variant="ghost"
              size="md"
              onClick={onBack}
              className=" shrink-0 rounded-xl border-primary/20 "
              leftIcon={<Icon icon={ArrowLeft} size="sm" color="inherit" />}
            >
              Back
            </Button>
            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={onNext}
              className="rounded-xl"
            >
              Continue to Final Step
            </Button>
          </div>
        </div>
      </div>
    </OnboardingLayout>
  );
}
