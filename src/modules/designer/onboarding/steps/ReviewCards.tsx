"use client";

import { Clock, Check } from "@phosphor-icons/react";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

const benefitItems = [
  "Priority project matching",
  "Emerge with credibility",
  "Direct deposit activation",
  "Professional Badges",
];

export function ReviewCards() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
      <div className="rounded-xl bg-teal-600 p-6 text-white lg:col-span-3">
        <div className="flex items-start gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/20">
            <Icon
              icon={Clock}
              size="md"
              color="inherit"
              className="text-white"
            />
          </div>
          <div className="flex flex-col gap-2">
            <Typography
              variant="bodyBold"
              color="inherit"
              className="text-white"
            >
              Review in Progress
            </Typography>
            <Typography
              variant="bodySmall"
              color="inherit"
              className="text-white/80"
            >
              Our compliance team is currently reviewing your submitted
              professional credentials. This manual process typically takes
              between 24 and 48 hours.
            </Typography>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-teal-200 bg-teal-50 p-5 lg:col-span-2">
        <Typography variant="bodyBold" color="default" className="mb-3">
          Why we verify
        </Typography>
        <Typography variant="caption" color="muted" className="mb-3">
          We verify all professionals to ensure designers on Interia are
          accredited, insured, and trustworthy. This builds trust with clients.
        </Typography>
        <ul className="flex flex-col gap-1.5">
          {benefitItems.map((item) => (
            <li key={item} className="flex items-center gap-2 mt-2">
              <Icon
                icon={Check}
                size="xs"
                color="inherit"
                className="text-teal-600"
              />
              <Typography variant="caption" color="default">
                {item}
              </Typography>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
