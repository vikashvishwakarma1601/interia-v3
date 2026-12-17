"use client";

import * as React from "react";

import { ArrowLeft, CheckCircle } from "@phosphor-icons/react";
import Link from "next/link";

import { DesignerEnquiryDialog } from "@/modules/designer/designerProfile/components/designer-enquiry-dialog/DesignerEnquiryDialog";
import { DesignerPortfolioFeaturedGrid } from "@/modules/designer/designerProfile/components/designer-portfolio-featured-grid/DesignerPortfolioFeaturedGrid";
import { DesignerProfileHero } from "@/modules/designer/designerProfile/components/designer-profile-hero/DesignerProfileHero";
import { DesignerReviewCard } from "@/modules/designer/designerProfile/components/designer-review-card/DesignerReviewCard";
import { getDesignerProfileView } from "@/modules/designer/designerProfile/GetProfileView";

import { Icon } from "@/components/shared/icon/icon";
import { Navbar } from "@/components/shared/navbar/navbar";
import { Button } from "@/components/ui/button/button";
import { Card, CardContent } from "@/components/ui/card";
import { Typography } from "@/components/ui/typography/typography";

interface DesignerProfilePageProps {
  designerId: string;
}

function DesignerProfilePage({ designerId }: DesignerProfilePageProps) {
  const view = getDesignerProfileView(designerId);
  const [isSaved, setIsSaved] = React.useState(false);
  const [enquiryOpen, setEnquiryOpen] = React.useState(false);

  if (!view) {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <Navbar activeLink="/designer" className="border-b border-border" />
        <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 py-16 md:px-8">
          <Typography variant="headline2" as="h1">
            Designer not found
          </Typography>
        </main>
      </div>
    );
  }

  const featuredProjects = view.portfolioItems.slice(0, 3);
  const featuredReviews = view.reviews.slice(0, 2);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar activeLink="/designer" className="border-b border-border" />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-12 px-4 py-8 md:px-8 md:py-12">
        <Button
          variant="ghost"
          size="sm"
          asChild
          className="w-fit px-2 text-muted-foreground uppercase"
        >
          <Link href="/designer">
            <Icon icon={ArrowLeft} size="sm" color="inherit" />
            Back to Designers
          </Link>
        </Button>

        <DesignerProfileHero
          studioName={view.studioName}
          tagline={view.taglineLines.join(" ")}
          isVerified={view.isVerified}
          locationLabel={view.locationLabel}
          styleTags={view.skillTags}
          stats={view.stats}
          heroImageUrl={view.heroImageUrl}
          heroImageAlt={view.heroImageAlt}
          isSaved={isSaved}
          onToggleSave={() => setIsSaved((saved) => !saved)}
          onEnquire={() => setEnquiryOpen(true)}
        />

        <DesignerPortfolioFeaturedGrid
          items={featuredProjects}
          description={view.portfolioDescription}
          countLabel={`${featuredProjects.length} Featured Projects`}
        />

        <section
          aria-label="Services and client reviews"
          className="grid grid-cols-1 gap-8 border-t border-border pt-4 lg:grid-cols-12"
        >
          <Card className="gap-5 lg:col-span-5">
            <CardContent className="flex flex-col gap-5">
              <Typography as="h2" variant="headline3">
                Scope & Services
              </Typography>
              <ul className="flex flex-col gap-3.5">
                {view.services.map((service) => (
                  <li key={service} className="flex items-start gap-3">
                    <Icon
                      icon={CheckCircle}
                      size="sm"
                      weight="fill"
                      color="primary"
                      className="mt-0.5 shrink-0"
                    />
                    <Typography as="span" variant="bodySmall">
                      {service}
                    </Typography>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="gap-5 lg:col-span-7">
            <CardContent className="flex flex-col gap-5">
              <div className="flex items-center justify-between gap-4">
                <Typography as="h2" variant="headline3">
                  Client Reviews
                </Typography>
                <Typography
                  variant="label"
                  color="muted"
                  className="tabular-nums"
                >
                  {view.reviewsAverageLabel}
                </Typography>
              </div>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {featuredReviews.map((review) => (
                  <DesignerReviewCard
                    key={review.id}
                    variant="quote"
                    reviewerName={review.reviewerName}
                    reviewerInitials={review.reviewerInitials}
                    rating={review.rating}
                    dateLabel={review.dateLabel}
                    projectName={review.projectName}
                    comment={review.comment}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      <DesignerEnquiryDialog
        open={enquiryOpen}
        onOpenChange={setEnquiryOpen}
        studioName={view.studioName}
      />
    </div>
  );
}

DesignerProfilePage.displayName = "DesignerProfilePage";

export default DesignerProfilePage;
