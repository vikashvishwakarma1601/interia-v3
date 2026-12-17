"use client";

import * as React from "react";

import { ChartBar, MapPin, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { HOMEOWNER_HUB_HEADER } from "@/mocks/homeowner-hub-headings";
import {
  HOMEOWNER_REQUIREMENT_PROJECTS,
  type HomeownerRequirementProject,
  type RequirementTab,
} from "@/mocks/homeowner-requirements";
import { HomeownerPageHeader } from "@/modules/homeowner/components/homeowner-hub/HomeownerPageHeader";
import { RequirementsProcessSection } from "@/modules/homeowner/requirements/RequirementsProcessSection";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

const TABS: { id: RequirementTab; label: string }[] = [
  { id: "active", label: "Active Projects" },
  { id: "archived", label: "Old Projects" },
];

function RequirementProjectCard({
  project,
}: {
  project: HomeownerRequirementProject;
}) {
  const badgeDark = project.statusBadge === "receiving-bids-dark";

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-border/80 bg-card shadow-sm">
      <div className="relative h-64 w-full overflow-hidden bg-muted">
        <Image
          src={project.imageUrl}
          alt=""
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 33vw, 100vw"
        />
        <div className="absolute right-3 top-3">
          <span
            className={cn(
              "inline-flex rounded-full px-3 py-1 text-[10px] font-normal uppercase tracking-widest text-white shadow-md backdrop-blur-sm",
              badgeDark ? "bg-primary/90" : "bg-primary/90",
            )}
          >
            {project.statusLabel}
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-2 p-8">
        <Typography
          variant="overline"
          color="primary"
          className="text-[10px] font-bold uppercase tracking-widest text-primary"
          as="p"
        >
          {project.category}
        </Typography>
        <div>
          <Typography variant="body" className="font-bold ">
            {project.titleLines[0]}
          </Typography>
          <Typography variant="bodySmall">{project.titleLines[1]}</Typography>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Icon
            icon={project.meta.kind === "map" ? MapPin : ChartBar}
            iconVariant="lucide"
            size="sm"
            color="inherit"
            className="shrink-0"
          />
          <Typography variant="bodySmallMedium" color="muted" as="span">
            {project.meta.text}
          </Typography>
        </div>
      </div>
    </article>
  );
}

function SubmitRequirementPlaceholder() {
  return (
    <div
      id="submit-requirement"
      className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-primary/20 bg-transparent px-8 py-14 text-center"
    >
      <div className="mb-6 flex size-16 items-center justify-center rounded-full bg-primary/5">
        <Icon
          icon={Plus}
          iconVariant="lucide"
          size="lg"
          className="text-primary"
        />
      </div>
      <Typography
        variant="headline4"
        color="default"
        className="text-balance text-foreground"
        as="h3"
      >
        Submit New
        <br />
        Requirement
      </Typography>
      <Typography
        variant="bodySmall"
        color="muted"
        className="mt-3 max-w-xs text-pretty"
        as="p"
      >
        Define your vision and start your architectural journey today.
      </Typography>
      <Link
        href="/homeowner/requirements/post"
        className="mt-8 text-sm font-bold text-primary underline-offset-4 hover:underline"
      >
        Get started
      </Link>
    </div>
  );
}

function Requirements() {
  const [tab, setTab] = React.useState<RequirementTab>("active");

  const row1 = HOMEOWNER_REQUIREMENT_PROJECTS.slice(0, 3);
  const row2First = HOMEOWNER_REQUIREMENT_PROJECTS[3];

  const h = HOMEOWNER_HUB_HEADER.requirements;
  return (
    <div className="flex min-h-0 flex-1 flex-col bg-background">
      <div className="flex-1 overflow-y-auto px-6 pb-14 pt-4 lg:px-10">
        <div className="mx-auto max-w-6xl space-y-6">
          <HomeownerPageHeader eyebrow={h.eyebrow} title={h.title} />

          <nav
            className="mt-4 flex gap-10 border-b border-border/80"
            aria-label="Requirement projects"
          >
            {TABS.map((t) => {
              const active = t.id === tab;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={cn(
                    "-mb-px border-b-4 pb-4 text-sm font-bold uppercase tracking-wide transition-colors",
                    active
                      ? "border-primary text-foreground"
                      : "border-transparent text-muted-foreground hover:text-muted-foreground",
                  )}
                >
                  {t.label}
                </button>
              );
            })}
          </nav>

          {tab === "archived" ? (
            <Typography
              variant="bodySmall"
              color="muted"
              className="mt-12 text-center"
              as="p"
            >
              No old projects yet.
            </Typography>
          ) : (
            <>
              <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {row1.map((p) => (
                  <RequirementProjectCard key={p.id} project={p} />
                ))}
              </div>

              <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {row2First ? (
                  <RequirementProjectCard project={row2First} />
                ) : null}
                <SubmitRequirementPlaceholder />
              </div>
            </>
          )}

          <RequirementsProcessSection />
        </div>
      </div>
    </div>
  );
}

Requirements.displayName = "Requirements";

export default Requirements;
