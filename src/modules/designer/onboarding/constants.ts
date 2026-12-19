export const DESIGNER_ONBOARDING_TOTAL_STEPS = 6;

export const DESIGNER_ONBOARDING_SPECIALTY_OPTIONS = [
  { value: "residential", label: "Residential Interior Design" },
  { value: "commercial", label: "Commercial Interior Design" },
  { value: "hospitality", label: "Hospitality Design" },
  { value: "sustainable", label: "Sustainable Design" },
  { value: "landscape", label: "Landscape Architecture" },
] as const;

export const DESIGNER_ONBOARDING_EXPERIENCE_OPTIONS = [
  { value: "0-2", label: "0-2 Years" },
  { value: "3-5", label: "3-5 Years" },
  { value: "6-10", label: "6-10 Years" },
  { value: "10+", label: "10+ Years" },
] as const;

export const DESIGNER_ONBOARDING_TEAM_SIZE_OPTIONS = [
  { value: "solo", label: "Solo Practitioner" },
  { value: "small", label: "Small Team (2-5)" },
  { value: "medium", label: "Medium Team (6-15)" },
  { value: "large", label: "Large Team (16+)" },
] as const;

export const DESIGNER_ONBOARDING_CREDENTIAL_OPTIONS = [
  { value: "cid", label: "CID Membership" },
  { value: "asid", label: "ASID Membership" },
  { value: "iida", label: "IIDA Membership" },
  { value: "ncidq", label: "NCIDQ Certificate" },
  { value: "other", label: "Other" },
] as const;

export const DESIGNER_ONBOARDING_STYLE_OPTIONS = [
  { value: "minimalist", label: "Minimalist" },
  { value: "contemporary", label: "Contemporary" },
  { value: "scandinavian", label: "Scandinavian" },
  { value: "industrial", label: "Industrial" },
  { value: "bohemian", label: "Bohemian" },
  { value: "mid-century", label: "Mid-Century Modern" },
] as const;
