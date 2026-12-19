"use client";

import { Trash } from "@/icons/phosphor";

import { DESIGNER_ONBOARDING_STYLE_OPTIONS } from "@/modules/designer/onboarding/constants";

import { FileUploadZone } from "@/components/shared/file-upload-zone/FileUploadZone";
import { Icon } from "@/icons/Icon";
import { Input, Select, Badge, Typography, Button } from "@/components/ui";

interface PortfolioProjectCardProps {
  index: number;
  tags: string[];
  showRemove: boolean;
  onRemove: () => void;
}

export function PortfolioProjectCard({
  index,
  tags,
  showRemove,
  onRemove,
}: PortfolioProjectCardProps) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <Typography variant="bodySmallBold" color="default">
          Project {index + 1}
        </Typography>
        {showRemove && (
          <Button
            variant="plain"
            type="button"
            onClick={onRemove}
            className="cursor-pointer text-muted-foreground hover:text-red-500"
          >
            <Icon icon={Trash} size="md" color="inherit" />
          </Button>
        )}
      </div>

      <Input label="Project Name" placeholder="e.g. Modern Kitchen Redesign" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Select
          label="Style Category"
          options={[...DESIGNER_ONBOARDING_STYLE_OPTIONS]}
          placeholder="Minimalist"
          fullWidth
        />
        <Input label="Date Range" placeholder="May - Nov" />
      </div>

      <FileUploadZone
        description="Upload 3-20 high-quality images per project"
        maxSizeMB={10}
      />

      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Badge key={tag} variant="primary" size="md">
              {tag}
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
