export const TERMS_HERO = {
  title: "Terms of Service",
  lastUpdated: "LAST UPDATED: OCTOBER 24, 2023",
} as const;

export const TERMS_TOC = [
  { label: "01. Introduction", href: "#introduction" },
  { label: "02. User Accounts", href: "#user-accounts" },
  { label: "03. Project Bidding Rules", href: "#project-bidding-rules" },
  { label: "04. Fees & Payments", href: "#fees-payments" },
  { label: "05. Governing Law", href: "#governing-law" },
] as const;

export const TERMS_SECTIONS = [
  {
    id: "introduction",
    number: "01",
    title: "Introduction",
    paragraphs: [
      'Welcome to Interia. These Terms of Service ("Terms") govern your use of the Interia website and services. By accessing or using our platform, you agree to be bound by these Terms and our Privacy Policy.',
      "If you are using Interia on behalf of a business or organization, you represent that you have authority to bind that entity to these Terms. Please read these Terms carefully before using our services.",
    ],
  },
  {
    id: "user-accounts",
    number: "02",
    title: "User Accounts",
    paragraphs: [
      "To access certain features of Interia, you must register for an account. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.",
      "You agree to provide accurate, current, and complete information during the registration process and to update such information to keep it accurate, current, and complete. We reserve the right to suspend or terminate your account if any information provided proves to be inaccurate, not current, or incomplete.",
    ],
  },
  {
    id: "project-bidding-rules",
    number: "03",
    title: "Project Bidding Rules",
    intro:
      "Interior designers using Interia to bid on client projects must adhere to the following rules:",
    listItems: [
      "All bids must represent genuine intent to complete the project as described, within the stated budget and timeline.",
      "Designers must not engage in bid manipulation, including submitting artificially low bids with the intent to increase the price later (bait-and-switch).",
      "Communication regarding projects must remain on the Interia platform until a contract is finalized.",
    ],
  },
  {
    id: "fees-payments",
    number: "04",
    title: "Fees & Payments",
    paragraphs: [
      "Interia charges a service fee for successful project matches. The specific fee structure is detailed on our Pricing page and may be updated from time to time.",
      "All payments for design services must be processed securely through our platform. Attempting to circumvent the platform to avoid fees is a violation of these Terms and will result in immediate account termination.",
    ],
  },
  {
    id: "governing-law",
    number: "05",
    title: "Governing Law",
    paragraphs: [
      "These Terms shall be governed by and construed in accordance with the laws of the State of California, without regard to its conflict of law provisions. Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights.",
    ],
  },
] as const;

export const TERMS_FOOTER = {
  logoMarkSrc: "/privacy/interia-mark.svg",
  links: [
    { label: "Terms of Service", href: "/terms-of-service" },
    { label: "Contact", href: "/contact-support" },
  ],
  copyright: "© 2024 Interia",
} as const;
