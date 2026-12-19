"use client";

import * as React from "react";

import { useRouter, useSearchParams } from "next/navigation";

import { HOMEOWNER_HUB_HEADER } from "@/modules/homeowner/constants";
import {
  HOMEOWNER_CHAT_MESSAGES,
  HOMEOWNER_CHAT_THREADS,
} from "@/mocks/homeowner-messages";
import { HomeownerPageHeader } from "@/modules/homeowner/components/homeowner-hub/HomeownerPageHeader";
import { MessagesConversationColumn } from "@/modules/homeowner/messages/components/MessagesConversationColumn";
import { MessagesInboxColumn } from "@/modules/homeowner/messages/components/MessagesInboxColumn";
import { MessagesFilesDrawer } from "@/modules/homeowner/messages/MessagesFilesDrawer";

function MessagesInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const filesOpen = searchParams.get("files") === "1";

  const closeFiles = React.useCallback(() => {
    router.replace("/homeowner/messages", { scroll: false });
  }, [router]);

  const openFiles = React.useCallback(() => {
    router.replace("/homeowner/messages?files=1", { scroll: false });
  }, [router]);

  const [query, setQuery] = React.useState("");
  const [activeId, setActiveId] = React.useState(
    HOMEOWNER_CHAT_THREADS[0]?.id ?? "",
  );
  const [draft, setDraft] = React.useState("");

  const active =
    HOMEOWNER_CHAT_THREADS.find((t) => t.id === activeId) ??
    HOMEOWNER_CHAT_THREADS[0];

  const filtered = HOMEOWNER_CHAT_THREADS.filter(
    (t) =>
      t.name.toLowerCase().includes(query.toLowerCase()) ||
      t.lastPreview.toLowerCase().includes(query.toLowerCase()),
  );

  const h = HOMEOWNER_HUB_HEADER.messages;

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-background">
      <div className="shrink-0 border-b border-border bg-background px-6 py-4 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <HomeownerPageHeader eyebrow={h.eyebrow} title={h.title} />
        </div>
      </div>
      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <MessagesInboxColumn
          query={query}
          onQueryChange={setQuery}
          threads={filtered}
          activeId={activeId}
          onSelect={setActiveId}
        />
        <MessagesConversationColumn
          active={active}
          messages={HOMEOWNER_CHAT_MESSAGES}
          draft={draft}
          onDraftChange={setDraft}
          onClearDraft={() => setDraft("")}
          onOpenFiles={openFiles}
          filesOpen={filesOpen}
        />
      </div>
      <MessagesFilesDrawer open={filesOpen} onClose={closeFiles} />
    </div>
  );
}

function Messages() {
  return (
    <React.Suspense
      fallback={
        <div className="min-h-[320px] flex-1 bg-background" aria-hidden />
      }
    >
      <MessagesInner />
    </React.Suspense>
  );
}

Messages.displayName = "Messages";

export default Messages;
