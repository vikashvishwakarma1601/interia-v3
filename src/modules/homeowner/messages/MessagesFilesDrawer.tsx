"use client";

import * as React from "react";

import { Download, ListFilter, X } from "lucide-react";
import Image from "next/image";

import { cn } from "@/lib/utils";
import {
  MESSAGE_SHARED_DOCUMENTS,
  MESSAGE_SHARED_IMAGES,
  type MessageFilesTab,
} from "@/mocks/homeowner-messages-files";

import { Icon } from "@/components/shared/icon/icon";
import { Typography } from "@/components/ui";

const TABS: { id: MessageFilesTab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "images", label: "Images" },
  { id: "docs", label: "Docs" },
  { id: "drafts", label: "Drafts" },
];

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
      <button
        type="button"
        aria-hidden={!open}
        className={cn(
          "fixed inset-0 z-40 bg-slate-900/40 transition-opacity duration-300 lg:bg-slate-900/20",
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
          "fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col border-l border-slate-100 bg-white shadow-2xl transition-transform duration-300 ease-out",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
          <Typography
            id="files-drawer-title"
            variant="bodySmallBold"
            className="text-slate-900"
            as="h2"
          >
            Shared files
          </Typography>
          <button
            type="button"
            className="flex size-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100"
            onClick={onClose}
            aria-label="Close files"
          >
            <Icon icon={X} iconVariant="lucide" size="sm" />
          </button>
        </div>

        <div className="border-b border-slate-100 px-3 pb-3 pt-3">
          <div className="flex gap-1 rounded-xl bg-slate-100 p-1">
            {TABS.map((t) => {
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={cn(
                    "flex-1 rounded-lg py-2 text-center text-xs font-semibold transition-colors",
                    active
                      ? "bg-white text-primary shadow-sm"
                      : "text-slate-500 hover:text-slate-700",
                  )}
                >
                  {t.label}
                </button>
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
                  className="text-xs font-semibold uppercase tracking-wider text-slate-400"
                  as="h3"
                >
                  Images
                </Typography>
                <button
                  type="button"
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  View All
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {MESSAGE_SHARED_IMAGES.map((img) => (
                  <div
                    key={img.id}
                    className="relative aspect-square overflow-hidden rounded-xl bg-slate-200"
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
                <div className="flex aspect-square items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50">
                  <span className="text-xs font-medium text-slate-400">
                    +12 more
                  </span>
                </div>
              </div>
            </section>
          ) : null}

          {!draftsOnly && showDocs ? (
            <section
              className={cn(
                "border-t border-slate-100 pt-6",
                !showImages && "pt-0 border-0",
              )}
            >
              <Typography
                variant="caption"
                className="mb-3 block text-xs font-semibold uppercase tracking-wider text-slate-400"
                as="h3"
              >
                Documents
              </Typography>
              <ul className="flex flex-col gap-3">
                {MESSAGE_SHARED_DOCUMENTS.map((doc) => (
                  <li
                    key={doc.id}
                    className="flex items-center justify-between gap-2 rounded-xl bg-slate-100 p-3"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div
                        className={cn(
                          "flex size-10 shrink-0 items-center justify-center rounded-lg",
                          doc.variant === "pdf" ? "bg-red-100" : "bg-blue-100",
                        )}
                      >
                        <span className="text-xs font-bold uppercase text-slate-700">
                          {doc.variant}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-900">
                          {doc.name}
                        </p>
                        <p className="text-xs text-slate-500">{doc.meta}</p>
                      </div>
                    </div>
                    <div className="flex shrink-0 gap-1">
                      <button
                        type="button"
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-white"
                        aria-label="Download"
                      >
                        <Icon icon={Download} iconVariant="lucide" size="sm" />
                      </button>
                      <button
                        type="button"
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-white"
                        aria-label="More"
                      >
                        <Icon
                          icon={ListFilter}
                          iconVariant="lucide"
                          size="sm"
                        />
                      </button>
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
