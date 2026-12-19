"use client";

import { BookmarkSimple, Lock, LockOpen, SealCheck } from "@/icons/phosphor";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";

import type { HomeownerCrmStudioResponse } from "@/mocks/homeowner-crm";
import { formatHomeownerCrmFee } from "@/modules/homeowner/crm/lib/formatHomeownerCrm";

import { Icon } from "@/icons/Icon";
import { Button } from "@/components/ui";

interface HomeownerCrmResponseCardProps {
  response: HomeownerCrmStudioResponse;
  credits: number;
  quoteTitle?: string;
  onUnlock: () => void;
  onShortlist?: () => void;
  onContact?: () => void;
}

function HomeownerCrmResponseCard({
  response,
  credits,
  quoteTitle,
  onUnlock,
  onShortlist,
  onContact,
}: HomeownerCrmResponseCardProps) {
  const meta = quoteTitle
    ? `★ ${response.rating.toFixed(1)} · ${quoteTitle} · ${response.time}`
    : `★ ${response.rating.toFixed(1)} · ${response.time}`;

  return (
    <article className="flex flex-col justify-between gap-3 rounded-[20px] border border-border bg-card p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <Image
            src={response.imageSrc}
            alt={response.studio}
            width={40}
            height={40}
            className="size-10 shrink-0 rounded-full object-cover"
          />
          <div className="flex flex-col">
            <div className="flex flex-wrap items-center gap-1.5">
              <h3 className="font-sans text-[15px] leading-5 font-semibold tracking-[0.01em] text-foreground">
                {response.studio}
              </h3>
              <span className="inline-flex items-center gap-1 rounded-full bg-sky-50 px-2 py-0.5 font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] text-sky-800 uppercase">
                <Icon
                  icon={SealCheck}
                  size="xs"
                  weight="fill"
                  className="text-sky-800"
                />
                Verified
              </span>
            </div>
            <span className="font-sans text-[13px] leading-[18px] text-muted-foreground tabular-nums">
              {meta}
            </span>
          </div>
        </div>
        {response.unlocked ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-0.5 font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] text-foreground uppercase">
            <Icon icon={LockOpen} size="xs" className="text-foreground" />
            Unlocked
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] text-amber-800 uppercase">
            <Icon icon={Lock} size="xs" className="text-amber-800" />
            Locked
          </span>
        )}
      </div>

      {response.unlocked ? (
        <div className="flex flex-col gap-2.5 rounded-[14px] border border-border bg-background p-3.5">
          <div className="grid grid-cols-3 gap-2 border-b border-border pb-2.5 tabular-nums">
            <Metric label="Fee" value={formatHomeownerCrmFee(response.fee)} />
            <Metric label="Timeline" value={response.timeline} />
            <Metric label="Visits" value={response.visits} />
          </div>
          <p className="font-sans text-[13px] leading-[18px] text-pretty text-muted-foreground">
            “{response.note}”
          </p>
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            {onShortlist ? (
              <Button
                variant="plain"
                type="button"
                onClick={onShortlist}
                className={
                  response.shortlisted
                    ? "inline-flex items-center gap-1 rounded-full bg-sky-50 px-3 py-1 font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] text-sky-800 uppercase"
                    : "inline-flex items-center gap-1 rounded-full bg-muted px-3 py-1 font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] text-muted-foreground uppercase hover:text-foreground"
                }
              >
                <Icon
                  icon={BookmarkSimple}
                  size="xs"
                  weight={response.shortlisted ? "fill" : "regular"}
                  className="text-current"
                />
                {response.shortlisted ? "Shortlisted" : "Shortlist"}
              </Button>
            ) : (
              <span />
            )}
            <div className="flex items-center gap-3">
              <Link
                href={response.profileHref}
                className="font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] text-muted-foreground uppercase hover:text-foreground"
              >
                {onShortlist ? "Profile" : "View Profile"}
              </Link>
              <Button
                type="button"
                variant="primary"
                size="sm"
                className="h-8 px-3.5 text-[11px]"
                onClick={() => {
                  if (onContact) {
                    onContact();
                    return;
                  }
                  toast.success(`We'll connect you with ${response.studio}.`);
                }}
              >
                Contact
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col justify-between gap-3 rounded-[14px] border border-border bg-muted p-3.5 sm:flex-row sm:items-center">
          <p className="font-sans text-[13px] leading-[18px] text-pretty text-muted-foreground">
            Unlock to reveal quoted fee, timeline, and scope.
          </p>
          <Button
            type="button"
            variant="primary"
            size="sm"
            className="h-9 shrink-0 px-4 text-[11px]"
            disabled={credits <= 0 && !onShortlist}
            leftIcon={
              <Icon
                icon={LockOpen}
                size="xs"
                className="text-primary-foreground"
              />
            }
            onClick={onUnlock}
          >
            Unlock · 1 Credit
          </Button>
        </div>
      )}
    </article>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex min-w-0 flex-col">
      <span className="font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] text-muted-foreground uppercase">
        {label}
      </span>
      <span className="truncate font-sans text-[15px] leading-5 font-semibold tracking-[0.01em] text-foreground">
        {value}
      </span>
    </div>
  );
}

HomeownerCrmResponseCard.displayName = "HomeownerCrmResponseCard";

export { HomeownerCrmResponseCard };
