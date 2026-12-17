"use client";

import * as React from "react";

import { X } from "@phosphor-icons/react";
import { Dialog as RadixDialog } from "radix-ui";

import { createHeroLead } from "@/modules/homepage/actions/createHeroLead";
import { HOMEPAGE_HERO_INQUIRY } from "@/modules/homepage/data/HomepageConstants";

import { Icon } from "@/components/shared/icon/icon";
import { Button, Input, Select, Typography } from "@/components/ui";
import type { SelectOption } from "@/components/ui";

const lookingForOptions: SelectOption[] =
  HOMEPAGE_HERO_INQUIRY.lookingFor.options.map((option) => ({
    value: option.value,
    label: option.label,
  }));

const projectTypeOptions: SelectOption[] =
  HOMEPAGE_HERO_INQUIRY.projectType.options.map((option) => ({
    value: option.value,
    label: option.label,
  }));

const budgetOptions: SelectOption[] = HOMEPAGE_HERO_INQUIRY.budget.options.map(
  (option) => ({
    value: option.value,
    label: option.label,
  }),
);

function labelFor(options: SelectOption[], value: string | undefined) {
  return options.find((option) => option.value === value)?.label ?? "";
}

const heroSelectLabelClass =
  "text-[0.6875rem] font-medium tracking-[0.04em]";

const heroSelectTriggerClass =
  "h-12 w-full rounded-full border border-transparent bg-input px-5 text-base font-normal shadow-soft hover:border-border hover:bg-input focus:border-foreground focus:bg-card data-[state=open]:rounded-full data-[state=open]:border-foreground data-[state=open]:bg-card";

function HeroInquiry() {
  const inquiry = HOMEPAGE_HERO_INQUIRY;
  const [lookingFor, setLookingFor] = React.useState<string | undefined>();
  const [location, setLocation] = React.useState("");
  const [projectType, setProjectType] = React.useState<string | undefined>();
  const [budget, setBudget] = React.useState<string | undefined>();
  const [attempted, setAttempted] = React.useState(false);
  const [leadOpen, setLeadOpen] = React.useState(false);

  const locationInvalid = location.trim().length < 2;
  const errors = {
    lookingFor: attempted && !lookingFor ? "Choose a service." : undefined,
    location:
      attempted && locationInvalid ? "Add a city or neighbourhood." : undefined,
    projectType: attempted && !projectType ? "Choose a project type." : undefined,
    budget: attempted && !budget ? "Choose a budget." : undefined,
  };

  function openLeadDialog() {
    setAttempted(true);
    if (!lookingFor || locationInvalid || !projectType || !budget) return;
    setLeadOpen(true);
  }

  return (
    <>
      <form
        className="hero-fade mt-9 w-full max-w-6xl rounded-[28px] border border-primary-foreground/15 bg-background/88 p-4 text-left shadow-lift backdrop-blur-md sm:p-5"
        style={{ animationDelay: "1680ms" }}
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          openLeadDialog();
        }}
      >
        <div className="grid gap-3 sm:grid-cols-2 2xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)_minmax(0,0.95fr)_minmax(0,1.1fr)_auto] 2xl:items-start">
          <Select
            id="hero-looking-for"
            label={inquiry.lookingFor.label}
            labelClassName={heroSelectLabelClass}
            triggerClassName={heroSelectTriggerClass}
            placeholder={inquiry.lookingFor.placeholder}
            options={lookingForOptions}
            value={lookingFor ?? ""}
            onValueChange={setLookingFor}
            error={errors.lookingFor}
            fullWidth
            required
          />
          <Input
            id="hero-location"
            label={inquiry.location.label}
            placeholder={inquiry.location.placeholder}
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            error={errors.location}
            autoComplete="address-level2"
            required
          />
          <Select
            id="hero-project-type"
            label={inquiry.projectType.label}
            labelClassName={heroSelectLabelClass}
            triggerClassName={heroSelectTriggerClass}
            placeholder={inquiry.projectType.placeholder}
            options={projectTypeOptions}
            value={projectType ?? ""}
            onValueChange={setProjectType}
            error={errors.projectType}
            fullWidth
            required
          />
          <Select
            id="hero-budget"
            label={inquiry.budget.label}
            labelClassName={heroSelectLabelClass}
            triggerClassName={heroSelectTriggerClass}
            placeholder={inquiry.budget.placeholder}
            options={budgetOptions}
            value={budget ?? ""}
            onValueChange={setBudget}
            error={errors.budget}
            fullWidth
            required
          />
          <div className="sm:col-span-2 2xl:col-span-1 2xl:pt-5">
            <Button type="submit" size="lg" className="w-full 2xl:w-auto">
              {inquiry.cta}
            </Button>
          </div>
        </div>
      </form>

      <HeroLeadDialog
        open={leadOpen}
        onOpenChange={setLeadOpen}
        lookingFor={labelFor(lookingForOptions, lookingFor)}
        location={location.trim()}
        projectType={labelFor(projectTypeOptions, projectType)}
        budget={labelFor(budgetOptions, budget)}
        lookingForValue={lookingFor ?? ""}
        projectTypeValue={projectType ?? ""}
        budgetValue={budget ?? ""}
      />
    </>
  );
}

interface HeroLeadDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lookingFor: string;
  location: string;
  projectType: string;
  budget: string;
  lookingForValue: string;
  projectTypeValue: string;
  budgetValue: string;
}

function HeroLeadDialog({
  open,
  onOpenChange,
  lookingFor,
  location,
  projectType,
  budget,
  lookingForValue,
  projectTypeValue,
  budgetValue,
}: HeroLeadDialogProps) {
  const lead = HOMEPAGE_HERO_INQUIRY.lead;
  const [name, setName] = React.useState("");
  const [mobile, setMobile] = React.useState("");
  const [nameError, setNameError] = React.useState<string>();
  const [mobileError, setMobileError] = React.useState<string>();
  const [formError, setFormError] = React.useState<string>();
  const [submitting, setSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);

  React.useEffect(() => {
    if (!open) return;
    setName("");
    setMobile("");
    setNameError(undefined);
    setMobileError(undefined);
    setFormError(undefined);
    setSubmitted(false);
  }, [open]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextName = name.trim();
    const digits = mobile.replace(/\D/g, "");
    const nextNameError =
      nextName.length < 2 ? "Enter your name." : undefined;
    const nextMobileError =
      digits.length < 10 || digits.length > 15
        ? "Enter a valid mobile number."
        : undefined;

    setNameError(nextNameError);
    setMobileError(nextMobileError);
    setFormError(undefined);
    if (nextNameError || nextMobileError) return;

    setSubmitting(true);
    const result = await createHeroLead({
      lookingFor: lookingForValue,
      location,
      projectType: projectTypeValue,
      budget: budgetValue,
      name: nextName,
      mobile: mobile.trim(),
    });
    setSubmitting(false);

    if (!result.ok) {
      setFormError(result.error);
      return;
    }

    setSubmitted(true);
  }

  return (
    <RadixDialog.Root open={open} onOpenChange={onOpenChange}>
      <RadixDialog.Portal>
        <RadixDialog.Overlay className="fixed inset-0 z-[80] bg-primary/45 backdrop-blur-[2px]" />
        <RadixDialog.Content className="fixed top-1/2 left-1/2 z-[80] w-[min(100%-2rem,28rem)] -translate-x-1/2 -translate-y-1/2 rounded-[28px] bg-card p-6 shadow-lift outline-none sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <RadixDialog.Title asChild>
              <Typography
                as="h2"
                variant="headline3"
                className="text-foreground"
              >
                {submitted ? lead.successTitle : lead.title}
              </Typography>
            </RadixDialog.Title>
            <RadixDialog.Close asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Close"
              >
                <Icon icon={X} size="sm" />
              </Button>
            </RadixDialog.Close>
          </div>

          <RadixDialog.Description asChild>
            <Typography
              as="p"
              variant="bodySmall"
              className="mt-3 text-muted-foreground"
            >
              {submitted ? lead.successBody : lead.description}
            </Typography>
          </RadixDialog.Description>

          <p className="mt-5 text-[0.6875rem] font-medium tracking-[0.04em] text-muted-foreground uppercase">
            {lookingFor} · {location} · {projectType} · {budget}
          </p>

          {submitted ? (
            <Button
              type="button"
              className="mt-8"
              onClick={() => onOpenChange(false)}
            >
              Close
            </Button>
          ) : (
            <form
              className="mt-6 flex flex-col gap-4"
              noValidate
              onSubmit={handleSubmit}
            >
              <Input
                label={lead.nameLabel}
                placeholder={lead.namePlaceholder}
                value={name}
                onChange={(event) => setName(event.target.value)}
                error={nameError}
                autoComplete="name"
                required
              />
              <Input
                label={lead.mobileLabel}
                placeholder={lead.mobilePlaceholder}
                value={mobile}
                onChange={(event) => setMobile(event.target.value)}
                error={mobileError}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
              />
              {formError ? (
                <p className="text-sm text-destructive" role="alert">
                  {formError}
                </p>
              ) : null}
              <Button
                type="submit"
                size="lg"
                className="mt-2"
                isLoading={submitting}
              >
                {lead.submit}
              </Button>
            </form>
          )}
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  );
}

HeroInquiry.displayName = "HeroInquiry";
HeroLeadDialog.displayName = "HeroLeadDialog";

export { HeroInquiry };
