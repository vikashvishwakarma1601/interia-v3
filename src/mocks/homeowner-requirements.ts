export type RequirementTab = "active" | "archived";

export type RequirementStatusBadge = "in-review-orange" | "receiving-bids-dark";

export type RequirementMeta =
  { kind: "map"; text: string } | { kind: "bids"; text: string };

export interface HomeownerRequirementProject {
  id: string;
  imageUrl: string;
  category: string;
  /** Two lines for the title block (matches Figma line breaks). */
  titleLines: [string, string];
  meta: RequirementMeta;
  statusLabel: string;
  statusBadge: RequirementStatusBadge;
}

export const HOMEOWNER_REQUIREMENT_PROJECTS: HomeownerRequirementProject[] = [
  {
    id: "p1",
    imageUrl:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&h=400&fit=crop&q=80",
    category: "Residential Architecture",
    titleLines: ["The Atrium House", "Renovation"],
    meta: { kind: "map", text: "Awaiting verification" },
    statusLabel: "In Review",
    statusBadge: "in-review-orange",
  },
  {
    id: "p2",
    imageUrl:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop&q=80",
    category: "Sustainable Living",
    titleLines: ["Oakwood Sustainable", "Villa"],
    meta: { kind: "bids", text: "4 Active Bids" },
    statusLabel: "Receiving Bids",
    statusBadge: "receiving-bids-dark",
  },
  {
    id: "p3",
    imageUrl:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop&q=80",
    category: "Urban Interiors",
    titleLines: ["Tribeca Loft", "Restoration"],
    meta: { kind: "map", text: "Final curator feedback" },
    statusLabel: "In Review",
    statusBadge: "in-review-orange",
  },
  {
    id: "p4",
    imageUrl:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&h=400&fit=crop&q=80",
    category: "Culinary Spaces",
    titleLines: ["Heritage Kitchen", "Concept"],
    meta: { kind: "bids", text: "2 Active Bids" },
    statusLabel: "Receiving Bids",
    statusBadge: "receiving-bids-dark",
  },
];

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
