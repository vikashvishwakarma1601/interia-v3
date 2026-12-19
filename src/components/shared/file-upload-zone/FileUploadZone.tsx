"use client";

import * as React from "react";

import { CloudArrowUp, ImageSquare } from "@/icons/phosphor";

import { cn } from "@/lib/utils";

import { Icon } from "@/icons/Icon";
import { Button, Typography } from "@/components/ui";

interface FileUploadZoneProps {
  id?: string;
  onFilesSelected?: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  maxSizeMB?: number;
  title?: string;
  description?: string;
  /** `compact` is a clickable dashed drop target without a separate browse button. */
  variant?: "default" | "compact";
  className?: string;
}

function FileUploadZone({
  id,
  onFilesSelected,
  accept = "image/jpeg,image/png",
  multiple = true,
  maxSizeMB = 10,
  title,
  description,
  variant = "default",
  className,
}: FileUploadZoneProps) {
  const [isDragging, setIsDragging] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    onFilesSelected?.(files);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    onFilesSelected?.(files);
    e.target.value = "";
  };

  const fileInput = (
    <input
      id={id}
      ref={inputRef}
      type="file"
      accept={accept}
      multiple={multiple}
      className="sr-only"
      onChange={handleChange}
    />
  );

  if (variant === "compact") {
    return (
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn("relative", className)}
      >
        <Button
          variant="plain"
          type="button"
          onClick={() => inputRef.current?.click()}
          className={cn(
            "flex w-full cursor-pointer flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed px-4 py-6 text-center transition-colors",
            isDragging
              ? "border-primary bg-primary/5"
              : "border-border bg-background hover:border-primary/40",
          )}
        >
          <Icon icon={ImageSquare} size="md" color="muted" />
          <Typography variant="bodySmallMedium" color="default">
            {title ?? "Click to attach room photos or inspiration"}
          </Typography>
          <Typography variant="caption" color="muted">
            {description ?? `JPG, PNG up to ${maxSizeMB} MB each`}
          </Typography>
        </Button>
        {fileInput}
      </div>
    );
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={cn(
        "relative flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-8 text-center transition-colors",
        isDragging
          ? "border-primary bg-primary/5"
          : "border-border bg-muted hover:border-primary/40",
        className,
      )}
    >
      <div className="flex size-12 items-center justify-center rounded-full bg-primary/10">
        <Icon
          icon={CloudArrowUp}
          size="lg"
          color="inherit"
          className="text-primary"
        />
      </div>
      <div className="flex flex-col gap-1">
        <Typography variant="bodySmallBold" color="default">
          Drag and drop images or videos
        </Typography>
        <Typography variant="caption" color="muted">
          {description ?? `Accepts JPG, PNG. Max file size ${maxSizeMB}MB`}
        </Typography>
      </div>
      <Button
        type="button"
        variant="secondary"
        size="sm"
        onClick={() => inputRef.current?.click()}
      >
        Browse Files
      </Button>
      {fileInput}
    </div>
  );
}

FileUploadZone.displayName = "FileUploadZone";

export { FileUploadZone };
export type { FileUploadZoneProps };
