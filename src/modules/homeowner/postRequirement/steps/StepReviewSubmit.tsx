"use client";

import * as React from "react";

import { PencilSimple } from "@/icons/phosphor";
import Image from "next/image";

import { cn } from "@/lib/utils";
import { POST_REQUIREMENT_FALLBACK_GALLERY } from "@/mocks/post-requirement";
import {
  BUDGET_TIER_OPTIONS,
  getEstimatedValueLabel,
  getProjectTypeById,
  getTimelineShortLabel,
} from "@/modules/homeowner/postRequirement/constants";
import type { PostRequirementFormState } from "@/modules/homeowner/postRequirement/types";

import { Icon } from "@/icons/Icon";
import { Typography, Button } from "@/components/ui";

export interface StepReviewSubmitProps {
  form: PostRequirementFormState;
  onEditGallery: () => void;
}

function StepReviewSubmit({ form, onEditGallery }: StepReviewSubmitProps) {
  const project = getProjectTypeById(form.projectTypeId);
  const title = project?.title ?? "Project type";
  const description =
    form.projectDescription.trim() ||
    "A comprehensive transformation tailored to your vision.";
  const budgetLabel =
    BUDGET_TIER_OPTIONS.find((b) => b.id === form.budgetTierId)?.rangeLabel ??
    "—";
  const gallery =
    form.inspirationItems.length > 0
      ? form.inspirationItems.map((i) => i.previewUrl)
      : POST_REQUIREMENT_FALLBACK_GALLERY;

  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-xl border border-border bg-card p-8 shadow-sm md:p-10">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-4">
            <Typography
              variant="overline"
              color="primary"
              className="text-xs font-normal uppercase tracking-[0.2em] text-primary"
              as="p"
            >
              Final Verification
            </Typography>
            <div
              className="h-px min-w-[120px] flex-1 bg-primary/20"
              aria-hidden
            />
          </div>
          <div className="grid gap-8 md:grid-cols-2 md:items-start">
            <div>
              <Typography
                variant="headline1"
                className="text-balance text-foreground md:text-4xl md:leading-tight md:tracking-tight"
                as="h2"
              >
                {title}
              </Typography>
              <Typography
                variant="body"
                className="mt-2 max-w-xl text-lg text-muted-foreground"
                as="p"
              >
                {description}
              </Typography>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-6 md:justify-end">
              <div className="text-right">
                <p className="text-[10px] font-normal uppercase tracking-widest text-muted-foreground">
                  Projected Timeline
                </p>
                <p className="mt-1 text-xl font-bold text-foreground">
                  {getTimelineShortLabel(form.timelineId)}
                </p>
              </div>
              <div className="h-12 w-px bg-primary/20" aria-hidden />
              <div className="text-right">
                <p className="text-[10px] font-normal uppercase tracking-widest text-muted-foreground">
                  Estimated Value
                </p>
                <p className="mt-1 text-xl font-bold text-primary">
                  {getEstimatedValueLabel(form.budgetTierId)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card p-8 shadow-sm md:p-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Typography
              variant="overline"
              color="muted"
              className="text-[10px] font-normal uppercase tracking-widest text-muted-foreground"
              as="p"
            >
              03 Inspiration Board
            </Typography>
            <Typography
              variant="headline2"
              className="mt-1 text-foreground"
              as="h2"
            >
              Visual Aesthetic
            </Typography>
          </div>
          <Button
            variant="plain"
            type="button"
            onClick={onEditGallery}
            className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-primary"
          >
            <Icon icon={PencilSimple} size="sm" className="text-primary" />
            Edit Gallery
          </Button>
        </div>

        <div className="mt-8 grid h-auto gap-4 md:h-[500px] md:grid-cols-4 md:grid-rows-2">
          <div className="relative min-h-[240px] overflow-hidden rounded-xl border border-border shadow-sm md:col-span-2 md:row-span-2 md:min-h-0">
            <Image
              src={gallery[0]}
              alt=""
              fill
              unoptimized={gallery[0].startsWith("blob:")}
              className="object-cover"
              sizes="(min-width: 768px) 40vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute bottom-4 left-4 rounded-full bg-card/20 px-3 py-1 backdrop-blur-md">
              <span className="text-[10px] font-bold uppercase tracking-widest text-white">
                Primary Mood
              </span>
            </div>
          </div>
          <div className="relative min-h-[200px] overflow-hidden rounded-xl border border-border shadow-sm md:col-span-2 md:min-h-0">
            <Image
              src={gallery[1] ?? gallery[0]}
              alt=""
              fill
              unoptimized={(gallery[1] ?? gallery[0]).startsWith("blob:")}
              className="object-cover"
              sizes="(min-width: 768px) 40vw, 50vw"
            />
          </div>
          <div className="relative min-h-[200px] overflow-hidden rounded-xl border border-border shadow-sm md:min-h-0">
            <Image
              src={gallery[2] ?? gallery[0]}
              alt=""
              fill
              unoptimized={(gallery[2] ?? gallery[0]).startsWith("blob:")}
              className="object-cover"
              sizes="(min-width: 768px) 20vw, 50vw"
            />
          </div>
          <Button
            variant="plain"
            type="button"
            onClick={onEditGallery}
            className={cn(
              "flex min-h-[160px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-primary/30 bg-muted text-center transition-colors",
              "hover:border-primary/50 hover:bg-background",
            )}
          >
            <Icon
              icon={PencilSimple}
              size="lg"
              className="text-muted-foreground"
            />
            <span className="mt-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              Add More
            </span>
          </Button>
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card p-6 shadow-sm md:p-7">
        <div className="flex items-center gap-2">
          <Icon
            icon={PencilSimple}
            size="sm"
            className="text-muted-foreground"
          />
          <Typography
            variant="overline"
            className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground"
            as="p"
          >
            Selection Summary
          </Typography>
        </div>
        <dl className="mt-4 divide-y divide-primary/10">
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
              Type
            </dt>
            <dd className="text-[11px] font-bold text-foreground">{title}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
              Location
            </dt>
            <dd className="text-[11px] font-bold text-foreground">
              {form.location.trim() || "—"}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
              Budget
            </dt>
            <dd className="text-[11px] font-bold text-foreground">
              {budgetLabel}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
              Duration
            </dt>
            <dd className="text-[11px] font-bold text-foreground">
              {getTimelineShortLabel(form.timelineId)}
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
}

StepReviewSubmit.displayName = "StepReviewSubmit";

export { StepReviewSubmit };
