"use client";

import * as React from "react";

import {
  HOMEOWNER_CRM_INITIAL_CREDITS,
  HOMEOWNER_CRM_INITIAL_PROFILE,
  HOMEOWNER_CRM_INITIAL_QUOTES,
  type HomeownerCrmProfile,
  type HomeownerCrmQuote,
} from "@/mocks/homeowner-crm";
import {
  getHomeownerCrmTotals,
  parseHomeownerCrmBudgetMax,
} from "@/modules/homeowner/crm/lib/formatHomeownerCrm";
import type {
  HomeownerCrmQuoteDraft,
  HomeownerCrmTotals,
} from "@/modules/homeowner/crm/types";

interface HomeownerCrmContextValue {
  credits: number;
  quotes: HomeownerCrmQuote[];
  profile: HomeownerCrmProfile;
  selectedQuoteId: string | null;
  totals: HomeownerCrmTotals;
  setSelectedQuoteId: (quoteId: string | null) => void;
  addCredit: () => void;
  addCredits: (amount: number) => void;
  unlockResponse: (quoteId: string, responseId: string) => boolean;
  toggleShortlist: (quoteId: string, responseId: string) => void;
  createQuote: (draft: HomeownerCrmQuoteDraft) => void;
  updateQuote: (quoteId: string, draft: HomeownerCrmQuoteDraft) => void;
  duplicateQuote: (quoteId: string) => void;
  deleteQuote: (quoteId: string) => void;
  updateProfile: (profile: HomeownerCrmProfile) => void;
  setEmailAlerts: (enabled: boolean) => void;
  setAvatarSrc: (avatarSrc: string | null) => void;
  markPasswordUpdated: () => void;
}

const HomeownerCrmContext =
  React.createContext<HomeownerCrmContextValue | null>(null);

function cloneQuotes(quotes: HomeownerCrmQuote[]): HomeownerCrmQuote[] {
  return quotes.map((quote) => ({
    ...quote,
    tags: [...quote.tags],
    responses: quote.responses.map((response) => ({ ...response })),
  }));
}

function HomeownerCrmProvider({ children }: { children: React.ReactNode }) {
  const [credits, setCredits] = React.useState(HOMEOWNER_CRM_INITIAL_CREDITS);
  const [quotes, setQuotes] = React.useState(() =>
    cloneQuotes(HOMEOWNER_CRM_INITIAL_QUOTES),
  );
  const [profile, setProfile] = React.useState(HOMEOWNER_CRM_INITIAL_PROFILE);
  const [selectedQuoteId, setSelectedQuoteId] = React.useState<string | null>(
    HOMEOWNER_CRM_INITIAL_QUOTES[0]?.id ?? null,
  );

  const totals = React.useMemo(() => getHomeownerCrmTotals(quotes), [quotes]);

  const addCredits = React.useCallback((amount: number) => {
    if (amount <= 0) return;
    setCredits((current) => current + amount);
  }, []);

  const addCredit = React.useCallback(() => {
    addCredits(1);
  }, [addCredits]);

  const unlockResponse = React.useCallback(
    (quoteId: string, responseId: string) => {
      if (credits <= 0) return false;

      const quote = quotes.find((item) => item.id === quoteId);
      const response = quote?.responses.find((item) => item.id === responseId);
      if (!response || response.unlocked) return false;

      setQuotes((current) =>
        current.map((item) => {
          if (item.id !== quoteId) return item;
          return {
            ...item,
            responses: item.responses.map((entry) =>
              entry.id === responseId ? { ...entry, unlocked: true } : entry,
            ),
          };
        }),
      );
      setCredits((current) => Math.max(0, current - 1));
      return true;
    },
    [credits, quotes],
  );

  const toggleShortlist = React.useCallback(
    (quoteId: string, responseId: string) => {
      setQuotes((current) =>
        current.map((quote) => {
          if (quote.id !== quoteId) return quote;
          return {
            ...quote,
            responses: quote.responses.map((response) =>
              response.id === responseId
                ? { ...response, shortlisted: !response.shortlisted }
                : response,
            ),
          };
        }),
      );
    },
    [],
  );

  const createQuote = React.useCallback((draft: HomeownerCrmQuoteDraft) => {
    const meta = draft.meta.trim();
    const newQuote: HomeownerCrmQuote = {
      id: `q${Date.now()}`,
      title: draft.title.trim(),
      meta,
      desc: draft.desc.trim() || "Custom project brief.",
      status: draft.status ?? "draft",
      tags: ["Custom"],
      updated: "Just now",
      budgetMax: parseHomeownerCrmBudgetMax(meta),
      responses: [],
    };

    setQuotes((current) => [newQuote, ...current]);
    setSelectedQuoteId(newQuote.id);
  }, []);

  const updateQuote = React.useCallback(
    (quoteId: string, draft: HomeownerCrmQuoteDraft) => {
      const meta = draft.meta.trim();
      setQuotes((current) =>
        current.map((quote) =>
          quote.id === quoteId
            ? {
                ...quote,
                title: draft.title.trim(),
                meta,
                desc: draft.desc.trim(),
                status: draft.status ?? quote.status,
                budgetMax: parseHomeownerCrmBudgetMax(meta),
                updated: "Updated just now",
              }
            : quote,
        ),
      );
    },
    [],
  );

  const duplicateQuote = React.useCallback(
    (quoteId: string) => {
      const source = quotes.find((quote) => quote.id === quoteId);
      if (!source) return;

      const copy: HomeownerCrmQuote = {
        ...source,
        id: `q${Date.now()}`,
        title: `${source.title} (Copy)`,
        status: "draft",
        tags: [...source.tags],
        updated: "Just now",
        responses: [],
      };

      setQuotes((current) => [copy, ...current]);
      setSelectedQuoteId(copy.id);
    },
    [quotes],
  );

  const deleteQuote = React.useCallback(
    (quoteId: string) => {
      const next = quotes.filter((quote) => quote.id !== quoteId);
      setQuotes(next);
      setSelectedQuoteId((selected) => {
        if (selected !== quoteId) return selected;
        return next[0]?.id ?? null;
      });
    },
    [quotes],
  );

  const updateProfile = React.useCallback(
    (nextProfile: HomeownerCrmProfile) => {
      const firstName = nextProfile.firstName.trim();
      const lastName = nextProfile.lastName.trim();
      const name =
        `${firstName} ${lastName}`.trim() ||
        nextProfile.name.trim() ||
        "Elena Rostova";

      setProfile({
        ...nextProfile,
        firstName,
        lastName,
        name,
        city: nextProfile.city.trim(),
        email: nextProfile.email.trim(),
        phone: nextProfile.phone.trim(),
      });
    },
    [],
  );

  const setEmailAlerts = React.useCallback((enabled: boolean) => {
    setProfile((current) => ({ ...current, emailAlerts: enabled }));
  }, []);

  const setAvatarSrc = React.useCallback((avatarSrc: string | null) => {
    setProfile((current) => ({ ...current, avatarSrc }));
  }, []);

  const markPasswordUpdated = React.useCallback(() => {
    setProfile((current) => ({
      ...current,
      passwordStatus: "Updated just now",
    }));
  }, []);

  const value = React.useMemo(
    () => ({
      credits,
      quotes,
      profile,
      selectedQuoteId,
      totals,
      setSelectedQuoteId,
      addCredit,
      addCredits,
      unlockResponse,
      toggleShortlist,
      createQuote,
      updateQuote,
      duplicateQuote,
      deleteQuote,
      updateProfile,
      setEmailAlerts,
      setAvatarSrc,
      markPasswordUpdated,
    }),
    [
      addCredit,
      addCredits,
      createQuote,
      credits,
      deleteQuote,
      duplicateQuote,
      markPasswordUpdated,
      profile,
      quotes,
      selectedQuoteId,
      setAvatarSrc,
      setEmailAlerts,
      totals,
      toggleShortlist,
      unlockResponse,
      updateProfile,
      updateQuote,
    ],
  );

  return (
    <HomeownerCrmContext.Provider value={value}>
      {children}
    </HomeownerCrmContext.Provider>
  );
}

function useHomeownerCrm() {
  const context = React.useContext(HomeownerCrmContext);
  if (!context) {
    throw new Error("useHomeownerCrm must be used within HomeownerCrmProvider");
  }
  return context;
}

HomeownerCrmProvider.displayName = "HomeownerCrmProvider";

export { HomeownerCrmProvider, useHomeownerCrm };
