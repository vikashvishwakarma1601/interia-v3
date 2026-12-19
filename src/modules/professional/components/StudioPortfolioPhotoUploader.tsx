"use client";

import * as React from "react";

import type { ProfessionalCaseStudyPhoto } from "@/mocks/professional";
import { cn } from "@/lib/utils";
import { StudioCard } from "@/modules/professional/components/StudioCard";
import { StudioMaterialIcon } from "@/icons/StudioMaterialIcon";
import { StudioPortfolioPhoto } from "@/modules/professional/components/StudioPortfolioPhoto";
import { StudioSectionHeading } from "@/modules/professional/components/StudioSectionHeading";
import {
  PROFESSIONAL_PORTFOLIO_FORM_COPY,
  PROFESSIONAL_PORTFOLIO_PHOTO_LIMIT,
  PROFESSIONAL_PORTFOLIO_PHOTO_MAX_BYTES,
  PROFESSIONAL_SECTION_COPY,
  PROFESSIONAL_TOAST_COPY,
} from "@/modules/professional/constants";
import { Button, Label } from "@/components/ui";

interface StudioPortfolioPhotoUploaderProps {
  photos: ProfessionalCaseStudyPhoto[];
  onChange: (photos: ProfessionalCaseStudyPhoto[]) => void;
  onError: (message: string) => void;
}

function readFileAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function StudioPortfolioPhotoUploader({
  photos,
  onChange,
  onError,
}: StudioPortfolioPhotoUploaderProps) {
  const [dragging, setDragging] = React.useState(false);

  async function addFiles(fileList: FileList | File[]) {
    const files = Array.from(fileList);
    if (files.length === 0) return;

    const remaining = PROFESSIONAL_PORTFOLIO_PHOTO_LIMIT - photos.length;
    if (remaining <= 0) {
      onError(PROFESSIONAL_TOAST_COPY.photoLimit);
      return;
    }

    const accepted: ProfessionalCaseStudyPhoto[] = [];
    for (const file of files.slice(0, remaining)) {
      const isImage =
        file.type === "image/jpeg" ||
        file.type === "image/png" ||
        file.type === "image/jpg";
      if (!isImage) {
        onError(PROFESSIONAL_TOAST_COPY.photoType);
        continue;
      }
      if (file.size > PROFESSIONAL_PORTFOLIO_PHOTO_MAX_BYTES) {
        onError(PROFESSIONAL_TOAST_COPY.photoSize);
        continue;
      }

      try {
        const src = await readFileAsDataUrl(file);
        accepted.push({
          id: `photo-${Date.now()}-${accepted.length}`,
          src,
          label:
            photos.length + accepted.length === 0
              ? PROFESSIONAL_PORTFOLIO_FORM_COPY.coverPhoto
              : file.name,
        });
      } catch {
        onError(PROFESSIONAL_TOAST_COPY.photoFailed);
      }
    }

    if (accepted.length > 0) {
      onChange([...photos, ...accepted]);
    }
  }

  function removePhoto(photoId: string) {
    const next = photos
      .filter((photo) => photo.id !== photoId)
      .map((photo, index) => ({
        ...photo,
        label:
          index === 0
            ? PROFESSIONAL_PORTFOLIO_FORM_COPY.coverPhoto
            : photo.label,
      }));
    onChange(next);
  }

  return (
    <StudioCard as="section" className="flex flex-col gap-4 p-5 md:p-6">
      <StudioSectionHeading
        title={PROFESSIONAL_SECTION_COPY.photography}
        action={
          <span className="font-sans text-xs leading-4 text-muted-foreground tabular-nums">
            {photos.length} of {PROFESSIONAL_PORTFOLIO_PHOTO_LIMIT} photos added
          </span>
        }
      />

      <Label
        htmlFor="pf-file-input"
        onDragEnter={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={(event) => {
          event.preventDefault();
          setDragging(false);
        }}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          void addFiles(event.dataTransfer.files);
        }}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed bg-surface-container-low/70 p-6 text-center transition-colors",
          dragging ? "border-sage" : "border-outline-variant hover:border-sage",
        )}
      >
        <div className="flex size-11 items-center justify-center rounded-full border border-outline-variant/60 bg-card text-sage">
          <StudioMaterialIcon name="cloud_upload" className="text-[22px]" />
        </div>
        <span className="font-sans text-[15px] leading-5 font-semibold text-foreground">
          {PROFESSIONAL_PORTFOLIO_FORM_COPY.dropzoneTitle}
        </span>
        <span className="font-sans text-xs leading-4 text-muted-foreground">
          {PROFESSIONAL_PORTFOLIO_FORM_COPY.dropzoneHint}
        </span>
        <input
          id="pf-file-input"
          type="file"
          multiple
          accept="image/jpeg,image/png"
          className="sr-only"
          onChange={(event) => {
            if (event.target.files) void addFiles(event.target.files);
            event.target.value = "";
          }}
        />
      </Label>

      {photos.length > 0 ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {photos.map((photo, index) => (
            <div
              key={photo.id}
              className="relative overflow-hidden rounded-xl border border-outline-variant/60"
            >
              <div className="relative h-32 w-full">
                <StudioPortfolioPhoto
                  src={photo.src}
                  alt={photo.label}
                  sizes="(min-width: 640px) 30vw, 100vw"
                />
              </div>
              <span
                className={cn(
                  "absolute top-2 left-2 rounded-full px-2.5 py-0.5 font-sans text-xs leading-[14px] font-medium tracking-[0.2px]",
                  index === 0
                    ? "bg-primary text-primary-foreground"
                    : "bg-card/90 text-foreground",
                )}
              >
                {index === 0
                  ? PROFESSIONAL_PORTFOLIO_FORM_COPY.coverPhoto
                  : photo.label}
              </span>
              <Button
                variant="plain"
                type="button"
                aria-label={`Remove ${photo.label}`}
                onClick={() => removePhoto(photo.id)}
                className="absolute top-2 right-2 flex size-7 items-center justify-center rounded-full bg-card/90 text-foreground hover:text-destructive"
              >
                <StudioMaterialIcon name="close" className="text-[16px]" />
              </Button>
            </div>
          ))}
        </div>
      ) : null}
    </StudioCard>
  );
}

StudioPortfolioPhotoUploader.displayName = "StudioPortfolioPhotoUploader";

export { StudioPortfolioPhotoUploader };
