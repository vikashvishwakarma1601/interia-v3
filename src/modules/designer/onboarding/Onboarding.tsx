"use client";

import * as React from "react";

import { BusinessInfoStep } from "@/modules/designer/onboarding/steps/BusinessInfo";
import { CreateAccountStep } from "@/modules/designer/onboarding/steps/CreateAccount";
import { FinalStep } from "@/modules/designer/onboarding/steps/FinalStep";
import { PortfolioUpdateStep } from "@/modules/designer/onboarding/steps/PortfolioUpdate";
import { ProfessionalVerificationStep } from "@/modules/designer/onboarding/steps/ProfessionalVerification";
import { VerificationProgressStep } from "@/modules/designer/onboarding/steps/VerificationProgress";

export default function DesignerOnboarding() {
  const [currentStep, setCurrentStep] = React.useState(1);

  const goNext = () => setCurrentStep((s) => Math.min(s + 1, 6));
  const goBack = () => setCurrentStep((s) => Math.max(s - 1, 1));
  const handleClose = () => {
    window.history.back();
  };
  const handleComplete = () => {
    // Navigate to designer dashboard or success page
  };

  const steps: Record<number, React.ReactNode> = {
    1: <CreateAccountStep onNext={goNext} />,
    2: (
      <BusinessInfoStep onNext={goNext} onBack={goBack} onClose={handleClose} />
    ),
    3: (
      <PortfolioUpdateStep
        onNext={goNext}
        onBack={goBack}
        onClose={handleClose}
      />
    ),
    4: (
      <ProfessionalVerificationStep
        onNext={goNext}
        onBack={goBack}
        onClose={handleClose}
      />
    ),
    5: (
      <VerificationProgressStep
        onNext={goNext}
        onBack={goBack}
        onClose={handleClose}
      />
    ),
    6: (
      <FinalStep
        onBack={goBack}
        onClose={handleClose}
        onComplete={handleComplete}
      />
    ),
  };

  return steps[currentStep] ?? <CreateAccountStep onNext={goNext} />;
}

DesignerOnboarding.displayName = "DesignerOnboarding";
