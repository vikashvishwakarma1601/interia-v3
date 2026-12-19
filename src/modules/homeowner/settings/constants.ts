export const HOMEOWNER_SETTINGS_NOTIFICATION_ROWS = [
  {
    id: "email",
    title: "Email Notifications",
    description: "Weekly project digests and direct message alerts.",
    defaultChecked: true,
  },
  {
    id: "sms",
    title: "SMS Alerts",
    description: "Instant alerts for urgent designer consultations.",
    defaultChecked: false,
  },
  {
    id: "push",
    title: "Push Notifications",
    description: "Real-time browser notifications for new inspirations.",
    defaultChecked: true,
  },
] as const;

export const HOMEOWNER_SETTINGS_BUDGET_OPTIONS = [
  { value: "50-100", label: "$50k - $100k" },
  { value: "100-250", label: "$100k - $250k" },
  { value: "250-500", label: "$250k - $500k" },
  { value: "500+", label: "$500k+" },
] as const;

export const HOMEOWNER_SETTINGS_PROJECT_TYPE_OPTIONS = [
  { value: "full", label: "Full Renovation" },
  { value: "partial", label: "Partial Remodel" },
  { value: "new", label: "New Build" },
  { value: "staging", label: "Staging Only" },
] as const;

export const HOMEOWNER_SETTINGS_EXTRA_STYLES = [
  "Japandi",
  "Industrial",
  "Scandi",
  "Coastal",
] as const;
