"use client";

import * as React from "react";

import { ArrowLeft } from "@/icons/lucide";

import { getDesignerOnboardingSubtitle } from "@/modules/designer/onboarding/StepMeta";
import { FinalStepTestimonials } from "@/modules/designer/onboarding/steps/FinalStepTestimonials";
import { SecureIdentitySection } from "@/modules/designer/onboarding/steps/SecureIdentitySection";
import { DESIGNER_ONBOARDING_TOTAL_STEPS } from "@/modules/designer/onboarding/constants";

import { Icon } from "@/icons/Icon";
import { OnboardingLayout } from "@/components/shared/onboarding-layout/OnboardingLayout";
import { PricingCard } from "@/components/shared/pricing-card/PricingCard";
import { Button, Typography } from "@/components/ui";

interface FinalStepProps {
  onBack: () => void;
  onComplete: () => void;
  onClose?: () => void;
}

export function FinalStep({ onBack, onComplete, onClose }: FinalStepProps) {
  const [, setSelectedPlan] = React.useState<string>("starter");

  return (
    <OnboardingLayout
      currentStep={6}
      totalSteps={DESIGNER_ONBOARDING_TOTAL_STEPS}
      stepDescription={getDesignerOnboardingSubtitle(6)}
      onClose={onClose}
    >
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <Typography variant="headline2" color="default" as="h2">
            Maximize Your <span className="text-primary">Credibility</span>
          </Typography>
          <Typography variant="body" color="muted">
            Choose a professional subscription to unlock priority leads,
            certification badges, and advanced business tools designed for
            high-performing designers.
          </Typography>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* <PricingCard
            tier="STANDARD"
            name="Starter"
            price={0}
            features={[
              'Public designer profile',
              'Basic portfolio and gallery',
              'Community forum access',
              'Up to 5 lead per month',
              'Life maintenance tools',
            ]}
            buttonLabel="Continue Free"
            onSelect={() => setSelectedPlan('starter')}
          /> */}
          <PricingCard
            tier="ELITE PROFESSIONAL"
            name="Pro Badge"
            price={29}
            isPopular
            features={[
              "Verified Professional Badge",
              "Priority lead & signal boost",
              "Custom portfolio insights",
              "Business performance analytics",
              "In-app client communication",
            ]}
            buttonLabel="Get Pro Badge"
            onSelect={() => setSelectedPlan("pro")}
          />
          <PricingCard
            tier="SCALE"
            name="Agency"
            price={99}
            features={[
              "Everything in Pro & Starter",
              "Multi-agent portfolio tools",
              "Marketplace access & higher pct.",
              "API Access & Plugin fit",
              "White-labeled client tiles",
            ]}
            buttonLabel="Contact Sales"
            onSelect={() => setSelectedPlan("agency")}
          />
        </div>

        <SecureIdentitySection />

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
              onClick={onComplete}
              className="rounded-xl"
            >
              Complete Onboarding
            </Button>
          </div>
        </div>

        <FinalStepTestimonials />

        <footer className="pt-4 text-center">
          <Typography variant="caption" color="muted">
            © 2024 Interia Design Pro. All rights reserved. Design professionals
            on Interia are independently verified and operate under our platform
            guidelines.
          </Typography>
        </footer>
      </div>
    </OnboardingLayout>
  );
}
