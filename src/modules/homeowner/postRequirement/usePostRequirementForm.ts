"use client";

import * as React from "react";

import {
  INITIAL_POST_REQUIREMENT_STATE,
  type PostRequirementFormState,
  PostRequirementStep,
} from "@/modules/homeowner/postRequirement/types";
import { POST_REQUIREMENT_DRAFT_KEY } from "@/modules/homeowner/postRequirement/constants";

function parseDraft(
  raw: string | null,
): { step: PostRequirementStep; form: PostRequirementFormState } | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as {
      step?: PostRequirementStep;
      form?: Partial<PostRequirementFormState>;
    } & Partial<PostRequirementFormState>;
    if (data.form) {
      return {
        step: data.step ?? 1,
        form: {
          ...INITIAL_POST_REQUIREMENT_STATE,
          ...data.form,
          inspirationItems: [],
        },
      };
    }
    return {
      step: 1,
      form: {
        ...INITIAL_POST_REQUIREMENT_STATE,
        ...data,
        inspirationItems: [],
      },
    };
  } catch {
    return null;
  }
}

export function usePostRequirementForm() {
  const [step, setStep] = React.useState<PostRequirementStep>(1);
  const [form, setForm] = React.useState<PostRequirementFormState>(
    INITIAL_POST_REQUIREMENT_STATE,
  );

  const updateForm = React.useCallback(
    (patch: Partial<PostRequirementFormState>) => {
      setForm((prev) => ({ ...prev, ...patch }));
    },
    [],
  );

  const saveDraft = React.useCallback(() => {
    try {
      const { inspirationItems: _items, ...rest } = form;
      localStorage.setItem(
        POST_REQUIREMENT_DRAFT_KEY,
        JSON.stringify({ step, form: rest }),
      );
    } catch {
      /* quota / private mode */
    }
  }, [form, step]);

  const loadDraft = React.useCallback(() => {
    if (typeof window === "undefined") return;
    const loaded = parseDraft(localStorage.getItem(POST_REQUIREMENT_DRAFT_KEY));
    if (loaded) {
      setStep(loaded.step);
      setForm(loaded.form);
    }
  }, []);

  React.useEffect(() => {
    loadDraft();
  }, [loadDraft]);

  React.useEffect(() => {
    return () => {
      form.inspirationItems.forEach((item) =>
        URL.revokeObjectURL(item.previewUrl),
      );
    };
  }, [form.inspirationItems]);

  const goNext = React.useCallback(() => {
    setStep((s) => (s < 4 ? ((s + 1) as PostRequirementStep) : s));
  }, []);

  const goBack = React.useCallback(() => {
    setStep((s) => (s > 1 ? ((s - 1) as PostRequirementStep) : s));
  }, []);

  const goToStep = React.useCallback((s: PostRequirementStep) => {
    setStep(s);
  }, []);

  return {
    step,
    setStep,
    form,
    updateForm,
    saveDraft,
    goNext,
    goBack,
    goToStep,
  };
}
