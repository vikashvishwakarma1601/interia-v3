import { z } from "zod";

import { HOMEPAGE_HERO_INQUIRY } from "@/modules/homepage/constants";

const lookingForValues = HOMEPAGE_HERO_INQUIRY.lookingFor.options.map(
  (option) => option.value,
) as [
  (typeof HOMEPAGE_HERO_INQUIRY.lookingFor.options)[number]["value"],
  ...(typeof HOMEPAGE_HERO_INQUIRY.lookingFor.options)[number]["value"][],
];

const projectTypeValues = HOMEPAGE_HERO_INQUIRY.projectType.options.map(
  (option) => option.value,
) as [
  (typeof HOMEPAGE_HERO_INQUIRY.projectType.options)[number]["value"],
  ...(typeof HOMEPAGE_HERO_INQUIRY.projectType.options)[number]["value"][],
];

const budgetValues = HOMEPAGE_HERO_INQUIRY.budget.options.map(
  (option) => option.value,
) as [
  (typeof HOMEPAGE_HERO_INQUIRY.budget.options)[number]["value"],
  ...(typeof HOMEPAGE_HERO_INQUIRY.budget.options)[number]["value"][],
];

const heroLeadSchema = z.object({
  lookingFor: z.enum(lookingForValues, {
    message: "Choose what you're looking for.",
  }),
  location: z
    .string()
    .trim()
    .min(2, "Add a city or neighbourhood.")
    .max(120, "Location is too long."),
  projectType: z.enum(projectTypeValues, {
    message: "Choose a project type.",
  }),
  budget: z.enum(budgetValues, {
    message: "Choose a budget.",
  }),
  name: z
    .string()
    .trim()
    .min(2, "Enter your name.")
    .max(80, "Name is too long.")
    .regex(/^[\p{L}][\p{L}\s.'-]*$/u, "Enter your name."),
  mobile: z
    .string()
    .trim()
    .max(20, "Enter a valid mobile number.")
    .refine((value) => {
      const digits = value.replace(/\D/g, "");
      return digits.length >= 10 && digits.length <= 15;
    }, "Enter a valid mobile number."),
});

interface HeroLeadInput {
  lookingFor: string;
  location: string;
  projectType: string;
  budget: string;
  name: string;
  mobile: string;
}

type HeroLeadResult = { ok: true } | { ok: false; error: string };

function createHeroLead(input: HeroLeadInput): HeroLeadResult {
  const parsed = heroLeadSchema.safeParse(input);

  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Check your details.",
    };
  }

  return { ok: true };
}

export { createHeroLead };
export type { HeroLeadInput, HeroLeadResult };
