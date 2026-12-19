"use client";

import * as React from "react";

import { Camera } from "@/icons/phosphor";

import { cn } from "@/lib/utils";

import { Avatar } from "@/components/shared/avatar/avatar";
import { Icon } from "@/icons/Icon";
import { Typography, Button } from "@/components/ui";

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
      <Button
        variant="plain"
        type="button"
        onClick={handleClick}
        className="relative flex size-16 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-border bg-muted transition-colors hover:border-primary/50 hover:bg-primary/5"
      >
        {imageUrl ? (
          <Avatar src={imageUrl} alt="Profile" className="size-full" />
        ) : (
          <Icon icon={Camera} size="lg" color="muted" />
        )}
      </Button>
      <div className="flex flex-col gap-0.5">
        <Typography variant="bodySmallBold" color="default">
          Profile Photo
        </Typography>
        <Typography variant="caption" color="muted">
          Clear headshot, JPG or PNG, Max 2MB
        </Typography>
        <Button
          variant="plain"
          type="button"
          onClick={handleClick}
          className="cursor-pointer text-left text-xs font-bold text-primary hover:underline"
        >
          UPLOAD IMAGE
        </Button>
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
