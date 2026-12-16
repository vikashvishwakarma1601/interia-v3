"use client";

import { Check } from "@phosphor-icons/react";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

const guidelines = [
  "Use JPG or PNG files, Max 10MB each",
  "Upload between 3-20 projects",
  "Professional photography significantly improves visibility",
];

export function PortfolioGuidelines() {
  return (
    <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
      <Typography variant="bodySmallBold" color="success" className="mb-3">
        Portfolio Guidelines
      </Typography>
      <ul className="flex flex-col gap-2">
        {guidelines.map((guideline) => (
          <li key={guideline} className="flex items-start gap-2">
            <Icon
              icon={Check}
              size="sm"
              color="inherit"
              className="mt-0.5 text-emerald-600"
            />
            <Typography variant="caption" color="default">
              {guideline}
            </Typography>
          </li>
        ))}
      </ul>
    </div>
  );
}
