"use client";

import * as React from "react";

import { UploadSimple, X } from "@/icons/phosphor";
import Image from "next/image";

import { cn } from "@/lib/utils";
import {
  AESTHETIC_OPTIONS,
  INVESTMENT_BAND_OPTIONS,
  MATERIAL_SUGGESTIONS,
  POST_REQUIREMENT_UPLOAD_ACCEPT,
  POST_REQUIREMENT_UPLOAD_MAX_BYTES,
} from "@/modules/homeowner/postRequirement/constants";
import type { PostRequirementFormState } from "@/modules/homeowner/postRequirement/types";

import { Icon } from "@/icons/Icon";
import {
  Input,
  Select,
  Textarea,
  Typography,
  Button,
  Label,
} from "@/components/ui";

export interface StepUploadInspirationProps {
  form: PostRequirementFormState;
  onChange: (patch: Partial<PostRequirementFormState>) => void;
}

function StepUploadInspiration({ form, onChange }: StepUploadInspirationProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);

  const addFiles = React.useCallback(
    (files: FileList | null) => {
      if (!files?.length) return;
      const next: { id: string; previewUrl: string }[] = [
        ...form.inspirationItems,
      ];
      for (const file of Array.from(files)) {
        if (file.size > POST_REQUIREMENT_UPLOAD_MAX_BYTES) continue;
        if (!file.type.startsWith("image/")) continue;
        const id =
          typeof crypto !== "undefined" && crypto.randomUUID
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random()}`;
        next.push({ id, previewUrl: URL.createObjectURL(file) });
      }
      onChange({ inspirationItems: next });
    },
    [form.inspirationItems, onChange],
  );

  const removeAt = (id: string) => {
    const item = form.inspirationItems.find((i) => i.id === id);
    if (item) URL.revokeObjectURL(item.previewUrl);
    onChange({
      inspirationItems: form.inspirationItems.filter((i) => i.id !== id),
    });
  };

  const toggleMaterial = (tag: string) => {
    const has = form.materialTags.includes(tag);
    onChange({
      materialTags: has
        ? form.materialTags.filter((t) => t !== tag)
        : [...form.materialTags, tag],
    });
  };

  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
      <div className="min-w-0 flex-1 space-y-6">
        <section className="rounded-xl border border-border bg-card p-8 shadow-sm md:p-10">
          <div className="flex flex-col gap-2">
            <Typography
              variant="overline"
              color="muted"
              className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground"
              as="p"
            >
              Visual Direction
            </Typography>
            <Typography variant="headline2" className="text-foreground" as="h2">
              Upload Inspiration
            </Typography>
            <Typography
              variant="body"
              color="muted"
              className="max-w-xl text-muted-foreground"
              as="p"
            >
              Help designers understand your aesthetic by uploading moodboards,
              sketches, or photos of spaces you love.
            </Typography>
          </div>

          <div className="mt-8">
            <Label
              htmlFor="inspiration-upload"
              onDragOver={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
              onDrop={(e) => {
                e.preventDefault();
                e.stopPropagation();
                addFiles(e.dataTransfer.files);
              }}
              className={cn(
                "flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border px-6 py-12 text-center transition-colors",
                "hover:border-primary/40 hover:bg-background/50",
              )}
            >
              <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-primary/10">
                <Icon
                  icon={UploadSimple}
                  size="lg"
                  className="text-primary"
                  weight="bold"
                />
              </div>
              <p className="text-sm font-bold text-foreground">
                Drag and drop images or{" "}
                <span className="text-primary underline-offset-2 hover:underline">
                  browse
                </span>
              </p>
              <p className="mt-2 text-xs uppercase tracking-tight text-muted-foreground">
                JPG, PNG up to 10MB each
              </p>
              <input
                id="inspiration-upload"
                ref={inputRef}
                type="file"
                accept={POST_REQUIREMENT_UPLOAD_ACCEPT}
                multiple
                className="sr-only"
                onChange={(e) => {
                  addFiles(e.target.files);
                  e.target.value = "";
                }}
              />
            </Label>
          </div>

          {form.inspirationItems.length > 0 ? (
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {form.inspirationItems.map((item) => (
                <div
                  key={item.id}
                  className="group relative aspect-square overflow-hidden rounded-lg bg-muted shadow-sm"
                >
                  <Image
                    src={item.previewUrl}
                    alt=""
                    fill
                    unoptimized
                    className="object-cover"
                    sizes="200px"
                  />
                  <Button
                    variant="plain"
                    type="button"
                    onClick={() => removeAt(item.id)}
                    className="absolute right-2 top-2 flex size-7 items-center justify-center rounded-full bg-black/50 text-white opacity-0 transition-opacity group-hover:opacity-100"
                    aria-label="Remove image"
                  >
                    <Icon icon={X} size="sm" color="inherit" />
                  </Button>
                </div>
              ))}
            </div>
          ) : null}
        </section>

        <section className="rounded-xl border border-border bg-card p-8 shadow-sm md:p-10">
          <div className="flex flex-col gap-2">
            <Typography
              variant="overline"
              color="muted"
              className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground"
              as="p"
            >
              Project Brief
            </Typography>
            <Typography variant="headline2" className="text-foreground" as="h2">
              Describe your vision
            </Typography>
            <Typography
              variant="body"
              color="muted"
              className="text-muted-foreground"
              as="p"
            >
              The more details you provide, the more accurate the bids will be.
            </Typography>
          </div>

          <div className="mt-8 flex flex-col gap-6">
            <div>
              <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                Project Title
              </Label>
              <Input
                className="mt-2 rounded-lg border-0 bg-background px-6 py-4"
                value={form.projectTitle}
                onChange={(e) => onChange({ projectTitle: e.target.value })}
                placeholder="e.g. Modern Minimalist Master Suite Renovation"
              />
            </div>
            <div>
              <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                Detailed Description
              </Label>
              <Textarea
                className="mt-2 min-h-36 rounded-lg border-0 bg-background px-6 py-4"
                value={form.projectDescription}
                onChange={(e) =>
                  onChange({ projectDescription: e.target.value })
                }
                placeholder="Tell us about your lifestyle, preferred materials, and any must-have features..."
              />
            </div>
          </div>
        </section>
      </div>

      <aside className="w-full shrink-0 rounded-xl border border-border bg-card p-8 shadow-sm lg:max-w-sm lg:p-8">
        <div className="flex flex-col gap-10">
          <div>
            <Typography
              variant="overline"
              color="muted"
              className="mb-3 text-[10px] font-normal uppercase tracking-widest text-muted-foreground"
              as="p"
            >
              Investment Scale
            </Typography>
            <Select
              options={INVESTMENT_BAND_OPTIONS.map((o) => ({
                value: o.id,
                label: o.label,
              }))}
              value={form.investmentBandId ?? undefined}
              onValueChange={(id) => onChange({ investmentBandId: id })}
              placeholder="Define Range"
              triggerClassName="h-12 rounded-lg border-border bg-card"
            />
          </div>
          <div>
            <Typography
              variant="overline"
              color="muted"
              className="mb-3 text-[10px] font-normal uppercase tracking-widest text-muted-foreground"
              as="p"
            >
              Aesthetic Pivot
            </Typography>
            <Select
              options={AESTHETIC_OPTIONS.map((o) => ({
                value: o.id,
                label: o.label,
              }))}
              value={form.aestheticId ?? undefined}
              onValueChange={(id) => onChange({ aestheticId: id })}
              placeholder="Select Aesthetic"
              triggerClassName="h-12 rounded-lg border-border bg-card"
            />
          </div>
          <div>
            <Typography
              variant="overline"
              color="muted"
              className="mb-3 text-[10px] font-normal uppercase tracking-widest text-muted-foreground"
              as="p"
            >
              Material Library
            </Typography>
            <div className="flex flex-wrap gap-2">
              {MATERIAL_SUGGESTIONS.map((m) => {
                const on = form.materialTags.includes(m);
                return (
                  <Button
                    variant="plain"
                    key={m}
                    type="button"
                    onClick={() => toggleMaterial(m)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[11px] font-bold transition-colors",
                      on
                        ? "border-primary/30 bg-primary/5 text-primary"
                        : "border-border bg-muted text-muted-foreground",
                    )}
                  >
                    {m}
                    {on ? (
                      <Icon icon={X} size="xs" className="text-primary" />
                    ) : null}
                  </Button>
                );
              })}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}

StepUploadInspiration.displayName = "StepUploadInspiration";

export { StepUploadInspiration };
