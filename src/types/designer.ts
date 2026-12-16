export interface DesignerProfile {
  id: string;
  name: string;
  studioName: string;
  avatarUrl: string;
  coverImageUrl: string;
  specialty: string;
  location: string;
  rating: number;
  reviewCount: number;
  projectCount: number;
  yearsFounded: number;
  bio: string;
  services: string[];
  specialties: string[];
  isVerified: boolean;
  projectImages: string[];
}

export interface PortfolioProject {
  id: string;
  title: string;
  location: string;
  price: string;
  imageUrl: string;
  category: string;
  materials: string;
  style: string;
  description: string;
  images: string[];
  duration: string;
  budget: string;
  year: number;
  client: string;
  challenges: string;
  solution: string;
}

export interface Review {
  id: string;
  reviewerName: string;
  reviewerAvatar: string;
  reviewerLocation: string;
  rating: number;
  date: string;
  comment: string;
  projectName: string;
}
