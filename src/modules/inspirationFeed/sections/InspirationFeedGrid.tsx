"use client";

import type { InspirationFeedItem } from "@/mocks/inspiration-feed";
import { InspirationFeedCard } from "@/modules/inspirationFeed/components/inspiration-feed-card/InspirationFeedCard";

interface InspirationFeedGridProps {
  items: InspirationFeedItem[];
}

function InspirationFeedGrid({ items }: InspirationFeedGridProps) {
  if (items.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-border bg-card/80 py-16 text-center text-sm text-muted-foreground">
        No projects match this filter yet. Try another category.
      </p>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <li key={item.id}>
          <InspirationFeedCard
            id={item.id}
            title={item.title}
            imageUrl={item.imageUrl}
            roomLabel={item.roomLabel}
            designerName={item.designerName}
            designerAvatarUrl={item.designerAvatarUrl}
            href={item.href}
          />
        </li>
      ))}
    </ul>
  );
}

InspirationFeedGrid.displayName = "InspirationFeedGrid";

export { InspirationFeedGrid };
