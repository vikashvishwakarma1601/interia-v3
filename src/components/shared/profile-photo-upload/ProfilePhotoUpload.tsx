"use client";

import * as React from "react";

import { Camera } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

interface ProfilePhotoUploadProps {
  imageUrl?: string;
  onUpload?: (file: File) => void;
  className?: string;
}

function ProfilePhotoUpload({
  imageUrl,
  onUpload,
  className,
}: ProfilePhotoUploadProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);

  const handleClick = () => inputRef.current?.click();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onUpload?.(file);
  };

  return (
    <div className={cn("flex items-center gap-4", className)}>
      <button
        type="button"
        onClick={handleClick}
        className="relative flex size-16 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-slate-300 bg-slate-50 transition-colors hover:border-primary/50 hover:bg-primary/5"
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt="Profile"
            className="size-full object-cover"
          />
        ) : (
          <Icon icon={Camera} size="lg" color="muted" />
        )}
      </button>
      <div className="flex flex-col gap-0.5">
        <Typography variant="bodySmallBold" color="default">
          Profile Photo
        </Typography>
        <Typography variant="caption" color="muted">
          Clear headshot, JPG or PNG, Max 2MB
        </Typography>
        <button
          type="button"
          onClick={handleClick}
          className="cursor-pointer text-left text-xs font-bold text-primary hover:underline"
        >
          UPLOAD IMAGE
        </button>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png"
        className="hidden"
        onChange={handleChange}
      />
    </div>
  );
}

ProfilePhotoUpload.displayName = "ProfilePhotoUpload";

export { ProfilePhotoUpload };
export type { ProfilePhotoUploadProps };
