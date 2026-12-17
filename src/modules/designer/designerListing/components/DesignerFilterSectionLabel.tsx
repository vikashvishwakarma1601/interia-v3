"use client";

import * as React from "react";

import type { Icon as PhosphorIcon } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

type DesignerFilterSectionLabelProps = {
  icon: PhosphorIcon;
  children: React.ReactNode;
  className?: string;
};

function DesignerFilterSectionLabel({
  icon,
  children,
  className,
}: DesignerFilterSectionLabelProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Icon icon={icon} size="sm" color="primary" className="text-primary" />
      <Typography
        variant="overline"
        color="primary"
        className="text-muted-foreground"
        as="span"
      >
        {children}
      </Typography>
    </div>
  );
}

DesignerFilterSectionLabel.displayName = "DesignerFilterSectionLabel";

export { DesignerFilterSectionLabel };
