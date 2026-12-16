"use client";

import * as React from "react";

import {
  Image as ImageIcon,
  MoreVertical,
  Paperclip,
  Phone,
  Send,
  Video,
} from "lucide-react";
import Image from "next/image";

import { cn } from "@/lib/utils";
import type {
  HomeownerChatMessage,
  HomeownerChatThread,
} from "@/mocks/homeowner-messages";

import { Icon } from "@/components/shared/icon/icon";
import { Button, Typography } from "@/components/ui";

type MessagesConversationColumnProps = {
  active: HomeownerChatThread | undefined;
  messages: HomeownerChatMessage[];
  draft: string;
  onDraftChange: (v: string) => void;
  onClearDraft: () => void;
  onOpenFiles: () => void;
  filesOpen: boolean;
};

function MessagesConversationColumn({
  active,
  messages,
  draft,
  onDraftChange,
  onClearDraft,
  onOpenFiles,
  filesOpen,
}: MessagesConversationColumnProps) {
  return (
    <div className="flex min-h-0 min-w-0 flex-1 flex-col bg-white">
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-6 py-4">
        <div className="flex min-w-0 items-center gap-3">
          {active?.avatar ? (
            <div className="relative size-10 overflow-hidden rounded-xl bg-slate-100">
              <Image
                src={active.avatar}
                alt=""
                fill
                className="object-cover"
                sizes="40px"
              />
            </div>
          ) : (
            <div className="flex size-10 items-center justify-center rounded-xl bg-canvas text-xs font-bold text-primary">
              {active?.initials ?? active?.name.slice(0, 2).toUpperCase() ?? ""}
            </div>
          )}
          <div className="min-w-0">
            <Typography
              variant="bodySmallBold"
              className="text-slate-900"
              as="p"
            >
              {active?.name}
            </Typography>
            <Typography
              variant="caption"
              className={cn(
                "text-xs font-bold uppercase tracking-wide",
                active?.subtitle?.includes("Online")
                  ? "text-emerald-600"
                  : "text-slate-400",
              )}
              as="p"
            >
              {active?.subtitle ?? "Typically replies in under an hour"}
            </Typography>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={onOpenFiles}
            className={cn(
              "flex size-10 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-50",
              filesOpen && "bg-primary/10 text-primary",
            )}
            aria-label="Shared files"
          >
            <Icon icon={Paperclip} iconVariant="lucide" size="sm" />
          </button>
          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-50"
            aria-label="Call"
          >
            <Icon icon={Phone} iconVariant="lucide" size="sm" />
          </button>
          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-50"
            aria-label="Video call"
          >
            <Icon icon={Video} iconVariant="lucide" size="sm" />
          </button>
          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-50"
            aria-label="More"
          >
            <Icon icon={MoreVertical} iconVariant="lucide" size="sm" />
          </button>
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50/50 px-6 py-6">
        <div className="flex justify-center">
          <span className="rounded-full bg-white px-4 py-1 text-xs font-bold uppercase tracking-widest text-slate-400 shadow-sm">
            Tuesday, October 24
          </span>
        </div>
        {messages.map((m) => (
          <div
            key={m.id}
            className={cn(
              "flex",
              m.author === "me" ? "justify-end" : "justify-start",
            )}
          >
            <div
              className={cn(
                "max-w-[min(100%,28rem)] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm",
                m.author === "me"
                  ? "rounded-br-md rounded-tl-2xl rounded-tr-2xl bg-primary text-white shadow-primary/20"
                  : "rounded-bl-md rounded-br-2xl rounded-tl-2xl border border-slate-100 bg-white text-slate-800",
              )}
            >
              {m.text}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-100 bg-white px-4 pb-6 pt-4">
        <div className="mx-auto flex max-w-4xl items-end gap-2 sm:gap-3">
          <div className="flex shrink-0 gap-1 pb-1">
            <button
              type="button"
              className="flex size-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-50"
              aria-label="Attach file"
              onClick={onOpenFiles}
            >
              <Icon icon={Paperclip} iconVariant="lucide" size="sm" />
            </button>
            <button
              type="button"
              className="flex size-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-50"
              aria-label="Attach image"
            >
              <Icon icon={ImageIcon} iconVariant="lucide" size="sm" />
            </button>
          </div>
          <div className="min-w-0 flex-1">
            <label htmlFor="homeowner-chat-input" className="sr-only">
              Message
            </label>
            <textarea
              id="homeowner-chat-input"
              name="message"
              value={draft}
              onChange={(e) => onDraftChange(e.target.value)}
              placeholder="Type a message…"
              rows={1}
              className="max-h-32 min-h-12 w-full resize-y rounded-2xl border-0 bg-canvas px-5 py-3 text-sm text-slate-800 outline-none ring-primary/30 placeholder:text-slate-400 focus:ring-2"
            />
          </div>
          <Button
            type="button"
            variant="primary"
            size="icon"
            className="size-12 shrink-0 rounded-xl"
            aria-label="Send message"
            onClick={onClearDraft}
          >
            <Icon
              icon={Send}
              iconVariant="lucide"
              size="md"
              color="inherit"
              className="text-white"
            />
          </Button>
        </div>
      </div>
    </div>
  );
}

MessagesConversationColumn.displayName = "MessagesConversationColumn";

export { MessagesConversationColumn };
