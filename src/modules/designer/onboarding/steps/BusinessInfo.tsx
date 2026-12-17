"use client";

import * as React from "react";

import { GlobeSimple, Info, Lock, Sparkle } from "@phosphor-icons/react";
import { ArrowLeft } from "lucide-react";

import { OnboardingCallout } from "@/modules/designer/onboarding/components/onboarding-callout/OnboardingCallout";
import { OnboardingFormField } from "@/modules/designer/onboarding/components/onboarding-form-field/OnboardingFormField";
import { OnboardingInput } from "@/modules/designer/onboarding/components/onboarding-input/OnboardingInput";
import { OnboardingSelect } from "@/modules/designer/onboarding/components/onboarding-select/OnboardingSelect";
import { getDesignerOnboardingSubtitle } from "@/modules/designer/onboarding/StepMeta";
import type { StepProps } from "@/modules/designer/onboarding/types";
import { TOTAL_STEPS } from "@/modules/designer/onboarding/types";

import { Icon } from "@/components/shared/icon/icon";
import { OnboardingLayout } from "@/components/shared/onboarding-layout/OnboardingLayout";
import { Button, Typography } from "@/components/ui";

const SPECIALTY_OPTIONS = [
  { value: "residential", label: "Residential Interior Design" },
  { value: "commercial", label: "Commercial Interior Design" },
  { value: "hospitality", label: "Hospitality Design" },
  { value: "sustainable", label: "Sustainable Design" },
  { value: "landscape", label: "Landscape Architecture" },
];

const EXPERIENCE_OPTIONS = [
  { value: "0-2", label: "0-2 Years" },
  { value: "3-5", label: "3-5 Years" },
  { value: "6-10", label: "6-10 Years" },
  { value: "10+", label: "10+ Years" },
];

const TEAM_SIZE_OPTIONS = [
  { value: "solo", label: "Solo Practitioner" },
  { value: "small", label: "Small Team (2-5)" },
  { value: "medium", label: "Medium Team (6-15)" },
  { value: "large", label: "Large Team (16+)" },
];

export function BusinessInfoStep({ onNext, onBack, onClose }: StepProps) {
  return (
    <OnboardingLayout
      currentStep={2}
      totalSteps={TOTAL_STEPS}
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
              options={SPECIALTY_OPTIONS}
              placeholder="Residential Interior Design"
            />
          </OnboardingFormField>

          <OnboardingFormField label="Years of Experience">
            <OnboardingSelect
              options={EXPERIENCE_OPTIONS}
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
                options={TEAM_SIZE_OPTIONS}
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
