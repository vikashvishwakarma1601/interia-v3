export type HomeownerCrmQuoteStatus = "active" | "draft" | "archived";

export interface HomeownerCrmStudioResponse {
  id: string;
  studio: string;
  studioId: string;
  imageSrc: string;
  rating: number;
  time: string;
  ageRank: number;
  fee: number;
  timeline: string;
  visits: string;
  note: string;
  unlocked: boolean;
  shortlisted: boolean;
  profileHref: string;
}

export interface HomeownerCrmQuote {
  id: string;
  title: string;
  meta: string;
  desc: string;
  status: HomeownerCrmQuoteStatus;
  tags: string[];
  updated: string;
  budgetMax: number;
  responses: HomeownerCrmStudioResponse[];
}

export interface HomeownerCrmProfile {
  name: string;
  firstName: string;
  lastName: string;
  city: string;
  email: string;
  phone: string;
  avatarSrc: string | null;
  emailAlerts: boolean;
  passwordStatus: string;
}

const STUDIO_IMAGES = {
  interia:
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=160&h=160&q=80",
  kanso:
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=160&h=160&q=80",
  verde:
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=160&h=160&q=80",
  coastline:
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=160&h=160&q=80",
  solis:
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=160&h=160&q=80",
  forma:
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=160&h=160&q=80",
  nordic:
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=160&h=160&q=80",
} as const;

export const HOMEOWNER_CRM_INITIAL_CREDITS = 3;

export const HOMEOWNER_CRM_INITIAL_PROFILE: HomeownerCrmProfile = {
  name: "Elena Rostova",
  firstName: "Elena",
  lastName: "Rostova",
  city: "Barcelona, Spain",
  email: "elena.rostova@example.com",
  phone: "+34 612 480 912",
  avatarSrc: null,
  emailAlerts: true,
  passwordStatus: "Last changed 4 months ago",
};

export const HOMEOWNER_CRM_INITIAL_QUOTES: HomeownerCrmQuote[] = [
  {
    id: "q1",
    title: "Eixample 3BHK Living & Kitchen",
    meta: "₹45,000 – ₹65,000 · 10–12 Weeks",
    desc: "Open-plan living and travertine kitchen remodel with natural oak joinery and concealed linear lighting.",
    status: "active",
    tags: ["Warm Minimal", "Travertine", "3BHK"],
    updated: "Updated 2h ago",
    budgetMax: 65000,
    responses: [
      {
        id: "r1",
        studio: "Interia Design Studio",
        studioId: "interia-design-studio",
        imageSrc: STUDIO_IMAGES.interia,
        rating: 4.9,
        time: "2h ago",
        ageRank: 1,
        fee: 52000,
        timeline: "10 Weeks",
        visits: "Weekly",
        note: "Includes 3D spatial layouts, custom travertine island detailing, European oak millwork drawings, and weekly contractor supervision.",
        unlocked: true,
        shortlisted: true,
        profileHref: "/designer/1",
      },
      {
        id: "r2",
        studio: "Kanso Atelier",
        studioId: "kanso-atelier",
        imageSrc: STUDIO_IMAGES.kanso,
        rating: 4.8,
        time: "5h ago",
        ageRank: 2,
        fee: 48500,
        timeline: "9 Weeks",
        visits: "Bi-Weekly",
        note: "Japandi-inspired spatial flow with custom walnut cabinetry, limewash wall finishes, and curated lighting sourcing.",
        unlocked: false,
        shortlisted: false,
        profileHref: "/designer/4",
      },
      {
        id: "r3",
        studio: "Atelier Verde",
        studioId: "atelier-verde",
        imageSrc: STUDIO_IMAGES.verde,
        rating: 4.9,
        time: "1d ago",
        ageRank: 3,
        fee: 58000,
        timeline: "12 Weeks",
        visits: "Weekly",
        note: "Mediterranean sandstone palette, bespoke archways, and full turnkey procurement with dedicated site architect.",
        unlocked: false,
        shortlisted: false,
        profileHref: "/designer/3",
      },
      {
        id: "r4",
        studio: "Coastline Studio",
        studioId: "coastline-studio",
        imageSrc: STUDIO_IMAGES.coastline,
        rating: 4.6,
        time: "1d ago",
        ageRank: 4,
        fee: 44000,
        timeline: "8 Weeks",
        visits: "Bi-Weekly",
        note: "Warm coastal minimalism with limewashed plaster, rattan accents, and modular kitchen joinery.",
        unlocked: false,
        shortlisted: false,
        profileHref: "/designer/2",
      },
      {
        id: "r5",
        studio: "Solis Interiors",
        studioId: "solis-interiors",
        imageSrc: STUDIO_IMAGES.solis,
        rating: 4.7,
        time: "2d ago",
        ageRank: 5,
        fee: 51000,
        timeline: "10 Weeks",
        visits: "Weekly",
        note: "Mid-century walnut millwork paired with honed stone surfaces and warm brass hardware.",
        unlocked: false,
        shortlisted: false,
        profileHref: "/designer/5",
      },
      {
        id: "r6",
        studio: "Forma Collective",
        studioId: "forma-collective",
        imageSrc: STUDIO_IMAGES.forma,
        rating: 4.8,
        time: "3d ago",
        ageRank: 6,
        fee: 61500,
        timeline: "11 Weeks",
        visits: "Weekly",
        note: "Architectural spatial reconfiguration, acoustic ceiling treatments, and custom steel-framed partitions.",
        unlocked: false,
        shortlisted: false,
        profileHref: "/designer/6",
      },
      {
        id: "r7",
        studio: "Nordic Stone Lab",
        studioId: "nordic-stone-lab",
        imageSrc: STUDIO_IMAGES.nordic,
        rating: 4.7,
        time: "4d ago",
        ageRank: 7,
        fee: 49000,
        timeline: "9 Weeks",
        visits: "Bi-Weekly",
        note: "Bespoke stone fabrication, integrated appliance paneling, and minimalist lighting plan.",
        unlocked: false,
        shortlisted: false,
        profileHref: "/designer",
      },
    ],
  },
  {
    id: "q2",
    title: "Guest Studio & Terrace Refresh",
    meta: "₹22,000 – ₹30,000 · 6 Weeks",
    desc: "Coastal minimal styling with woven seating, limewash walls, and weather-treated terrace planters.",
    status: "active",
    tags: ["Coastal", "Terrace", "1BHK"],
    updated: "Updated 1d ago",
    budgetMax: 30000,
    responses: [
      {
        id: "r8",
        studio: "Coastline Studio",
        studioId: "coastline-studio",
        imageSrc: STUDIO_IMAGES.coastline,
        rating: 4.6,
        time: "1d ago",
        ageRank: 1,
        fee: 24500,
        timeline: "6 Weeks",
        visits: "Bi-Weekly",
        note: "Complete terrace lounge styling, weather-treated teak joinery, and indoor linen drapery.",
        unlocked: true,
        shortlisted: false,
        profileHref: "/designer/2",
      },
      {
        id: "r9",
        studio: "Atelier Verde",
        studioId: "atelier-verde",
        imageSrc: STUDIO_IMAGES.verde,
        rating: 4.9,
        time: "2d ago",
        ageRank: 2,
        fee: 28000,
        timeline: "7 Weeks",
        visits: "Weekly",
        note: "Courtyard olive planters, terracotta pavers, and custom outdoor daybed cushions.",
        unlocked: false,
        shortlisted: false,
        profileHref: "/designer/3",
      },
      {
        id: "r10",
        studio: "Interia Design Studio",
        studioId: "interia-design-studio",
        imageSrc: STUDIO_IMAGES.interia,
        rating: 4.9,
        time: "3d ago",
        ageRank: 3,
        fee: 29500,
        timeline: "6 Weeks",
        visits: "Weekly",
        note: "Compact studio zoning with concealed storage wall and sunlit terrace dining.",
        unlocked: false,
        shortlisted: false,
        profileHref: "/designer/1",
      },
    ],
  },
  {
    id: "q3",
    title: "Sarrià Villa Courtyard",
    meta: "₹60,000 – ₹85,000 · 14 Weeks",
    desc: "Travertine colonnade, outdoor stone kitchen, and shaded dining pergola with biophilic planting.",
    status: "active",
    tags: ["Mediterranean", "Outdoor", "Villa"],
    updated: "Updated 2d ago",
    budgetMax: 85000,
    responses: [
      {
        id: "r11",
        studio: "Atelier Verde",
        studioId: "atelier-verde",
        imageSrc: STUDIO_IMAGES.verde,
        rating: 4.9,
        time: "6h ago",
        ageRank: 1,
        fee: 72000,
        timeline: "14 Weeks",
        visits: "Weekly",
        note: "Full landscape architecture, stone masonry, and custom outdoor lighting.",
        unlocked: false,
        shortlisted: false,
        profileHref: "/designer/3",
      },
      {
        id: "r12",
        studio: "Forma Collective",
        studioId: "forma-collective",
        imageSrc: STUDIO_IMAGES.forma,
        rating: 4.8,
        time: "2d ago",
        ageRank: 2,
        fee: 78000,
        timeline: "12 Weeks",
        visits: "Weekly",
        note: "Architectural steel pergola, honed limestone counter, and structural drainage plan.",
        unlocked: false,
        shortlisted: false,
        profileHref: "/designer/6",
      },
    ],
  },
  {
    id: "q4",
    title: "Home Office Millwork",
    meta: "₹15,000 – ₹20,000 · 4 Weeks",
    desc: "Built-in walnut desk, acoustic wall paneling, and warm task lighting for a quiet study.",
    status: "draft",
    tags: ["Japandi", "Millwork", "Study"],
    updated: "Edited 4d ago",
    budgetMax: 20000,
    responses: [],
  },
  {
    id: "q5",
    title: "Primary Suite & Dressing Room",
    meta: "₹28,000 – ₹35,000 · 7 Weeks",
    desc: "Fluted oak wardrobe system with limewash walls, linen headboard, and brass sconces.",
    status: "draft",
    tags: ["Warm Minimal", "Bedroom", "Custom"],
    updated: "Edited 1w ago",
    budgetMax: 35000,
    responses: [],
  },
];
