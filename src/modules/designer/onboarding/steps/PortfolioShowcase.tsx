"use client";

import { Image as ImageIcon } from "@phosphor-icons/react";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

const showcaseItems = [
  { title: "Living Room Revamp", subtitle: "Doing in new designs" },
  { title: "Coastal Bedroom", subtitle: "Passive & open" },
  { title: "Urban Kitchen", subtitle: "Modern minimal" },
];

export function PortfolioShowcase() {
  return (
    <div className="flex flex-col gap-4">
      <Typography variant="headline4" color="default">
        Showcase Your Masterpieces
      </Typography>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {showcaseItems.map((item) => (
          <div
            key={item.title}
            className="group relative overflow-hidden rounded-xl border border-slate-200"
          >
            <div className="flex h-32 items-center justify-center bg-slate-100">
              <Icon icon={ImageIcon} size="xl" color="muted" />
            </div>
            <div className="flex flex-col gap-0.5 p-3">
              <Typography variant="bodySmallBold" color="default">
                {item.title}
              </Typography>
              <Typography variant="caption" color="muted">
                {item.subtitle}
              </Typography>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
