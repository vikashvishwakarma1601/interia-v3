import type {
  DesignerProfile,
  PortfolioProject,
  Review,
} from "@/types/designer";

export type { DesignerProfile, PortfolioProject, Review };

const UNSPLASH_INTERIORS = [
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&q=80",
  "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&q=80",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&q=80",
  "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=600&q=80",
  "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
];

export const MOCK_DESIGNERS: DesignerProfile[] = [
  {
    id: "1",
    name: "Maria Santos",
    studioName: "Interia Design Studio",
    avatarUrl:
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&q=80",
    coverImageUrl: UNSPLASH_INTERIORS[0],
    specialty: "Modern & Scandinavian Design",
    location: "Barcelona, Spain",
    rating: 4.9,
    reviewCount: 127,
    projectCount: 48,
    yearsFounded: 2018,
    bio: "Award-winning interior designer with over 8 years of experience transforming residential and commercial spaces. Specializing in modern Scandinavian aesthetics that blend functionality with timeless elegance.",
    services: [
      "Space Planning",
      "Full Room Design",
      "3D Visualization",
      "Furniture Selection",
      "Color Consultation",
    ],
    specialties: ["Residential", "Eco-Living", "Minimalist", "Scandinavian"],
    isVerified: true,
    projectImages: UNSPLASH_INTERIORS.slice(0, 3),
  },
  {
    id: "2",
    name: "James Chen",
    studioName: "Chen & Co. Interiors",
    avatarUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
    coverImageUrl: UNSPLASH_INTERIORS[1],
    specialty: "Contemporary & Industrial",
    location: "London, UK",
    rating: 4.7,
    reviewCount: 89,
    projectCount: 35,
    yearsFounded: 2019,
    bio: "Contemporary design focused on creating bold, inspiring spaces that tell a story. Each project is a unique collaboration with clients who want something extraordinary.",
    services: [
      "Interior Architecture",
      "Lighting Design",
      "Custom Furniture",
      "Material Selection",
    ],
    specialties: ["Commercial", "Industrial", "Contemporary"],
    isVerified: true,
    projectImages: UNSPLASH_INTERIORS.slice(1, 4),
  },
  {
    id: "3",
    name: "Sofia Andersson",
    studioName: "Nordic Spaces",
    avatarUrl:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80",
    coverImageUrl: UNSPLASH_INTERIORS[2],
    specialty: "Nordic & Sustainable Design",
    location: "Stockholm, Sweden",
    rating: 4.8,
    reviewCount: 64,
    projectCount: 28,
    yearsFounded: 2020,
    bio: "Passionate about sustainable design that connects people with nature. Creating serene, functional spaces using eco-friendly materials and biophilic design principles.",
    services: [
      "Sustainable Design",
      "Space Planning",
      "Material Sourcing",
      "Project Management",
    ],
    specialties: ["Eco-Living", "Nordic", "Sustainable"],
    isVerified: true,
    projectImages: UNSPLASH_INTERIORS.slice(2, 5),
  },
  {
    id: "4",
    name: "Alex Rivera",
    studioName: "Rivera Design Lab",
    avatarUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80",
    coverImageUrl: UNSPLASH_INTERIORS[3],
    specialty: "Luxury & Bespoke Interiors",
    location: "Miami, USA",
    rating: 4.6,
    reviewCount: 52,
    projectCount: 22,
    yearsFounded: 2021,
    bio: "Crafting luxurious, bespoke interiors that reflect the personality and lifestyle of each client. From penthouses to private villas, every detail matters.",
    services: [
      "Luxury Interiors",
      "Art Curation",
      "Bespoke Furniture",
      "Smart Home Integration",
    ],
    specialties: ["Luxury", "Contemporary", "Bespoke"],
    isVerified: false,
    projectImages: UNSPLASH_INTERIORS.slice(3, 6),
  },
];

export const MOCK_PROJECTS: PortfolioProject[] = [
  {
    id: "p1",
    title: "Zen Loft Renovation",
    location: "Barcelona Downtown",
    price: "€12k",
    imageUrl: UNSPLASH_INTERIORS[0],
    category: "ECO-LIVING",
    materials: "Recycled Oak, Clay Plaster",
    style: "Japandi / Sustainable",
    description:
      "A complete loft transformation embracing Japandi aesthetics with sustainable materials. The project focused on creating a serene urban retreat that connects indoor and outdoor living.",
    images: UNSPLASH_INTERIORS.slice(0, 4),
    duration: "4 months",
    budget: "€12,000",
    year: 2024,
    client: "Private Client",
    challenges:
      "Limited natural light in the original space required creative solutions for illumination while maintaining the minimal aesthetic.",
    solution:
      "Introduced skylights, reflective surfaces, and a carefully curated palette of warm neutrals to maximize the sense of openness and light.",
  },
  {
    id: "p2",
    title: "Nordic Summer Villa",
    location: "Costa Brava",
    price: "€45k",
    imageUrl: UNSPLASH_INTERIORS[1],
    category: "FULL HOUSE",
    materials: "Ashwood, Marble, Linen",
    style: "Scandinavian Modern",
    description:
      "A complete villa renovation bringing Nordic design principles to the Mediterranean coast. Natural materials and clean lines create a harmonious living environment.",
    images: UNSPLASH_INTERIORS.slice(1, 5),
    duration: "8 months",
    budget: "€45,000",
    year: 2024,
    client: "Private Client",
    challenges:
      "Blending Scandinavian minimalism with the warm Mediterranean context while preserving the original architectural character.",
    solution:
      "Used a restrained material palette of light woods and natural stones, complemented by linen textiles and strategic use of local terracotta accents.",
  },
  {
    id: "p3",
    title: "Urban Kitchen Studio",
    location: "Barcelona, Eixample",
    price: "€18k",
    imageUrl: UNSPLASH_INTERIORS[2],
    category: "ECO-LIVING",
    materials: "Bamboo, Recycled Glass",
    style: "Modern Sustainable",
    description:
      "A kitchen and studio space redesigned with sustainability at its core. Every material was carefully sourced for minimal environmental impact.",
    images: UNSPLASH_INTERIORS.slice(2, 6),
    duration: "3 months",
    budget: "€18,000",
    year: 2023,
    client: "Chef Marco R.",
    challenges:
      "Creating a professional-grade kitchen in a residential space without compromising on aesthetics or sustainability.",
    solution:
      "Custom-built bamboo cabinetry with recycled glass countertops, integrated herb garden, and energy-efficient appliances.",
  },
  {
    id: "p4",
    title: "Coastal Retreat",
    location: "Mallorca",
    price: "€32k",
    imageUrl: UNSPLASH_INTERIORS[3],
    category: "FULL HOUSE",
    materials: "Limestone, Cedar, Cotton",
    style: "Mediterranean Modern",
    description:
      "A beachfront home redesigned to embrace the coastal setting. Natural materials and an earthy palette create a seamless connection between interior and exterior.",
    images: UNSPLASH_INTERIORS.slice(0, 4),
    duration: "6 months",
    budget: "€32,000",
    year: 2023,
    client: "Private Client",
    challenges:
      "Protecting materials from salt air while maintaining an open, airy feel throughout the home.",
    solution:
      "Selected weather-resistant cedar and limestone, with indoor-outdoor flow achieved through sliding glass panels and covered terraces.",
  },
  {
    id: "p5",
    title: "Artist Studio Loft",
    location: "Barcelona, Gótico",
    price: "€22k",
    imageUrl: UNSPLASH_INTERIORS[4],
    category: "ECO-LIVING",
    materials: "Reclaimed Wood, Steel",
    style: "Industrial Minimal",
    description:
      "A converted warehouse space transformed into a live-work studio for a visual artist. Raw materials meet refined design.",
    images: UNSPLASH_INTERIORS.slice(1, 5),
    duration: "5 months",
    budget: "€22,000",
    year: 2024,
    client: "Artist Anna K.",
    challenges:
      "Balancing the need for creative workspace with comfortable living areas in an open-plan industrial shell.",
    solution:
      "Flexible partition systems and multi-functional furniture allow the space to transform between studio and living modes.",
  },
  {
    id: "p6",
    title: "Penthouse Garden Room",
    location: "Barcelona, Diagonal",
    price: "€28k",
    imageUrl: UNSPLASH_INTERIORS[5],
    category: "ECO-LIVING",
    materials: "Teak, Rattan, Linen",
    style: "Biophilic Design",
    description:
      "A penthouse living room redesigned around biophilic principles, creating a lush urban garden sanctuary with panoramic city views.",
    images: UNSPLASH_INTERIORS,
    duration: "3 months",
    budget: "€28,000",
    year: 2024,
    client: "Private Client",
    challenges:
      "Integrating abundant greenery while maintaining clean sight lines to the city views.",
    solution:
      "Vertical gardens, hanging planters, and a carefully layered planting scheme that frames rather than obstructs the views.",
  },
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: "r1",
    reviewerName: "Elena Vasquez",
    reviewerAvatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80",
    reviewerLocation: "Barcelona, Spain",
    rating: 5,
    date: "2 weeks ago",
    comment:
      "Absolutely transformed our living space! Maria understood our vision from the first consultation and delivered beyond expectations. The attention to detail and material selection was impeccable.",
    projectName: "Zen Loft Renovation",
  },
  {
    id: "r2",
    reviewerName: "Thomas Berg",
    reviewerAvatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80",
    reviewerLocation: "Malmö, Sweden",
    rating: 5,
    date: "1 month ago",
    comment:
      "Working with Interia Design Studio was a fantastic experience. Professional, creative, and extremely responsive throughout the entire project. Our Nordic Summer Villa is now our dream home.",
    projectName: "Nordic Summer Villa",
  },
  {
    id: "r3",
    reviewerName: "Clara Fischer",
    reviewerAvatar:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&q=80",
    reviewerLocation: "Munich, Germany",
    rating: 4,
    date: "2 months ago",
    comment:
      "Great design work and wonderful communication. The sustainable material choices were exactly what we were looking for. Only minor delays in the timeline but the end result was worth the wait.",
    projectName: "Urban Kitchen Studio",
  },
  {
    id: "r4",
    reviewerName: "Marco Rossi",
    reviewerAvatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
    reviewerLocation: "Milan, Italy",
    rating: 5,
    date: "3 months ago",
    comment:
      "The kitchen studio exceeded all our expectations. Every detail was thoughtfully considered, from the recycled glass countertops to the integrated herb garden. A truly functional work of art.",
    projectName: "Urban Kitchen Studio",
  },
  {
    id: "r5",
    reviewerName: "Anna Kowalski",
    reviewerAvatar:
      "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=100&q=80",
    reviewerLocation: "Warsaw, Poland",
    rating: 5,
    date: "4 months ago",
    comment:
      "My studio loft transformation was handled with incredible creativity and professionalism. The flexible partition system was a brilliant solution that perfectly balances my work and living needs.",
    projectName: "Artist Studio Loft",
  },
];

export const RATING_BREAKDOWN = [
  { stars: 5, count: 98 },
  { stars: 4, count: 21 },
  { stars: 3, count: 5 },
  { stars: 2, count: 2 },
  { stars: 1, count: 1 },
];
