"use client";

import * as React from "react";

import { CaretLeft, CaretRight } from "@/icons/phosphor";

import { cn } from "@/lib/utils";
import { DesignerFeedbackExpandedCard } from "@/modules/designer/designerProfile/components/designer-reviews-tab/DesignerFeedbackExpandedCard";
import { DesignerReviewsPerformanceMetrics } from "@/modules/designer/designerProfile/components/designer-reviews-tab/DesignerReviewsPerformanceMetrics";
import { DesignerReviewsRatingOverview } from "@/modules/designer/designerProfile/components/designer-reviews-tab/DesignerReviewsRatingOverview";
import {
  DESIGNER_PROFILE_REVIEW_SORT_OPTIONS,
  DESIGNER_PROFILE_REVIEWS_PAGE_SIZE,
} from "@/modules/designer/designerProfile/constants";
import type { DesignerProfileViewModel } from "@/modules/designer/designerProfile/types";

import { Icon } from "@/icons/Icon";
import { Select, Button, Typography } from "@/components/ui";

interface DesignerProfileReviewsTabPanelProps {
  view: DesignerProfileViewModel;
  className?: string;
}

function DesignerProfileReviewsTabPanel({
  view,
  className,
}: DesignerProfileReviewsTabPanelProps) {
  const [sort, setSort] = React.useState<string>("newest");
  const [page, setPage] = React.useState(1);

  const sortedReviews = React.useMemo(() => {
    const list = [...view.reviews];
    if (sort === "oldest") {
      list.reverse();
    }
    return list;
  }, [view.reviews, sort]);

  const totalPages = Math.max(
    1,
    Math.ceil(sortedReviews.length / DESIGNER_PROFILE_REVIEWS_PAGE_SIZE),
  );
  const safePage = Math.min(page, totalPages);
  const pageItems = sortedReviews.slice(
    (safePage - 1) * DESIGNER_PROFILE_REVIEWS_PAGE_SIZE,
    safePage * DESIGNER_PROFILE_REVIEWS_PAGE_SIZE,
  );

  React.useEffect(() => {
    setPage(1);
  }, [sort]);

  React.useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  const canPrev = safePage > 1;
  const canNext = safePage < totalPages;

  return (
    <div className={cn("flex flex-col gap-10", className)}>
      <DesignerReviewsRatingOverview summary={view.reviewsSummary} />
      <DesignerReviewsPerformanceMetrics
        metrics={view.reviewsSummary.performance}
      />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Typography
          variant="headline3"
          color="default"
          className="text-xl font-bold text-foreground"
          as="h2"
        >
          Client Feedback
        </Typography>
        <Select
          options={[...DESIGNER_PROFILE_REVIEW_SORT_OPTIONS]}
          value={sort}
          onValueChange={setSort}
          className="w-full sm:w-52"
          aria-label="Sort reviews"
        />
      </div>

      <div className="flex flex-col gap-8">
        {pageItems.map((r) => (
          <DesignerFeedbackExpandedCard key={r.id} review={r} />
        ))}
      </div>

      {totalPages > 1 ? (
        <nav
          className="flex flex-wrap items-center justify-center gap-2"
          aria-label="Review pages"
        >
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            className="size-10 border-primary/10"
            disabled={!canPrev}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            aria-label="Previous page"
          >
            <Icon icon={CaretLeft} size="sm" className="text-foreground" />
          </Button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <Button
              key={n}
              type="button"
              variant={n === safePage ? "primary" : "outline"}
              size="icon-sm"
              className={cn(
                "size-10 min-w-10",
                n !== safePage &&
                  "border-primary/10 font-normal text-foreground",
              )}
              onClick={() => setPage(n)}
              aria-current={n === safePage ? "page" : undefined}
            >
              {n}
            </Button>
          ))}
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            className="size-10 border-primary/10"
            disabled={!canNext}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            aria-label="Next page"
          >
            <Icon icon={CaretRight} size="sm" className="text-foreground" />
          </Button>
        </nav>
      ) : null}
    </div>
  );
}

DesignerProfileReviewsTabPanel.displayName = "DesignerProfileReviewsTabPanel";

export { DesignerProfileReviewsTabPanel };
