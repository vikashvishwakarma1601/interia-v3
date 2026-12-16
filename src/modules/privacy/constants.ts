export const PRIVACY_HERO = {
  title: "Privacy Policy",
  lastUpdated: "LAST UPDATED: OCTOBER 24, 2023",
} as const;

export const PRIVACY_TOC = [
  { label: "01. Introduction", href: "#introduction" },
  { label: "02. Information We Collect", href: "#information-we-collect" },
  { label: "03. How We Use Information", href: "#how-we-use-information" },
] as const;

export const PRIVACY_SECTIONS = [
  {
    id: "introduction",
    number: "01",
    title: "Introduction",
    paragraphs: [
      "At Interia, we respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website (regardless of where you visit it from) and tell you about your privacy rights and how the law protects you.",
      "Please read this privacy policy carefully to understand our policies and practices regarding your information and how we will treat it. If you do not agree with our policies and practices, your choice is not to use our Website.",
    ],
  },
  {
    id: "information-we-collect",
    number: "02",
    title: "Information We Collect",
    intro:
      "We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:",
    subsections: [
      {
        title: "Identity Data",
        body: "Includes first name, maiden name, last name, username or similar identifier, marital status, title, date of birth and gender.",
      },
      {
        title: "Contact Data",
        body: "Includes billing address, delivery address, email address and telephone numbers.",
      },
      {
        title: "Technical Data",
        body: "Includes internet protocol (IP) address, your login data, browser type and version, time zone setting and location, browser plug-in types and versions, operating system and platform.",
      },
      {
        title: "Usage Data",
        body: "Includes information about how you use our website, products and services, including interior design preferences and saved projects.",
      },
    ],
  },
  {
    id: "how-we-use-information",
    number: "03",
    title: "How We Use Information",
    intro:
      "We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:",
    listItems: [
      "Where we need to perform the contract we are about to enter into or have entered into with you (e.g., connecting you with a designer).",
      "Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.",
      "Where we need to comply with a legal obligation.",
      "To personalize your experience and deliver content and product offerings relevant to your interests, including targeted offers and ads through our website, third-party sites, and via email.",
    ],
  },
] as const;

export const PRIVACY_FOOTER = {
  logoMarkSrc: "/privacy/interia-mark.svg",
  links: [
    { label: "Terms of Service", href: "/terms-of-service" },
    { label: "Contact", href: "/contact-support" },
  ],
  copyright: "© 2024 Interia",
} as const;
