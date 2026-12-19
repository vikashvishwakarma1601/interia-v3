"use client";

import * as React from "react";

import { GlobeSimple, Info, Lock, Sparkle } from "@/icons/phosphor";
import { ArrowLeft } from "@/icons/lucide";

import { OnboardingCallout } from "@/modules/designer/onboarding/components/onboarding-callout/OnboardingCallout";
import { OnboardingFormField } from "@/modules/designer/onboarding/components/onboarding-form-field/OnboardingFormField";
import { OnboardingInput } from "@/modules/designer/onboarding/components/onboarding-input/OnboardingInput";
import { OnboardingSelect } from "@/modules/designer/onboarding/components/onboarding-select/OnboardingSelect";
import {
  DESIGNER_ONBOARDING_EXPERIENCE_OPTIONS,
  DESIGNER_ONBOARDING_SPECIALTY_OPTIONS,
  DESIGNER_ONBOARDING_TEAM_SIZE_OPTIONS,
  DESIGNER_ONBOARDING_TOTAL_STEPS,
} from "@/modules/designer/onboarding/constants";
import { getDesignerOnboardingSubtitle } from "@/modules/designer/onboarding/StepMeta";
import type { StepProps } from "@/modules/designer/onboarding/types";

import { Icon } from "@/icons/Icon";
import { OnboardingLayout } from "@/components/shared/onboarding-layout/OnboardingLayout";
import { Button, Typography } from "@/components/ui";

export function BusinessInfoStep({ onNext, onBack, onClose }: StepProps) {
  return (
    <OnboardingLayout
      currentStep={2}
      totalSteps={DESIGNER_ONBOARDING_TOTAL_STEPS}
      stepDescription={getDesignerOnboardingSubtitle(2)}
      onClose={onClose}
    >
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
        <div className="flex flex-col gap-2">
          <Typography
            variant="headline2"
            color="default"
            className="text-3xl font-normal leading-9 tracking-tight text-foreground md:text-3xl md:leading-9"
          >
            Tell us about your business
          </Typography>
          <Typography
            variant="body"
            color="muted"
            className="max-w-4xl text-base leading-relaxed text-muted-foreground"
          >
            We use this information to personalize your designer dashboard and
            match you with relevant projects.
          </Typography>
        </div>

        <form
          className="flex flex-col gap-6"
          onSubmit={(e) => e.preventDefault()}
        >
          <OnboardingFormField
            label="Legal Business Name"
            hint="This will appear on your invoices and contracts."
          >
            <OnboardingInput
              placeholder="Studio Nord"
              rightElement={
                <Icon
                  icon={Sparkle}
                  size="md"
                  color="inherit"
                  className="text-primary"
                />
              }
            />
          </OnboardingFormField>

          <OnboardingFormField label="Designer Specialty">
            <OnboardingSelect
              options={[...DESIGNER_ONBOARDING_SPECIALTY_OPTIONS]}
              placeholder="Residential Interior Design"
            />
          </OnboardingFormField>

          <OnboardingFormField label="Years of Experience">
            <OnboardingSelect
              options={[...DESIGNER_ONBOARDING_EXPERIENCE_OPTIONS]}
              placeholder="Select Experience Level"
            />
          </OnboardingFormField>

          <OnboardingFormField label="Business Website">
            <OnboardingInput
              placeholder="www.studionord.com"
              leftElement={
                <Icon
                  icon={GlobeSimple}
                  size="md"
                  color="inherit"
                  className="text-muted-foreground"
                />
              }
            />
          </OnboardingFormField>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-4">
            <OnboardingFormField label="Team Size">
              <OnboardingSelect
                options={[...DESIGNER_ONBOARDING_TEAM_SIZE_OPTIONS]}
                placeholder="Solo Practitioner"
              />
            </OnboardingFormField>
            <OnboardingFormField label="Annual Projects">
              <OnboardingInput placeholder="e.g. 12" type="number" min={0} />
            </OnboardingFormField>
          </div>

          <OnboardingCallout icon={Info} density="compact">
            Providing accurate business information ensures you appear in the
            most relevant search results for potential clients.
          </OnboardingCallout>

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
                Continue to Portfolio Update
              </Button>
            </div>
          </div>
        </form>

        <OnboardingCallout
          icon={Lock}
          title="Data Privacy"
          density="comfortable"
        >
          Your business information is encrypted and only used for identity
          verification and platform matching. We never sell your data.
        </OnboardingCallout>
      </div>
    </OnboardingLayout>
  );
}
