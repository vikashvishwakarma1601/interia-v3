"use client";

import * as React from "react";

import { HouseLine, X } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";

import { Icon } from "@/components/shared/icon/icon";
import { StepProgress } from "@/components/shared/step-progress/StepProgress";
import { Typography } from "@/components/ui";

interface OnboardingLayoutProps {
  children: React.ReactNode;
  currentStep: number;
  totalSteps: number;
  stepDescription?: string;
  sideContent?: React.ReactNode;
  onClose?: () => void;
  className?: string;
}

function OnboardingLayout({
  children,
  currentStep,
  totalSteps,
  stepDescription,
  sideContent,
  onClose,
  className,
}: OnboardingLayoutProps) {
  return (
    <div
      className={cn("flex flex-col min-h-screen w-full bg-background", className)}
    >
      <div className="flex flex-col w-full xl:max-w-2/3 mx-auto">
        <header className="flex w-full items-center justify-between border-b border-primary/10 bg-background/80 px-10 py-4 backdrop-blur-sm lg:px-20">
          <div className="flex items-center gap-3">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary">
              <Icon
                icon={HouseLine}
                size="sm"
                color="inherit"
                className="text-white"
              />
            </div>
            <div className="flex items-end gap-0 font-normal tracking-tight">
              <Typography
                variant="headline4"
                color="default"
                className="text-xl leading-7"
                as="span"
              >
                Interia
              </Typography>
              <Typography
                variant="headline3"
                color="primary"
                className="text-2xl leading-8"
                as="span"
              >
                .
              </Typography>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-primary/10 transition-colors hover:bg-primary/20"
            aria-label="Close"
          >
            <Icon icon={X} size="sm" color="inherit" className="text-primary" />
          </button>
        </header>

        <div className="mx-auto w-full max-w-2/3 px-10 pt-6">
          <StepProgress
            currentStep={currentStep}
            totalSteps={totalSteps}
            stepDescription={stepDescription}
          />
        </div>

        <main className="mx-auto flex w-full max-w-2/3 flex-1 flex-col gap-8 px-10 py-8 lg:flex-row ">
          <div className="w-5xl flex-1">{children}</div>
          {sideContent ? (
            <aside className="w-full lg:w-80 lg:shrink-0">{sideContent}</aside>
          ) : null}
        </main>
      </div>
    </div>
  );
}

OnboardingLayout.displayName = "OnboardingLayout";

export { OnboardingLayout };
export type { OnboardingLayoutProps };
