"use client";

import { Check, Coins, ListDashes, PencilSimple, Plus } from "@/icons/phosphor";
import Link from "next/link";

import { useHomeownerCrm } from "@/modules/homeowner/crm/HomeownerCrmProvider";
import { formatHomeownerCrmCredits } from "@/modules/homeowner/crm/lib/formatHomeownerCrm";

import { Icon } from "@/icons/Icon";
import { Button } from "@/components/ui";

interface HomeownerCrmCommandBarProps {
  title: string;
  eyebrow?: string;
  variant?: "default" | "profile" | "responses" | "saved-quotes";
  onEditProfile?: () => void;
  onNewQuote?: () => void;
  onSaveProfile?: () => void;
  onAddCredit?: () => void;
}

function HomeownerCrmCommandBar({
  title,
  eyebrow = "Homeowner Workspace",
  variant = "default",
  onEditProfile,
  onNewQuote,
  onSaveProfile,
  onAddCredit,
}: HomeownerCrmCommandBarProps) {
  const { credits, addCredit } = useHomeownerCrm();

  return (
    <header className="w-full border-b border-border bg-background">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-5 sm:px-6 md:flex-row md:items-center md:justify-between md:px-8 lg:px-10">
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] text-muted-foreground uppercase">
            {eyebrow}
          </span>
          <h1 className="font-display text-[28px] leading-[34px] tracking-[-0.012em] text-foreground md:text-4xl md:leading-[42px]">
            {title}
          </h1>
        </div>

        <div className="flex min-w-0 flex-wrap items-center gap-2 sm:gap-3">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card py-1 pr-1.5 pl-3.5">
            <Icon icon={Coins} size="sm" className="text-warning" />
            <span className="font-sans text-xs leading-4 font-semibold tracking-[0.05em] text-foreground tabular-nums">
              {formatHomeownerCrmCredits(credits)}
            </span>
            <Button
              variant="plain"
              type="button"
              onClick={onAddCredit ?? addCredit}
              className="rounded-full bg-amber-50 px-2.5 py-1 font-sans text-[11px] leading-[14px] font-semibold tracking-[0.06em] text-amber-800 uppercase hover:opacity-90"
            >
              + Add
            </Button>
          </div>

          {variant === "profile" ? (
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={onSaveProfile}
              leftIcon={
                <Icon
                  icon={Check}
                  size="sm"
                  className="text-primary-foreground"
                />
              }
              className="h-10 px-4 text-[11px] tracking-[0.05em]"
            >
              Save Changes
            </Button>
          ) : variant === "saved-quotes" ? (
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={onNewQuote}
              leftIcon={
                <Icon
                  icon={Plus}
                  size="sm"
                  className="text-primary-foreground"
                />
              }
              className="h-10 px-4 text-[11px] tracking-[0.05em]"
            >
              New Quote
            </Button>
          ) : variant === "responses" ? (
            <Button
              asChild
              variant="outline"
              size="sm"
              className="h-10 border-border bg-card px-4 text-[11px] tracking-[0.05em]"
            >
              <Link href="/homeowner">
                <Icon icon={ListDashes} size="sm" />
                Back to Pipeline
              </Link>
            </Button>
          ) : (
            <>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={onEditProfile}
                leftIcon={<Icon icon={PencilSimple} size="sm" />}
                className="h-10 border-border bg-card px-4 text-[11px] tracking-[0.05em]"
              >
                Edit Profile
              </Button>

              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={onNewQuote}
                leftIcon={
                  <Icon
                    icon={Plus}
                    size="sm"
                    className="text-primary-foreground"
                  />
                }
                className="h-10 px-4 text-[11px] tracking-[0.05em]"
              >
                New Quote
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

HomeownerCrmCommandBar.displayName = "HomeownerCrmCommandBar";

export { HomeownerCrmCommandBar };
