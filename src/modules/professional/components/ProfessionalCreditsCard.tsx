"use client";

import * as React from "react";

import { toast } from "sonner";

import { cn } from "@/lib/utils";
import { ProfessionalModal } from "@/modules/professional/components/ProfessionalModal";
import { StudioCard } from "@/modules/professional/components/StudioCard";
import { StudioMaterialIcon } from "@/icons/StudioMaterialIcon";
import {
  formatProfessionalCredits,
  formatProfessionalCreditsExpiry,
} from "@/modules/professional/lib/formatProfessional";
import { useProfessional } from "@/modules/professional/ProfessionalProvider";
import {
  PROFESSIONAL_CREDIT_PACKS,
  PROFESSIONAL_CREDITS_COPY,
  PROFESSIONAL_MODAL_COPY,
} from "@/modules/professional/constants";
import { Button } from "@/components/ui";

function ProfessionalCreditsCard() {
  const { credits, creditsExpireAt, addCredits } = useProfessional();
  const [buyOpen, setBuyOpen] = React.useState(false);
  const [selectedPack, setSelectedPack] = React.useState<number>(
    PROFESSIONAL_CREDIT_PACKS[1].amount,
  );

  return (
    <>
      <StudioCard
        as="section"
        aria-label={PROFESSIONAL_CREDITS_COPY.ariaLabel}
        className="flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between"
      >
        <div className="flex items-start gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
            <StudioMaterialIcon name="toll" className="text-[22px]" />
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <span className="font-sans text-xs leading-4 font-medium tracking-[0.2px] text-muted-foreground uppercase">
              {PROFESSIONAL_CREDITS_COPY.label}
            </span>
            <p className="font-sans text-[28px] leading-[34px] font-semibold tracking-[-0.4px] text-foreground tabular-nums">
              {formatProfessionalCredits(credits)} left
            </p>
            <p className="font-sans text-sm leading-5 text-muted-foreground">
              Expire on {formatProfessionalCreditsExpiry(creditsExpireAt)}
            </p>
          </div>
        </div>

        <Button
          variant="plain"
          type="button"
          onClick={() => setBuyOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 font-sans text-xs leading-4 font-medium tracking-[0.2px] text-primary-foreground hover:bg-primary-hover"
        >
          <StudioMaterialIcon name="add" className="text-[18px]" />
          {PROFESSIONAL_CREDITS_COPY.buy}
        </Button>
      </StudioCard>

      <ProfessionalModal
        open={buyOpen}
        title={PROFESSIONAL_MODAL_COPY.buyCreditsTitle}
        titleId="buy-credits-title"
        eyebrow={PROFESSIONAL_MODAL_COPY.buyCreditsEyebrow}
        onClose={() => setBuyOpen(false)}
        className="max-w-md"
      >
        <p className="font-sans text-sm leading-5 text-muted-foreground">
          {PROFESSIONAL_MODAL_COPY.buyCreditsBody}
        </p>
        <div className="grid grid-cols-3 gap-3 tabular-nums">
          {PROFESSIONAL_CREDIT_PACKS.map((pack) => {
            const selected = selectedPack === pack.amount;
            return (
              <Button
                variant="plain"
                key={pack.amount}
                type="button"
                onClick={() => setSelectedPack(pack.amount)}
                className={cn(
                  "rounded-2xl border p-3 text-center",
                  selected
                    ? "border-primary bg-muted"
                    : "border-outline-variant/60 bg-surface-container-low hover:border-primary",
                )}
              >
                <span className="block font-sans text-[15px] leading-5 font-semibold text-foreground">
                  {pack.label}
                </span>
                <span className="mt-1 block font-sans text-[13px] leading-[18px] text-muted-foreground">
                  {pack.price}
                </span>
              </Button>
            );
          })}
        </div>
        <Button
          variant="plain"
          type="button"
          onClick={() => {
            addCredits(selectedPack);
            setBuyOpen(false);
            toast.success(
              selectedPack === 1
                ? "1 credit added to your studio balance."
                : `${selectedPack} credits added to your studio balance.`,
            );
          }}
          className="inline-flex w-full items-center justify-center rounded-full bg-primary px-5 py-2.5 font-sans text-xs leading-4 font-medium tracking-[0.2px] text-primary-foreground hover:bg-primary-hover"
        >
          {PROFESSIONAL_MODAL_COPY.confirmPurchase}
        </Button>
      </ProfessionalModal>
    </>
  );
}

ProfessionalCreditsCard.displayName = "ProfessionalCreditsCard";

export { ProfessionalCreditsCard };
