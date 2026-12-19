import { HOMEOWNER_OVERVIEW_USER } from "@/mocks/homeowner-overview";
import { HOMEOWNER_SAVED_DESIGNERS_COPY } from "@/modules/homeowner/savedDesigners/constants";
import { HOMEOWNER_SAVED_INSPIRATIONS_COPY } from "@/modules/homeowner/savedInspirations/constants";

/** Figma: Homeowner Dashboard canvas — shared hub header copy per route. */
export const HOMEOWNER_HUB_HEADER = {
  overview: {
    eyebrow: "Overview Dashboard",
    welcomeFirstName: HOMEOWNER_OVERVIEW_USER.firstName,
  },
  savedDesigners: {
    eyebrow: HOMEOWNER_SAVED_DESIGNERS_COPY.eyebrow,
    title: HOMEOWNER_SAVED_DESIGNERS_COPY.title,
  },
  savedInspirations: {
    eyebrow: HOMEOWNER_SAVED_INSPIRATIONS_COPY.eyebrow,
    title: HOMEOWNER_SAVED_INSPIRATIONS_COPY.title,
  },
  consultation: {
    eyebrow: "Engagement",
    title: "Consultation",
  },
  messages: {
    eyebrow: "Inbox",
    title: "Messages",
  },
  requirements: {
    eyebrow: "Management Dashboard",
    title: "Requirements",
  },
  settings: {
    eyebrow: "Account",
    title: "Settings",
  },
} as const;
