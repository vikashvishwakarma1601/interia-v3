"use client";

import * as React from "react";

import {
  INSPIRATION_FEED_ITEMS,
  matchesInspirationFilter,
} from "@/mocks/inspiration-feed";
import {
  FEATURED_EDITORIAL,
  FOLLOW_CTA_AVATARS,
  INSPIRATION_FILTER_PILLS,
  WORK_WITH_BEST_AVATARS,
} from "@/modules/inspirationFeed/constants";
import { FeaturedEditorialCard } from "@/modules/inspirationFeed/components/featured-editorial-card/FeaturedEditorialCard";
import { FollowDesignersCta } from "@/modules/inspirationFeed/components/follow-designers-cta/FollowDesignersCta";
import {
  InspirationFilterPills,
  type InspirationFilterId,
} from "@/modules/inspirationFeed/components/inspiration-filter-pills/InspirationFilterPills";
import { InspirationLoadMore } from "@/modules/inspirationFeed/components/inspiration-load-more/InspirationLoadMore";
import { WorkWithBestBanner } from "@/modules/inspirationFeed/components/work-with-best-banner/WorkWithBestBanner";
import { InspirationFeedGrid } from "@/modules/inspirationFeed/sections/InspirationFeedGrid";

import { Navbar } from "@/components/shared";

export default function InspirationFeed() {
  const [filter, setFilter] = React.useState<InspirationFilterId>("all");

  const filtered = React.useMemo(
    () =>
      INSPIRATION_FEED_ITEMS.filter((item) =>
        matchesInspirationFilter(item, filter),
      ),
    [filter],
  );

  const viewing = filtered.length;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar activeLink="/inspiration" />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 px-6 py-8 sm:px-10 lg:px-20">
        <InspirationFilterPills
          pills={INSPIRATION_FILTER_PILLS}
          activeId={filter}
          onChange={setFilter}
        />

        <FeaturedEditorialCard
          badge={FEATURED_EDITORIAL.badge}
          title={FEATURED_EDITORIAL.title}
          description={FEATURED_EDITORIAL.description}
          imageUrl={FEATURED_EDITORIAL.imageUrl}
          href={FEATURED_EDITORIAL.href}
        />

        <FollowDesignersCta
          title="Never miss an update"
          description="Follow 200+ top designers and get notified of new projects"
          avatarUrls={FOLLOW_CTA_AVATARS}
          actionLabel="Follow All Top Designers"
        />

        <section aria-labelledby="inspiration-grid-heading">
          <h2 id="inspiration-grid-heading" className="sr-only">
            Inspiration projects
          </h2>
          <InspirationFeedGrid items={filtered} />
        </section>

        <InspirationLoadMore
          label="Load More Inspiration"
          summary={`Viewing ${viewing} of 1,240 projects`}
        />

        <WorkWithBestBanner
          title="Work with the best"
          description="Our marketplace features over 5,000 certified interior designers ready to bring your vision to life."
          actionHref="/designer"
          actionLabel="Find Your Designer"
          designerAvatarUrls={WORK_WITH_BEST_AVATARS}
          overflowLabel="+5k"
        />
      </main>
    </div>
  );
}

InspirationFeed.displayName = "InspirationFeed";
