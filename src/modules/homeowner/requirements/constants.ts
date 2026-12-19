export const HOMEOWNER_REQUIREMENTS_PROCESS_COPY = {
  eyebrow: "Our Process",
  titleLines: ["Your vision is in good", "hands."] as const,
  body: [
    "Every requirement submitted to Interia",
    "Editorial undergoes a meticulous verification",
    "process. Our curators review architectural",
    "feasibility, design standards, and",
    "documentation to ensure your project is",
    "ready for our elite designer network.",
  ] as const,
  imageUrl:
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900&h=600&fit=crop&q=80",
} as const;

export const HOMEOWNER_REQUIREMENT_TABS = [
  { id: "active", label: "Active Projects" },
  { id: "archived", label: "Old Projects" },
] as const;
