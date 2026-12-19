"use client";

import { VerificationChecklistItem } from "@/components/shared/verification-checklist-item/VerificationChecklistItem";
import { Typography, Button } from "@/components/ui";

export function VerificationChecklist() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <Typography variant="headline4" color="default">
          Verification Checklist
        </Typography>
        <Button
          variant="plain"
          type="button"
          className="cursor-pointer text-xs font-semibold text-success hover:underline"
        >
          Edit & Download
        </Button>
      </div>

      <div className="flex flex-col gap-2">
        <VerificationChecklistItem
          title="Identity Confirmation"
          status="approved"
        />
        <VerificationChecklistItem
          title="Professional License"
          status="approved"
        />
        <VerificationChecklistItem title="Portfolio Review" status="approved" />
        <VerificationChecklistItem
          title="Business Insurance"
          status="pending"
        />
      </div>
    </div>
  );
}
