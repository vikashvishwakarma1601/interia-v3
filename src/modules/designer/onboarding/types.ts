export interface DesignerOnboardingData {
  fullName: string;
  email: string;
  password: string;
  profilePhoto?: File;
  agreedToTerms: boolean;
  legalBusinessName: string;
  designerSpeciality: string;
  yearsOfExperience: string;
  businessWebsite: string;
  teamSize: string;
  annualProjects: string;
  portfolioProjects: PortfolioProject[];
  phoneNumber: string;
  phoneVerified: boolean;
  emailVerified: boolean;
  governmentId?: File;
  credentialType: string;
  licenseNumber: string;
  selectedPlan: "starter" | "pro" | "agency";
}

export interface PortfolioProject {
  id: string;
  name: string;
  category: string;
  description: string;
  images: File[];
  tags: string[];
  dateRange: string;
}

export const TOTAL_STEPS = 6;

export const INITIAL_ONBOARDING_DATA: DesignerOnboardingData = {
  fullName: "",
  email: "",
  password: "",
  agreedToTerms: false,
  legalBusinessName: "",
  designerSpeciality: "",
  yearsOfExperience: "",
  businessWebsite: "",
  teamSize: "",
  annualProjects: "",
  portfolioProjects: [],
  phoneNumber: "",
  phoneVerified: false,
  emailVerified: false,
  credentialType: "",
  licenseNumber: "",
  selectedPlan: "starter",
};

export interface StepProps {
  onNext: () => void;
  onBack?: () => void;
  onClose?: () => void;
}
