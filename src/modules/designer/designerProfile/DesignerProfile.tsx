"use client";

import * as React from "react";

import { CaretLeft } from "@phosphor-icons/react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Tabs as RadixTabs } from "radix-ui";

import { DesignerProfileHero } from "@/modules/designer/designerProfile/components/designer-profile-hero/DesignerProfileHero";
import { DesignerProfileQuickStats } from "@/modules/designer/designerProfile/components/designer-profile-quick-stats/DesignerProfileQuickStats";
import { DesignerProfileSlimFooter } from "@/modules/designer/designerProfile/components/designer-profile-slim-footer/DesignerProfileSlimFooter";
import { DesignerProfileTabStrip } from "@/modules/designer/designerProfile/components/designer-profile-tab-strip/DesignerProfileTabStrip";
import { DesignerServicePackagesPanel } from "@/modules/designer/designerProfile/components/designer-service-packages-panel/DesignerServicePackagesPanel";
import { DesignProfileTabPanels } from "@/modules/designer/designerProfile/DesignProfileTabPanels";
import { getDesignerProfileView } from "@/modules/designer/designerProfile/GetProfileView";
import {
  designerProfileHref,
  parseDesignerProfileTab,
  type DesignerProfileTabSlug,
} from "@/modules/designer/designerProfile/ProfileRoutes";

import { Icon } from "@/components/shared/icon/icon";
import { Navbar } from "@/components/shared/navbar/navbar";
import { Typography } from "@/components/ui";

interface DesignerProfilePageProps {
  designerId: string;
}

function DesignerProfilePage({ designerId }: DesignerProfilePageProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const view = getDesignerProfileView(designerId);

  const [tab, setTab] = React.useState<DesignerProfileTabSlug>(() =>
    parseDesignerProfileTab(searchParams),
  );

  React.useEffect(() => {
    setTab(parseDesignerProfileTab(searchParams));
  }, [searchParams]);

  const handleTabChange = React.useCallback(
    (value: string) => {
      const next = value as DesignerProfileTabSlug;
      setTab(next);
      router.replace(designerProfileHref(designerId, next), { scroll: false });
    },
    [designerId, router],
  );

  if (!view) {
    return (
      <div className="flex min-h-screen flex-col bg-canvas">
        <Navbar activeLink="/designer" />
        <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 py-16">
          <Typography variant="headline2" as="h1">
            Designer not found
          </Typography>
        </main>
      </div>
    );
  }

  const portfolioHref = designerProfileHref(designerId, "portfolio");

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <Navbar activeLink="/designer" />

      <RadixTabs.Root
        value={tab}
        onValueChange={handleTabChange}
        className="flex flex-1 flex-col"
      >
        <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 py-8 lg:px-20">
          <Link
            href="/designer"
            className="mb-6 inline-flex w-fit items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-primary"
          >
            <Icon
              icon={CaretLeft}
              size="sm"
              color="inherit"
              className="text-slate-500"
            />
            All designers
          </Link>
          <DesignerProfileHero
            studioName={view.studioName}
            taglineLines={view.taglineLines}
            avatarUrl={view.avatarUrl}
            locationLabel={view.locationLabel}
            experienceLabel={view.experienceLabel}
            focusLabel={view.focusLabel}
          />
          <DesignerProfileQuickStats stats={view.stats} />

          <DesignerProfileTabStrip className="mt-2" />

          <div className="grid gap-12 pt-8 pb-16 lg:grid-cols-3">
            <div className="min-w-0 lg:col-span-2">
              <DesignProfileTabPanels
                view={view}
                portfolioLinkHref={portfolioHref}
              />
            </div>

            <aside className="min-w-0 lg:col-span-1">
              <div className="lg:sticky lg:top-5">
                <DesignerServicePackagesPanel
                  packages={view.packages}
                  serviceAreaLines={view.serviceAreaCaptionLines}
                />
              </div>
            </aside>
          </div>
        </main>
      </RadixTabs.Root>

      <DesignerProfileSlimFooter />
    </div>
  );
}

DesignerProfilePage.displayName = "DesignerProfilePage";

export default DesignerProfilePage;
