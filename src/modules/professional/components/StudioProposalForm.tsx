"use client";

import { PROFESSIONAL_PROPOSAL_FORM_COPY } from "@/modules/professional/constants";
import { Button, Input, Textarea, Label } from "@/components/ui";

interface StudioProposalFormProps {
  brief: string;
  fee: string;
  timeline: string;
  scope?: string;
  feePlaceholder?: string;
  onBriefChange: (value: string) => void;
  onFeeChange: (value: string) => void;
  onTimelineChange: (value: string) => void;
  onScopeChange?: (value: string) => void;
  onCancel: () => void;
  onSubmit: () => void;
}

function StudioProposalForm({
  brief,
  fee,
  timeline,
  scope,
  feePlaceholder = PROFESSIONAL_PROPOSAL_FORM_COPY.feePlaceholder,
  onBriefChange,
  onFeeChange,
  onTimelineChange,
  onScopeChange,
  onCancel,
  onSubmit,
}: StudioProposalFormProps) {
  return (
    <form
      id="proposal-form"
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <Label className="flex flex-col gap-1.5">
        <span className="font-sans text-xs leading-4 font-medium tracking-[0.2px] text-foreground">
          {PROFESSIONAL_PROPOSAL_FORM_COPY.briefLabel}
        </span>
        <Input
          appearance="plain"
          id="sp-brief"
          type="text"
          required
          value={brief}
          onChange={(event) => onBriefChange(event.target.value)}
          className="rounded-xl border border-outline-variant bg-surface-container-low px-3.5 py-2.5 font-sans text-sm leading-5 text-foreground focus:border-primary focus:ring-0 focus:outline-none"
        />
      </Label>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Label className="flex flex-col gap-1.5">
          <span className="font-sans text-xs leading-4 font-medium tracking-[0.2px] text-foreground">
            {PROFESSIONAL_PROPOSAL_FORM_COPY.feeLabel}
          </span>
          <Input
            appearance="plain"
            id="sp-fee"
            type="text"
            required
            placeholder={feePlaceholder}
            value={fee}
            onChange={(event) => onFeeChange(event.target.value)}
            className="rounded-xl border border-outline-variant bg-surface-container-low px-3.5 py-2.5 font-sans text-sm leading-5 text-foreground tabular-nums focus:border-primary focus:ring-0 focus:outline-none"
          />
        </Label>
        <Label className="flex flex-col gap-1.5">
          <span className="font-sans text-xs leading-4 font-medium tracking-[0.2px] text-foreground">
            {PROFESSIONAL_PROPOSAL_FORM_COPY.timelineLabel}
          </span>
          <Input
            appearance="plain"
            id="sp-timeline"
            type="text"
            required
            placeholder={PROFESSIONAL_PROPOSAL_FORM_COPY.timelinePlaceholder}
            value={timeline}
            onChange={(event) => onTimelineChange(event.target.value)}
            className="rounded-xl border border-outline-variant bg-surface-container-low px-3.5 py-2.5 font-sans text-sm leading-5 text-foreground focus:border-primary focus:ring-0 focus:outline-none"
          />
        </Label>
      </div>
      {scope != null && onScopeChange ? (
        <Label className="flex flex-col gap-1.5">
          <span className="font-sans text-xs leading-4 font-medium tracking-[0.2px] text-foreground">
            {PROFESSIONAL_PROPOSAL_FORM_COPY.scopeLabel}
          </span>
          <Textarea
            appearance="plain"
            id="sp-scope"
            rows={3}
            placeholder={PROFESSIONAL_PROPOSAL_FORM_COPY.scopePlaceholder}
            value={scope}
            onChange={(event) => onScopeChange(event.target.value)}
            className="rounded-xl border border-outline-variant bg-surface-container-low px-3.5 py-2.5 font-sans text-sm leading-5 text-foreground focus:border-primary focus:ring-0 focus:outline-none"
          />
        </Label>
      ) : null}
      <div className="flex items-center justify-end gap-3 pt-2">
        <Button
          variant="plain"
          type="button"
          onClick={onCancel}
          className="rounded-full px-5 py-2.5 font-sans text-xs leading-4 font-medium tracking-[0.2px] text-muted-foreground hover:text-foreground"
        >
          {PROFESSIONAL_PROPOSAL_FORM_COPY.cancel}
        </Button>
        <Button
          variant="plain"
          type="submit"
          className="rounded-full bg-primary px-6 py-2.5 font-sans text-xs leading-4 font-medium tracking-[0.2px] text-primary-foreground hover:bg-primary-hover"
        >
          {PROFESSIONAL_PROPOSAL_FORM_COPY.submit}
        </Button>
      </div>
    </form>
  );
}

StudioProposalForm.displayName = "StudioProposalForm";

export { StudioProposalForm };
