"use client";

import * as React from "react";

import { Tabs as RadixTabs } from "radix-ui";

import { DesignerPortfolioFeaturedGrid } from "@/modules/designer/designerProfile/components/designer-portfolio-featured-grid/DesignerPortfolioFeaturedGrid";
import { DesignerReviewCard } from "@/modules/designer/designerProfile/components/designer-review-card/DesignerReviewCard";
import { DesignerProfileReviewsTabPanel } from "@/modules/designer/designerProfile/components/designer-reviews-tab/DesignerProfileReviewsTabPanel";
import type { DesignerProfileViewModel } from "@/modules/designer/designerProfile/types";

import { Typography } from "@/components/ui";

interface DesignProfileTabPanelsProps {
  view: DesignerProfileViewModel;
  portfolioLinkHref: string;
}

function AboutTabIntro({ view }: { view: DesignerProfileViewModel }) {
  return (
    <section className="flex flex-col gap-4">
      <Typography
        variant="headline2"
        color="default"
        className="text-2xl font-bold leading-8 text-slate-900"
        as="h2"
      >
        About the Designer
      </Typography>
      <div className="flex flex-col gap-4">
        {view.aboutParagraphs.map((para, i) => (
          <Typography
            key={i}
            variant="body"
            color="muted"
            className="text-base leading-relaxed text-slate-600"
            as="p"
          >
            {para}
          </Typography>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 pt-2">
        {view.skillTags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold leading-4 text-primary"
          >
            {tag}
          </span>
        ))}
      </div>
    </section>
  );
}

function DesignProfileTabPanels({
  view,
  portfolioLinkHref,
}: DesignProfileTabPanelsProps) {
  const firstReview = view.reviews[0];

  return (
    <>
      <RadixTabs.Content value="about" className="outline-none">
        <div className="flex flex-col gap-12">
          <AboutTabIntro view={view} />
          <DesignerPortfolioFeaturedGrid
            items={view.portfolioItems}
            viewAllHref={portfolioLinkHref}
          />
          {firstReview ? (
            <section className="flex flex-col gap-6">
              <Typography
                variant="headline2"
                color="default"
                className="text-2xl font-bold leading-8 text-slate-900"
                as="h2"
              >
                Client Reviews
              </Typography>
              <DesignerReviewCard
                variant="about"
                reviewerName={firstReview.reviewerName}
                reviewerInitials={firstReview.reviewerInitials}
                rating={firstReview.rating}
                dateLabel={firstReview.dateLabel}
                comment={firstReview.comment}
              />
            </section>
          ) : null}
        </div>
      </RadixTabs.Content>

      <RadixTabs.Content value="portfolio" className="mt-0 outline-none">
        <DesignerPortfolioFeaturedGrid
          items={view.portfolioItems}
          viewAllHref={portfolioLinkHref}
        />
      </RadixTabs.Content>

      <RadixTabs.Content value="reviews" className="outline-none">
        <DesignerProfileReviewsTabPanel view={view} />
      </RadixTabs.Content>

      {/* <RadixTabs.Content value="pricing" className="outline-none">
        <DesignerServicePackagesPanel
          packages={view.packages}
          serviceAreaLines={view.serviceAreaCaptionLines}
          className="border-0 p-0 shadow-none"
        />
      </RadixTabs.Content> */}
    </>
  );
}

DesignProfileTabPanels.displayName = "DesignProfileTabPanels";

export { DesignProfileTabPanels, AboutTabIntro };
