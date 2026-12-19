"use client";

import * as React from "react";

import { Download, ListFilter, X } from "@/icons/lucide";
import Image from "next/image";

import { cn } from "@/lib/utils";
import {
  MESSAGE_SHARED_DOCUMENTS,
  MESSAGE_SHARED_IMAGES,
  type MessageFilesTab,
} from "@/mocks/homeowner-messages-files";
import { HOMEOWNER_MESSAGE_FILE_TABS } from "@/modules/homeowner/messages/constants";

import { Icon } from "@/icons/Icon";
import { Typography, Button } from "@/components/ui";

export interface MessagesFilesDrawerProps {
  open: boolean;
  onClose: () => void;
}

function MessagesFilesDrawer({ open, onClose }: MessagesFilesDrawerProps) {
  const [tab, setTab] = React.useState<MessageFilesTab>("all");

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const showImages = tab === "all" || tab === "images";
  const showDocs = tab === "all" || tab === "docs";
  const draftsOnly = tab === "drafts";

  return (
    <>
      <Button
        variant="plain"
        type="button"
        aria-hidden={!open}
        className={cn(
          "fixed inset-0 z-40 bg-foreground/40 transition-opacity duration-300 lg:bg-foreground/20",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={onClose}
        tabIndex={open ? 0 : -1}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="files-drawer-title"
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col border-l border-border bg-card shadow-2xl transition-transform duration-300 ease-out",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <Typography
            id="files-drawer-title"
            variant="bodySmallBold"
            className="text-foreground"
            as="h2"
          >
            Shared files
          </Typography>
          <Button
            variant="plain"
            type="button"
            className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted"
            onClick={onClose}
            aria-label="Close files"
          >
            <Icon icon={X} iconVariant="lucide" size="sm" />
          </Button>
        </div>

        <div className="border-b border-border px-3 pb-3 pt-3">
          <div className="flex gap-1 rounded-xl bg-muted p-1">
            {HOMEOWNER_MESSAGE_FILE_TABS.map((t) => {
              const active = tab === t.id;
              return (
                <Button
                  variant="plain"
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={cn(
                    "flex-1 rounded-lg py-2 text-center text-xs font-semibold transition-colors",
                    active
                      ? "bg-card text-primary shadow-sm"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {t.label}
                </Button>
              );
            })}
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-6 pt-2">
          {draftsOnly ? (
            <Typography
              variant="bodySmall"
              color="muted"
              className="py-8 text-center"
              as="p"
            >
              No drafts in this thread yet.
            </Typography>
          ) : null}

          {!draftsOnly && showImages ? (
            <section className="mb-6">
              <div className="mb-3 flex items-center justify-between">
                <Typography
                  variant="caption"
                  className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                  as="h3"
                >
                  Images
                </Typography>
                <Button
                  variant="plain"
                  type="button"
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  View All
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {MESSAGE_SHARED_IMAGES.map((img) => (
                  <div
                    key={img.id}
                    className="relative aspect-square overflow-hidden rounded-xl bg-muted"
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="object-cover"
                      sizes="150px"
                    />
                  </div>
                ))}
                <div className="flex aspect-square items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted">
                  <span className="text-xs font-medium text-muted-foreground">
                    +12 more
                  </span>
                </div>
              </div>
            </section>
          ) : null}

          {!draftsOnly && showDocs ? (
            <section
              className={cn(
                "border-t border-border pt-6",
                !showImages && "pt-0 border-0",
              )}
            >
              <Typography
                variant="caption"
                className="mb-3 block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                as="h3"
              >
                Documents
              </Typography>
              <ul className="flex flex-col gap-3">
                {MESSAGE_SHARED_DOCUMENTS.map((doc) => (
                  <li
                    key={doc.id}
                    className="flex items-center justify-between gap-2 rounded-xl bg-muted p-3"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div
                        className={cn(
                          "flex size-10 shrink-0 items-center justify-center rounded-lg",
                          doc.variant === "pdf" ? "bg-red-100" : "bg-blue-100",
                        )}
                      >
                        <span className="text-xs font-bold uppercase text-foreground">
                          {doc.variant}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-foreground">
                          {doc.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {doc.meta}
                        </p>
                      </div>
                    </div>
                    <div className="flex shrink-0 gap-1">
                      <Button
                        variant="plain"
                        type="button"
                        className="rounded-lg p-1.5 text-muted-foreground hover:bg-card"
                        aria-label="Download"
                      >
                        <Icon icon={Download} iconVariant="lucide" size="sm" />
                      </Button>
                      <Button
                        variant="plain"
                        type="button"
                        className="rounded-lg p-1.5 text-muted-foreground hover:bg-card"
                        aria-label="More"
                      >
                        <Icon
                          icon={ListFilter}
                          iconVariant="lucide"
                          size="sm"
                        />
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </aside>
    </>
  );
}

MessagesFilesDrawer.displayName = "MessagesFilesDrawer";

export { MessagesFilesDrawer };
