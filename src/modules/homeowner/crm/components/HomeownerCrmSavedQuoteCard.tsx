"use client";

import { Copy, PencilSimple, Trash } from "@/icons/phosphor";
import Link from "next/link";

import type { HomeownerCrmQuote } from "@/mocks/homeowner-crm";
import {
  formatHomeownerCrmProposalCount,
  getHomeownerCrmQuoteStageLabel,
} from "@/modules/homeowner/crm/lib/formatHomeownerCrm";

import { Icon } from "@/icons/Icon";
import { Button } from "@/components/ui";

interface HomeownerCrmSavedQuoteCardProps {
  quote: HomeownerCrmQuote;
  onEdit: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
}

function HomeownerCrmSavedQuoteCard({
  quote,
  onEdit,
  onDuplicate,
  onDelete,
}: HomeownerCrmSavedQuoteCardProps) {
  const reviewing = quote.status === "active";

  return (
    <article className="flex flex-col justify-between gap-4 rounded-[20px] border border-border bg-card p-5 shadow-sm">
      <div className="flex flex-col gap-2.5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 flex-col gap-0.5">
            <h3 className="font-sans text-[15px] leading-5 font-semibold tracking-[0.01em] text-foreground">
              {quote.title}
            </h3>
            <span className="font-sans text-[13px] leading-[18px] text-muted-foreground tabular-nums">
              {quote.meta}
            </span>
          </div>
          <span
            className={
              reviewing
                ? "inline-flex items-center rounded-full bg-sky-50 px-2.5 py-0.5 font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] text-sky-800 uppercase"
                : "inline-flex items-center rounded-full bg-muted px-2.5 py-0.5 font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] text-muted-foreground uppercase"
            }
          >
            {getHomeownerCrmQuoteStageLabel(quote.status)}
          </span>
        </div>
        <p className="line-clamp-2 font-sans text-[13px] leading-[18px] text-pretty text-muted-foreground">
          {quote.desc}
        </p>
        <div className="flex flex-wrap items-center gap-1.5">
          {quote.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border bg-background px-2.5 py-0.5 font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
        <div className="flex items-center gap-3 tabular-nums">
          <Link
            href="/homeowner/studio-responses"
            className="inline-flex items-center gap-1 font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] text-primary uppercase hover:underline"
          >
            {formatHomeownerCrmProposalCount(quote.responses.length)}
          </Link>
          <span className="font-sans text-[13px] leading-[18px] text-muted-foreground">
            {quote.updated}
          </span>
        </div>
        <div className="inline-flex items-center gap-1">
          <Button
            variant="plain"
            type="button"
            aria-label="Edit quote"
            className="inline-flex size-8 items-center justify-center rounded-full border border-border bg-background text-foreground hover:bg-muted"
            onClick={onEdit}
          >
            <Icon icon={PencilSimple} size="sm" className="text-foreground" />
          </Button>
          <Button
            variant="plain"
            type="button"
            aria-label="Duplicate quote"
            className="inline-flex size-8 items-center justify-center rounded-full border border-border bg-background text-foreground hover:bg-muted"
            onClick={onDuplicate}
          >
            <Icon icon={Copy} size="sm" className="text-foreground" />
          </Button>
          <Button
            variant="plain"
            type="button"
            aria-label="Delete quote"
            className="inline-flex size-8 items-center justify-center rounded-full border border-border bg-background text-destructive hover:bg-muted"
            onClick={onDelete}
          >
            <Icon icon={Trash} size="sm" className="text-destructive" />
          </Button>
        </div>
      </div>
    </article>
  );
}

HomeownerCrmSavedQuoteCard.displayName = "HomeownerCrmSavedQuoteCard";

export { HomeownerCrmSavedQuoteCard };
