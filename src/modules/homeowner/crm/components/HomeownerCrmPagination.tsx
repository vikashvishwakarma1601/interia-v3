"use client";

import { CaretLeft, CaretRight } from "@/icons/phosphor";

import { cn } from "@/lib/utils";

import { Icon } from "@/icons/Icon";
import { Button } from "@/components/ui";

interface HomeownerCrmPaginationProps {
  page: number;
  totalPages: number;
  onPrev: () => void;
  onNext: () => void;
  leadingLabel?: string;
  pageLabel: string;
  className?: string;
}

function HomeownerCrmPagination({
  page,
  totalPages,
  onPrev,
  onNext,
  leadingLabel,
  pageLabel,
  className,
}: HomeownerCrmPaginationProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-2 tabular-nums",
        className,
      )}
    >
      <span className="font-sans text-[13px] leading-[18px] text-muted-foreground">
        {leadingLabel ?? pageLabel}
      </span>
      <div className="flex items-center gap-2">
        <Button
          variant="plain"
          type="button"
          onClick={onPrev}
          disabled={page <= 1}
          className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1 font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] text-foreground uppercase hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Icon icon={CaretLeft} size="xs" className="text-foreground" />
          Prev
        </Button>
        {leadingLabel ? (
          <span className="px-1 font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] text-muted-foreground">
            {pageLabel}
          </span>
        ) : null}
        <Button
          variant="plain"
          type="button"
          onClick={onNext}
          disabled={page >= totalPages}
          className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1 font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] text-foreground uppercase hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
          <Icon icon={CaretRight} size="xs" className="text-foreground" />
        </Button>
      </div>
    </div>
  );
}

HomeownerCrmPagination.displayName = "HomeownerCrmPagination";

export { HomeownerCrmPagination };
