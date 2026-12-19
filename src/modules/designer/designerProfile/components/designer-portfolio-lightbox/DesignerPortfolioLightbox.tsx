"use client";

import * as React from "react";

import { X } from "@/icons/phosphor";
import Image from "next/image";
import { Dialog as RadixDialog } from "radix-ui";

import type { DesignerProfilePortfolioItem } from "@/modules/designer/designerProfile/types";

import { Icon } from "@/icons/Icon";
import { Button } from "@/components/ui/button/button";
import { Typography } from "@/components/ui/typography/typography";

interface DesignerPortfolioLightboxProps {
  project: DesignerProfilePortfolioItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function DesignerPortfolioLightbox({
  project,
  open,
  onOpenChange,
}: DesignerPortfolioLightboxProps) {
  const images = project?.galleryUrls?.length
    ? project.galleryUrls
    : project?.imageUrl
      ? [project.imageUrl]
      : [];
  const [activeIndex, setActiveIndex] = React.useState(0);

  React.useEffect(() => {
    if (!open) return;
    setActiveIndex(0);
  }, [open, project?.id]);

  const activeImage = images[activeIndex] ?? images[0];
  const thumbnails = images
    .map((src, index) => ({ src, index }))
    .filter((image) => image.index !== activeIndex)
    .slice(0, 4);

  return (
    <RadixDialog.Root open={open} onOpenChange={onOpenChange}>
      <RadixDialog.Portal>
        <RadixDialog.Overlay className="fixed inset-0 z-[80] bg-foreground/40" />
        <RadixDialog.Content className="fixed top-1/2 left-1/2 z-[80] w-[min(100%-2rem,60rem)] -translate-x-1/2 -translate-y-1/2 rounded-card bg-card p-4 shadow-lift outline-none sm:p-5">
          <RadixDialog.Title asChild>
            <Typography as="h2" variant="headline4" className="sr-only">
              {project?.title ?? "Project gallery"}
            </Typography>
          </RadixDialog.Title>
          <RadixDialog.Description asChild>
            <Typography as="p" variant="bodySmall" className="sr-only">
              {project
                ? `Photos from ${project.title}. Choose a thumbnail to view it larger.`
                : "Project photos"}
            </Typography>
          </RadixDialog.Description>

          {project && activeImage ? (
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-muted sm:min-h-[320px] sm:flex-1">
                <Image
                  src={activeImage}
                  alt={project.imageAlt ?? project.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 720px"
                  priority
                />
              </div>

              <div className="flex shrink-0 items-start gap-3 sm:w-[248px]">
                {thumbnails.length > 0 ? (
                  <div className="grid flex-1 grid-cols-4 gap-3 sm:grid-cols-2">
                    {thumbnails.map((thumbnail) => (
                      <Button
                        variant="plain"
                        key={`${thumbnail.src}-${thumbnail.index}`}
                        type="button"
                        onClick={() => setActiveIndex(thumbnail.index)}
                        className="relative aspect-[4/3] overflow-hidden rounded-lg bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                        aria-label={`Show photo ${thumbnail.index + 1} of ${project.title}`}
                      >
                        <Image
                          src={thumbnail.src}
                          alt=""
                          fill
                          className="object-cover"
                          sizes="120px"
                        />
                      </Button>
                    ))}
                  </div>
                ) : (
                  <div className="flex-1" />
                )}
                <RadixDialog.Close asChild>
                  <Button
                    type="button"
                    variant="secondary"
                    size="icon-sm"
                    aria-label="Close project gallery"
                  >
                    <Icon icon={X} size="sm" color="inherit" />
                  </Button>
                </RadixDialog.Close>
              </div>
            </div>
          ) : null}
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  );
}

DesignerPortfolioLightbox.displayName = "DesignerPortfolioLightbox";

export { DesignerPortfolioLightbox };
