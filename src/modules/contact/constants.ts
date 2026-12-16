export const CONTACT_HERO = {
  title: "Connection Hub",
  description:
    "We welcome inquiries regarding editorial features, prospective projects, and collaborative ventures. Our studio operates with meticulous attention to detail and intentionality.",
} as const;

export const CONTACT_STUDIO = {
  number: "01",
  title: "The Studio",
  headquarters: {
    label: "HEADQUARTERS",
    lines: ["142 Design District Ave.", "Suite 400", "Copenhagen, DK 1050"],
  },
  officeHours: {
    label: "OFFICE HOURS",
    items: ["Mon–Thu: 09:00 – 17:00", "Fri: 09:00 – 14:00", "Sat–Sun: Closed"],
  },
  mapImageSrc: "/contact/studio-map.png",
} as const;

export const CONTACT_NETWORK = {
  number: "02",
  title: "The Network",
  directLines: {
    label: "DIRECT LINES",
    items: [
      {
        label: "New Projects",
        value: "inquiries@interiastudio.com",
        href: "mailto:inquiries@interiastudio.com",
      },
      {
        label: "Press & Media",
        value: "press@interiastudio.com",
        href: "mailto:press@interiastudio.com",
      },
      {
        label: "Telephone",
        value: "+45 33 12 34 56",
        href: "tel:+4533123456",
      },
    ],
  },
  socialChannels: {
    label: "SOCIAL CHANNELS",
    items: [
      { label: "Instagram", href: "https://instagram.com" },
      { label: "LinkedIn", href: "https://linkedin.com" },
      { label: "Pinterest", href: "https://pinterest.com" },
    ],
  },
} as const;

export const CONTACT_DIALOGUE = {
  number: "03",
  title: "The Dialogue",
} as const;

export const CONTACT_INQUIRY_TYPES = [
  "New Project",
  "Press & Media",
  "General Inquiry",
] as const;
