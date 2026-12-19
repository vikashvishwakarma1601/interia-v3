"use client";

import * as React from "react";

import { ArrowLeft } from "@/icons/lucide";

import { getDesignerOnboardingSubtitle } from "@/modules/designer/onboarding/StepMeta";
import { PortfolioGuidelines } from "@/modules/designer/onboarding/steps/PortfolioGuidelines";
import { PortfolioProjectCard } from "@/modules/designer/onboarding/steps/PortfolioProjectCard";
import { PortfolioShowcase } from "@/modules/designer/onboarding/steps/PortfolioShowcase";
import type { StepProps } from "@/modules/designer/onboarding/types";
import { DESIGNER_ONBOARDING_TOTAL_STEPS } from "@/modules/designer/onboarding/constants";

import { Icon } from "@/icons/Icon";
import { OnboardingLayout } from "@/components/shared/onboarding-layout/OnboardingLayout";
import { Button, Typography } from "@/components/ui";

interface ProjectEntry {
  id: string;
  tags: string[];
}

export function PortfolioUpdateStep({ onNext, onBack, onClose }: StepProps) {
  const [projects, setProjects] = React.useState<ProjectEntry[]>([
    { id: "1", tags: ["Modern", "Minimal"] },
  ]);

  const addProject = () => {
    setProjects((prev) => [...prev, { id: String(Date.now()), tags: [] }]);
  };

  const removeProject = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <OnboardingLayout
      currentStep={3}
      totalSteps={DESIGNER_ONBOARDING_TOTAL_STEPS}
      stepDescription={getDesignerOnboardingSubtitle(3)}
      onClose={onClose}
    >
      <div className="mx-auto flex max-w-3xl flex-col gap-6">
        <div className="flex flex-col gap-2">
          <Typography variant="headline2" color="default">
            Showcase Your Masterpieces
          </Typography>
          <Typography variant="body" color="muted">
            Share high-quality images of your best interior design work. Your
            portfolio is the first thing clients see — make it count.
          </Typography>
        </div>

        <PortfolioGuidelines />

        {projects.map((project, index) => (
          <PortfolioProjectCard
            key={project.id}
            index={index}
            tags={project.tags}
            showRemove={projects.length > 1}
            onRemove={() => removeProject(project.id)}
          />
        ))}

        <Button
          variant="plain"
          type="button"
          onClick={addProject}
          className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border py-4 text-sm font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
        >
          + Add Another Project
        </Button>

        <PortfolioShowcase />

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
              Continue to Professional Verification
            </Button>
          </div>
        </div>
      </div>
    </OnboardingLayout>
  );
}
