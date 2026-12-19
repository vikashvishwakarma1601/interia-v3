"use client";

import * as React from "react";

import { MapPin, Coins, Clock } from "@/icons/phosphor";
import Image from "next/image";

import { cn } from "@/lib/utils";
import { POST_REQUIREMENT_MAP_IMAGE } from "@/mocks/post-requirement";
import {
  BUDGET_TIER_OPTIONS,
  TIMELINE_OPTIONS,
} from "@/modules/homeowner/postRequirement/constants";
import type { PostRequirementFormState } from "@/modules/homeowner/postRequirement/types";

import { Icon } from "@/icons/Icon";
import { Input, Select, Typography, Button, Label } from "@/components/ui";

export interface StepPlanDetailsProps {
  form: PostRequirementFormState;
  onChange: (patch: Partial<PostRequirementFormState>) => void;
}

function StepPlanDetails({ form, onChange }: StepPlanDetailsProps) {
  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-xl border border-border bg-card p-8 shadow-sm md:p-10">
        <div className="flex items-center gap-4">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent">
            <Icon
              icon={MapPin}
              size="md"
              className="text-primary"
              weight="bold"
            />
          </div>
          <Typography
            variant="headline3"
            className="text-balance text-foreground"
            as="h2"
          >
            Where is the project located?
          </Typography>
        </div>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div className="flex flex-col gap-3">
            <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              Project City or Neighborhood
            </Label>
            <Input
              value={form.location}
              onChange={(e) => onChange({ location: e.target.value })}
              placeholder="e.g. West Village, New York"
              className="rounded-xl border-0 bg-input px-4 py-4 text-base"
            />
            <Typography
              variant="bodySmall"
              color="muted"
              className="text-pretty text-muted-foreground"
              as="p"
            >
              Knowing the location helps us match you with local designers
              familiar with regional building codes and material sourcing.
            </Typography>
          </div>
          <div
            className={cn(
              "relative min-h-[192px] overflow-hidden rounded-xl border border-border shadow-sm",
            )}
          >
            <Image
              src={POST_REQUIREMENT_MAP_IMAGE}
              alt=""
              fill
              className="object-cover"
              sizes="(min-width: 768px) 40vw, 100vw"
            />
            <div
              className="absolute inset-0 bg-primary/10 mix-blend-multiply"
              aria-hidden
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="rounded-full bg-card/90 p-4 shadow-lg">
                <Icon
                  icon={MapPin}
                  size="lg"
                  className="text-primary"
                  weight="fill"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card p-8 shadow-sm md:p-10">
        <div className="flex items-center gap-4">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent">
            <Icon
              icon={Coins}
              size="md"
              className="text-primary"
              weight="bold"
            />
          </div>
          <Typography
            variant="headline3"
            className="text-balance text-foreground"
            as="h2"
          >
            What is your estimated investment?
          </Typography>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BUDGET_TIER_OPTIONS.map((opt) => {
            const selected = form.budgetTierId === opt.id;
            return (
              <Button
                variant="plain"
                key={opt.id}
                type="button"
                onClick={() => onChange({ budgetTierId: opt.id })}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-xl border-2 p-6 text-center shadow-sm transition-colors",
                  selected
                    ? "border-primary bg-[rgba(255,219,208,0.05)]"
                    : "border-border bg-card",
                )}
              >
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  {opt.tierLabel}
                </span>
                <span className="text-lg font-bold text-foreground">
                  {opt.rangeLabel}
                </span>
              </Button>
            );
          })}
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card p-8 shadow-sm md:p-10">
        <div className="flex items-center gap-4">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent">
            <Icon
              icon={Clock}
              size="md"
              className="text-primary"
              weight="bold"
            />
          </div>
          <Typography
            variant="headline3"
            className="text-balance text-foreground"
            as="h2"
          >
            Anticipated timeline for completion?
          </Typography>
        </div>
        <div className="mt-8 max-w-md">
          <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            Desired Project Duration
          </Label>
          <div className="mt-2">
            <Select
              options={TIMELINE_OPTIONS.map((t) => ({
                value: t.id,
                label: t.label,
              }))}
              value={form.timelineId ?? undefined}
              onValueChange={(id) => onChange({ timelineId: id })}
              placeholder="Select duration"
              triggerClassName="h-14 rounded-xl border-0 bg-input px-4 text-base"
            />
          </div>
          <Typography
            variant="bodySmall"
            color="muted"
            className="mt-4 text-pretty text-muted-foreground"
            as="p"
          >
            Timelines are estimates only. Your designer will provide a formal
            project schedule after the initial site survey.
          </Typography>
        </div>
      </section>
    </div>
  );
}

StepPlanDetails.displayName = "StepPlanDetails";

export { StepPlanDetails };
