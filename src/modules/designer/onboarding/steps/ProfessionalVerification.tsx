"use client";

import { ArrowLeft } from "@/icons/lucide";

import { getDesignerOnboardingSubtitle } from "@/modules/designer/onboarding/StepMeta";
import { BusinessCredentialsSection } from "@/modules/designer/onboarding/steps/BusinessCredentialsSection";
import { CertificationBadges } from "@/modules/designer/onboarding/steps/CertificationBadges";
import { IdentityContactSection } from "@/modules/designer/onboarding/steps/IdentityContactSection";
import { DESIGNER_ONBOARDING_TOTAL_STEPS } from "@/modules/designer/onboarding/constants";
import type { StepProps } from "@/modules/designer/onboarding/types";

import { Icon } from "@/icons/Icon";
import { InfoCard } from "@/components/shared/info-card/InfoCard";
import { OnboardingLayout } from "@/components/shared/onboarding-layout/OnboardingLayout";
import { Button, Typography } from "@/components/ui";

export function ProfessionalVerificationStep({
  onNext,
  onBack,
  onClose,
}: StepProps) {
  return (
    <OnboardingLayout
      currentStep={4}
      totalSteps={DESIGNER_ONBOARDING_TOTAL_STEPS}
      stepDescription={getDesignerOnboardingSubtitle(4)}
      onClose={onClose}
    >
      <div className="mx-auto flex max-w-2xl flex-col gap-8">
        <div className="flex flex-col gap-2">
          <Typography variant="headline2" color="default">
            Professional Verification
          </Typography>
          <Typography variant="body" color="muted">
            Almost there! We just need to verify a few details to keep our
            community safe.
          </Typography>
        </div>

        <IdentityContactSection />
        <BusinessCredentialsSection />
        <CertificationBadges />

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
              Continue to Verification Progress
            </Button>
          </div>
        </div>

        <InfoCard
          variant="security"
          title="Your data is in safe hands"
          description="We use industry-standard encryption to protect your identity. We will never share or provide documents with your clients or third parties. View our Privacy Documentation."
        />
      </div>
    </OnboardingLayout>
  );
}
