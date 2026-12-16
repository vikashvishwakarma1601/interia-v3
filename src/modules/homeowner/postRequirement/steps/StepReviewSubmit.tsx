"use client";

import * as React from "react";

import { PencilSimple } from "@phosphor-icons/react";
import Image from "next/image";

import { cn } from "@/lib/utils";
import {
  BUDGET_TIER_OPTIONS,
  getEstimatedValueLabel,
  getProjectTypeById,
  getTimelineShortLabel,
} from "@/modules/homeowner/postRequirement/data/PostRequirementOptions";
import type { PostRequirementFormState } from "@/modules/homeowner/postRequirement/types";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

export interface StepReviewSubmitProps {
  form: PostRequirementFormState;
  onEditGallery: () => void;
}

const FALLBACK_GALLERY = [
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&h=1000&fit=crop&q=80",
  "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop&q=80",
  "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=600&h=800&fit=crop&q=80",
];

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
      : FALLBACK_GALLERY;

  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-xl bg-white p-8 shadow-sm md:p-10">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-4">
            <Typography
              variant="overline"
              color="primary"
              className="text-xs font-extrabold uppercase tracking-[0.2em] text-primary"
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
                className="text-balance text-slate-900 md:text-4xl md:leading-tight md:tracking-tight"
                as="h2"
              >
                {title}
              </Typography>
              <Typography
                variant="body"
                className="mt-2 max-w-xl text-lg text-slate-500"
                as="p"
              >
                {description}
              </Typography>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-6 md:justify-end">
              <div className="text-right">
                <p className="text-[10px] font-normal uppercase tracking-widest text-slate-400">
                  Projected Timeline
                </p>
                <p className="mt-1 text-xl font-bold text-slate-900">
                  {getTimelineShortLabel(form.timelineId)}
                </p>
              </div>
              <div className="h-12 w-px bg-primary/20" aria-hidden />
              <div className="text-right">
                <p className="text-[10px] font-normal uppercase tracking-widest text-slate-400">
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

      <section className="rounded-xl bg-white p-8 shadow-sm md:p-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Typography
              variant="overline"
              color="muted"
              className="text-[10px] font-normal uppercase tracking-widest text-slate-400"
              as="p"
            >
              03 Inspiration Board
            </Typography>
            <Typography
              variant="headline2"
              className="mt-1 text-slate-900"
              as="h2"
            >
              Visual Aesthetic
            </Typography>
          </div>
          <button
            type="button"
            onClick={onEditGallery}
            className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-primary"
          >
            <Icon icon={PencilSimple} size="sm" className="text-primary" />
            Edit Gallery
          </button>
        </div>

        <div className="mt-8 grid h-auto gap-4 md:h-[500px] md:grid-cols-4 md:grid-rows-2">
          <div className="relative min-h-[240px] overflow-hidden rounded-xl shadow-lg md:col-span-2 md:row-span-2 md:min-h-0">
            <Image
              src={gallery[0]}
              alt=""
              fill
              unoptimized={gallery[0].startsWith("blob:")}
              className="object-cover"
              sizes="(min-width: 768px) 40vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute bottom-4 left-4 rounded-full bg-white/20 px-3 py-1 backdrop-blur-md">
              <span className="text-[10px] font-bold uppercase tracking-widest text-white">
                Primary Mood
              </span>
            </div>
          </div>
          <div className="relative min-h-[200px] overflow-hidden rounded-xl md:col-span-2 md:min-h-0">
            <Image
              src={gallery[1] ?? gallery[0]}
              alt=""
              fill
              unoptimized={(gallery[1] ?? gallery[0]).startsWith("blob:")}
              className="object-cover"
              sizes="(min-width: 768px) 40vw, 50vw"
            />
          </div>
          <div className="relative min-h-[200px] overflow-hidden rounded-xl md:min-h-0">
            <Image
              src={gallery[2] ?? gallery[0]}
              alt=""
              fill
              unoptimized={(gallery[2] ?? gallery[0]).startsWith("blob:")}
              className="object-cover"
              sizes="(min-width: 768px) 20vw, 50vw"
            />
          </div>
          <button
            type="button"
            onClick={onEditGallery}
            className={cn(
              "flex min-h-[160px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-primary/30 bg-[#ebe7e6] text-center transition-colors",
              "hover:border-primary/50 hover:bg-canvas",
            )}
          >
            <Icon icon={PencilSimple} size="lg" className="text-slate-400" />
            <span className="mt-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Add More
            </span>
          </button>
        </div>
      </section>

      <section className="rounded-xl border border-primary/5 bg-canvas p-6 shadow-sm md:p-7">
        <div className="flex items-center gap-2">
          <Icon icon={PencilSimple} size="sm" className="text-[#59413a]" />
          <Typography
            variant="overline"
            className="text-[10px] font-bold uppercase tracking-widest text-[#59413a]"
            as="p"
          >
            Selection Summary
          </Typography>
        </div>
        <dl className="mt-4 divide-y divide-primary/10">
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
              Type
            </dt>
            <dd className="text-[11px] font-bold text-cta-dark">{title}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
              Location
            </dt>
            <dd className="text-[11px] font-bold text-cta-dark">
              {form.location.trim() || "—"}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
              Budget
            </dt>
            <dd className="text-[11px] font-bold text-cta-dark">
              {budgetLabel}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
              Duration
            </dt>
            <dd className="text-[11px] font-bold text-cta-dark">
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
