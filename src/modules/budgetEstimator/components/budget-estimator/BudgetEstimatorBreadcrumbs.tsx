import * as React from "react";

import { CaretRight } from "@phosphor-icons/react";
import Link from "next/link";

import { cn } from "@/lib/utils";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BudgetEstimatorBreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

function BudgetEstimatorBreadcrumbs({
  items,
  className,
}: BudgetEstimatorBreadcrumbsProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn("flex flex-wrap items-center gap-2", className)}
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${index}`}>
            {index > 0 ? (
              <Icon
                icon={CaretRight}
                size="xs"
                color="muted"
                className="text-muted-foreground"
              />
            ) : null}
            {isLast || !item.href ? (
              <Typography
                variant="bodySmallMedium"
                color={isLast ? "primary" : "muted"}
                as="span"
                className={cn(!isLast && "text-muted-foreground")}
              >
                {item.label}
              </Typography>
            ) : (
              <Link
                href={item.href}
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                <Typography variant="bodySmallMedium" color="inherit" as="span">
                  {item.label}
                </Typography>
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}

BudgetEstimatorBreadcrumbs.displayName = "BudgetEstimatorBreadcrumbs";

export { BudgetEstimatorBreadcrumbs };
export type { BudgetEstimatorBreadcrumbsProps, BreadcrumbItem };
