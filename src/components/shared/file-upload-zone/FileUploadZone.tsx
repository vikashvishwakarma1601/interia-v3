"use client";

import * as React from "react";

import { CloudArrowUp } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";

import { Icon } from "@/components/shared/icon/icon";
import { Button, Typography } from "@/components/ui";

interface FileUploadZoneProps {
  onFilesSelected?: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  maxSizeMB?: number;
  description?: string;
  className?: string;
}

function FileUploadZone({
  onFilesSelected,
  accept = "image/jpeg,image/png",
  multiple = true,
  maxSizeMB = 10,
  description,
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
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-8 text-center transition-colors",
        isDragging
          ? "border-primary bg-primary/5"
          : "border-slate-300 bg-slate-50 hover:border-primary/40",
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
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        className="hidden"
        onChange={handleChange}
      />
    </div>
  );
}

FileUploadZone.displayName = "FileUploadZone";

export { FileUploadZone };
export type { FileUploadZoneProps };
