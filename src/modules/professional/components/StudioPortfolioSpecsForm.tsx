"use client";

import { StudioCard } from "@/modules/professional/components/StudioCard";
import { StudioSectionHeading } from "@/modules/professional/components/StudioSectionHeading";
import {
  PROFESSIONAL_PORTFOLIO_FORM_COPY,
  PROFESSIONAL_PORTFOLIO_SCOPES,
  PROFESSIONAL_SECTION_COPY,
} from "@/modules/professional/constants";
import { Input, Textarea, Label, Select } from "@/components/ui";

interface StudioPortfolioSpecsFormProps {
  title: string;
  scopeLabel: string;
  location: string;
  areaSqFt: string;
  budgetLabel: string;
  story: string;
  onTitleChange: (value: string) => void;
  onScopeChange: (value: string) => void;
  onLocationChange: (value: string) => void;
  onAreaChange: (value: string) => void;
  onBudgetChange: (value: string) => void;
  onStoryChange: (value: string) => void;
}

const FIELD_CLASS =
  "rounded-xl border border-outline-variant bg-surface-container-low px-3.5 py-2.5 font-sans text-sm leading-5 text-foreground focus:border-primary focus:ring-0 focus:outline-none";

function StudioPortfolioSpecsForm({
  title,
  scopeLabel,
  location,
  areaSqFt,
  budgetLabel,
  story,
  onTitleChange,
  onScopeChange,
  onLocationChange,
  onAreaChange,
  onBudgetChange,
  onStoryChange,
}: StudioPortfolioSpecsFormProps) {
  return (
    <StudioCard as="section" className="flex flex-col gap-4 p-5 md:p-6">
      <StudioSectionHeading title={PROFESSIONAL_SECTION_COPY.specifications} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Label className="flex flex-col gap-1.5 sm:col-span-2">
          <span className="font-sans text-xs leading-4 font-medium tracking-[0.2px] text-foreground">
            {PROFESSIONAL_PORTFOLIO_FORM_COPY.title}
          </span>
          <Input
            appearance="plain"
            id="up-title"
            type="text"
            value={title}
            onChange={(event) => onTitleChange(event.target.value)}
            className={FIELD_CLASS}
          />
        </Label>

        <Label className="flex flex-col gap-1.5">
          <span className="font-sans text-xs leading-4 font-medium tracking-[0.2px] text-foreground">
            {PROFESSIONAL_PORTFOLIO_FORM_COPY.scope}
          </span>
          <Select
            id="up-scope"
            value={scopeLabel}
            onValueChange={onScopeChange}
            options={PROFESSIONAL_PORTFOLIO_SCOPES.map((scope) => ({
              value: scope,
              label: scope,
            }))}
            fullWidth
            triggerClassName={`${FIELD_CLASS} h-auto min-h-0 hover:bg-surface-container-low`}
          />
        </Label>

        <Label className="flex flex-col gap-1.5">
          <span className="font-sans text-xs leading-4 font-medium tracking-[0.2px] text-foreground">
            {PROFESSIONAL_PORTFOLIO_FORM_COPY.location}
          </span>
          <Input
            appearance="plain"
            id="up-location"
            type="text"
            value={location}
            onChange={(event) => onLocationChange(event.target.value)}
            className={FIELD_CLASS}
          />
        </Label>

        <Label className="flex flex-col gap-1.5">
          <span className="font-sans text-xs leading-4 font-medium tracking-[0.2px] text-foreground">
            {PROFESSIONAL_PORTFOLIO_FORM_COPY.area}
          </span>
          <Input
            appearance="plain"
            id="up-area"
            type="text"
            value={areaSqFt}
            onChange={(event) => onAreaChange(event.target.value)}
            className={`${FIELD_CLASS} tabular-nums`}
          />
        </Label>

        <Label className="flex flex-col gap-1.5">
          <span className="font-sans text-xs leading-4 font-medium tracking-[0.2px] text-foreground">
            {PROFESSIONAL_PORTFOLIO_FORM_COPY.budget}
          </span>
          <Input
            appearance="plain"
            id="up-budget"
            type="text"
            value={budgetLabel}
            onChange={(event) => onBudgetChange(event.target.value)}
            className={`${FIELD_CLASS} tabular-nums`}
          />
        </Label>

        <Label className="flex flex-col gap-1.5 sm:col-span-2">
          <span className="font-sans text-xs leading-4 font-medium tracking-[0.2px] text-foreground">
            {PROFESSIONAL_PORTFOLIO_FORM_COPY.story}
          </span>
          <Textarea
            appearance="plain"
            id="up-story"
            rows={3}
            value={story}
            onChange={(event) => onStoryChange(event.target.value)}
            className={FIELD_CLASS}
          />
        </Label>
      </div>
    </StudioCard>
  );
}

StudioPortfolioSpecsForm.displayName = "StudioPortfolioSpecsForm";

export { StudioPortfolioSpecsForm };
