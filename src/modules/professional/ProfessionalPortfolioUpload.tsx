"use client";

import * as React from "react";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import type { ProfessionalCaseStudyPhoto } from "@/mocks/professional";
import { StudioMaterialIcon } from "@/icons/StudioMaterialIcon";
import { StudioPortfolioDiscoveryPanel } from "@/modules/professional/components/StudioPortfolioDiscoveryPanel";
import { StudioPortfolioPhotoUploader } from "@/modules/professional/components/StudioPortfolioPhotoUploader";
import { StudioPortfolioSpecsForm } from "@/modules/professional/components/StudioPortfolioSpecsForm";
import { useProfessional } from "@/modules/professional/ProfessionalProvider";
import {
  PROFESSIONAL_DEFAULT_PORTFOLIO_SCOPE,
  PROFESSIONAL_PAGE_COPY,
  PROFESSIONAL_TOAST_COPY,
} from "@/modules/professional/constants";
import { Button } from "@/components/ui";

interface ProfessionalPortfolioUploadProps {
  caseStudyId?: string;
}

function ProfessionalPortfolioUpload({
  caseStudyId,
}: ProfessionalPortfolioUploadProps) {
  const router = useRouter();
  const { caseStudies, saveCaseStudy } = useProfessional();
  const existing = caseStudyId
    ? caseStudies.find((item) => item.id === caseStudyId)
    : undefined;

  const [title, setTitle] = React.useState(existing?.title ?? "");
  const [scopeLabel, setScopeLabel] = React.useState(
    existing?.scopeLabel ?? PROFESSIONAL_DEFAULT_PORTFOLIO_SCOPE,
  );
  const [location, setLocation] = React.useState(existing?.location ?? "");
  const [areaSqFt, setAreaSqFt] = React.useState(existing?.areaSqFt ?? "");
  const [budgetLabel, setBudgetLabel] = React.useState(
    existing?.budgetLabel ?? "",
  );
  const [story, setStory] = React.useState(existing?.story ?? "");
  const [tags, setTags] = React.useState<string[]>(existing?.tags ?? []);
  const [featured, setFeatured] = React.useState(existing?.featured ?? false);
  const [photos, setPhotos] = React.useState<ProfessionalCaseStudyPhoto[]>(
    existing?.photos ?? [],
  );

  if (caseStudyId && !existing) {
    return (
      <main className="flex flex-1 flex-col gap-4">
        <Link
          href="/professional/profile"
          className="inline-flex w-fit items-center gap-1.5 font-sans text-xs leading-4 font-medium tracking-[0.2px] text-muted-foreground hover:text-foreground"
        >
          <StudioMaterialIcon name="arrow_back" className="text-[18px]" />
          <span>{PROFESSIONAL_PAGE_COPY.portfolioUpload.backLabel}</span>
        </Link>
        <p className="rounded-2xl border border-outline-variant/60 bg-card px-5 py-8 text-center font-sans text-sm leading-5 text-muted-foreground">
          {PROFESSIONAL_PAGE_COPY.portfolioUpload.notFound}
        </p>
      </main>
    );
  }

  function persist(status: "published" | "draft") {
    if (!title.trim()) {
      toast.error(PROFESSIONAL_TOAST_COPY.portfolioTitleRequired);
      return;
    }
    if (status === "published" && (!scopeLabel.trim() || !budgetLabel.trim())) {
      toast.error(PROFESSIONAL_TOAST_COPY.portfolioPublishRequired);
      return;
    }

    const savedId = saveCaseStudy(
      {
        title,
        scopeLabel,
        location,
        budgetLabel,
        areaSqFt,
        story,
        tags,
        photos,
        featured,
        status,
      },
      existing?.id,
    );

    if (!savedId) {
      toast.error(PROFESSIONAL_TOAST_COPY.portfolioSaveFailed);
      return;
    }

    toast.success(
      status === "published"
        ? PROFESSIONAL_TOAST_COPY.portfolioPublished
        : PROFESSIONAL_TOAST_COPY.portfolioDraftSaved,
    );
    router.push("/professional/profile");
  }

  return (
    <>
      <header className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div className="flex flex-col gap-1">
          <Link
            href="/professional/profile"
            className="inline-flex w-fit items-center gap-1.5 font-sans text-xs leading-4 font-medium tracking-[0.2px] text-muted-foreground hover:text-foreground"
          >
            <StudioMaterialIcon name="arrow_back" className="text-[18px]" />
            <span>{PROFESSIONAL_PAGE_COPY.portfolioUpload.backLabel}</span>
          </Link>
          <h1 className="font-sans text-[24px] leading-[30px] font-semibold tracking-[-0.3px] text-foreground md:text-[28px] md:leading-[34px] md:tracking-[-0.4px]">
            {existing
              ? PROFESSIONAL_PAGE_COPY.portfolioUpload.editTitle
              : PROFESSIONAL_PAGE_COPY.portfolioUpload.createTitle}
          </h1>
          <p className="font-sans text-sm leading-5 text-pretty text-muted-foreground">
            {PROFESSIONAL_PAGE_COPY.portfolioUpload.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            variant="plain"
            type="button"
            onClick={() => persist("draft")}
            className="rounded-full border border-outline-variant bg-card px-5 py-2.5 font-sans text-xs leading-4 font-medium tracking-[0.2px] text-foreground hover:bg-surface-container-low"
          >
            {PROFESSIONAL_PAGE_COPY.portfolioUpload.saveDraft}
          </Button>
          <Button
            variant="plain"
            id="publish-portfolio-btn"
            type="button"
            onClick={() => persist("published")}
            className="rounded-full bg-primary px-6 py-2.5 font-sans text-xs leading-4 font-medium tracking-[0.2px] text-primary-foreground hover:bg-primary-hover"
          >
            {PROFESSIONAL_PAGE_COPY.portfolioUpload.publish}
          </Button>
        </div>
      </header>

      <form
        id="upload-portfolio-form"
        className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12"
        onSubmit={(event) => {
          event.preventDefault();
          persist("published");
        }}
      >
        <div className="flex flex-col gap-5 lg:col-span-8">
          <StudioPortfolioPhotoUploader
            photos={photos}
            onChange={setPhotos}
            onError={(message) => toast.error(message)}
          />
          <StudioPortfolioSpecsForm
            title={title}
            scopeLabel={scopeLabel}
            location={location}
            areaSqFt={areaSqFt}
            budgetLabel={budgetLabel}
            story={story}
            onTitleChange={setTitle}
            onScopeChange={setScopeLabel}
            onLocationChange={setLocation}
            onAreaChange={setAreaSqFt}
            onBudgetChange={setBudgetLabel}
            onStoryChange={setStory}
          />
        </div>

        <div className="flex flex-col gap-5 lg:col-span-4">
          <StudioPortfolioDiscoveryPanel
            title={title}
            scopeLabel={scopeLabel}
            budgetLabel={budgetLabel}
            areaSqFt={areaSqFt}
            coverSrc={photos[0]?.src ?? null}
            tags={tags}
            featured={featured}
            onToggleTag={(tag) =>
              setTags((current) =>
                current.includes(tag)
                  ? current.filter((item) => item !== tag)
                  : [...current, tag],
              )
            }
            onFeaturedChange={setFeatured}
          />
        </div>
      </form>
    </>
  );
}

ProfessionalPortfolioUpload.displayName = "ProfessionalPortfolioUpload";

export default ProfessionalPortfolioUpload;
