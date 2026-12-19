import Image from "next/image";
import Link from "next/link";

import type { ProfessionalLead } from "@/mocks/professional";
import { StudioCard } from "@/modules/professional/components/StudioCard";
import { StudioStatusBadge } from "@/modules/professional/components/StudioStatusBadge";
import { PROFESSIONAL_BRIEF_CARD_COPY } from "@/modules/professional/constants";
import { Button } from "@/components/ui";

interface StudioBriefCardProps {
  lead: ProfessionalLead;
  onSubmitProposal: (lead: ProfessionalLead) => void;
  onEditQuote: (lead: ProfessionalLead) => void;
}

function StudioBriefCard({
  lead,
  onSubmitProposal,
  onEditQuote,
}: StudioBriefCardProps) {
  return (
    <StudioCard className="flex flex-col justify-between gap-5 p-5 md:p-6 lg:flex-row lg:items-center">
      <div className="flex min-w-0 items-start gap-4">
        <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl">
          <Image
            src={lead.imageSrc}
            alt={lead.title}
            fill
            className="object-cover"
            sizes="64px"
          />
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-sans text-[17px] leading-[22px] font-semibold tracking-[-0.1px] text-foreground">
              {lead.title}
            </span>
            <StudioStatusBadge
              label={lead.badgeLabel}
              className={lead.badgeClass}
            />
          </div>
          <p className="font-sans text-sm leading-5 text-pretty text-muted-foreground">
            {lead.client} · {lead.areaLabel} · {lead.scopeLine}
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-1 font-sans text-xs leading-4 text-muted-foreground tabular-nums">
            <span>Brief ID: {lead.briefCode}</span>
            <span>Client Budget: {lead.budgetLabel}</span>
            <span>{lead.quoteMeta}</span>
          </div>
        </div>
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-2.5">
        {lead.pipeline === "unlocked" &&
        lead.badgeLabel.includes("1 Credit") ? (
          <>
            <Link
              href="/professional/projects"
              className="rounded-full bg-sage-tint px-4 py-2 font-sans text-xs leading-4 font-medium tracking-[0.2px] text-on-sage-tint hover:opacity-90"
            >
              {PROFESSIONAL_BRIEF_CARD_COPY.confirmSiteVisit}
            </Link>
            <Link
              href="/professional/projects"
              className="rounded-full border border-outline-variant px-4 py-2 font-sans text-xs leading-4 font-medium tracking-[0.2px] text-foreground hover:bg-surface-container-low"
            >
              {PROFESSIONAL_BRIEF_CARD_COPY.viewClient}
            </Link>
          </>
        ) : null}
        {lead.pipeline === "awaiting-unlock" ? (
          <Button
            variant="plain"
            type="button"
            onClick={() => onEditQuote(lead)}
            className="rounded-full border border-outline-variant px-4 py-2 font-sans text-xs leading-4 font-medium tracking-[0.2px] text-foreground hover:bg-surface-container-low"
          >
            {PROFESSIONAL_BRIEF_CARD_COPY.editFeeQuote}
          </Button>
        ) : null}
        {lead.pipeline === "needs-quote" ? (
          <Button
            variant="plain"
            type="button"
            onClick={() => onSubmitProposal(lead)}
            className="rounded-full bg-primary px-5 py-2 font-sans text-xs leading-4 font-medium tracking-[0.2px] text-primary-foreground hover:bg-primary-hover"
          >
            {PROFESSIONAL_BRIEF_CARD_COPY.submitProposal}
          </Button>
        ) : null}
        {lead.pipeline === "unlocked" &&
        lead.badgeLabel.includes("Contracted") ? (
          <Link
            href="/professional/projects"
            className="rounded-full border border-outline-variant px-4 py-2 font-sans text-xs leading-4 font-medium tracking-[0.2px] text-foreground hover:bg-surface-container-low"
          >
            {PROFESSIONAL_BRIEF_CARD_COPY.openMilestones}
          </Link>
        ) : null}
      </div>
    </StudioCard>
  );
}

StudioBriefCard.displayName = "StudioBriefCard";

export { StudioBriefCard };
