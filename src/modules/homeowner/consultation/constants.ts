export type ConsultationCardVariant = "confirmed" | "rescheduled" | "completed";

export interface HomeownerConsultationItem {
  id: string;
  designerName: string;
  designerTitle: string;
  designerAvatar: string;
  variant: ConsultationCardVariant;
  dateLabel: string;
  timeLabel: string;
  modeLabel: string;
}

/** Matches [Figma Homeowner: Consultation](https://www.figma.com/design/IXMRZNGr8ytz3L2AuWYu9i/Interia?node-id=72-4573) sample rows. */
export const HOMEOWNER_CONSULTATIONS: HomeownerConsultationItem[] = [
  {
    id: "c1",
    designerName: "Julianne Vance",
    designerTitle: "Principal Architect, Vance & Co.",
    designerAvatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=160&h=160&fit=crop&q=80",
    variant: "confirmed",
    dateLabel: "Oct 24, 2023",
    timeLabel: "10:30 AM",
    modeLabel: "Video Call",
  },
  {
    id: "c2",
    designerName: "Marcus Thorne",
    designerTitle: "Sustainable Lighting Specialist",
    designerAvatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=160&h=160&fit=crop&q=80",
    variant: "rescheduled",
    dateLabel: "Oct 28, 2023",
    timeLabel: "2:00 PM",
    modeLabel: "Phone Call",
  },
  {
    id: "c3",
    designerName: "Evelyn Shaw",
    designerTitle: "Color Consultant",
    designerAvatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=160&h=160&fit=crop&q=80",
    variant: "completed",
    dateLabel: "Oct 28, 2023",
    timeLabel: "2:00 PM",
    modeLabel: "Phone Call",
  },
  {
    id: "c4",
    designerName: "Evelyn Shaw",
    designerTitle: "Color Consultant",
    designerAvatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=160&h=160&fit=crop&q=80",
    variant: "completed",
    dateLabel: "Oct 28, 2023",
    timeLabel: "2:00 PM",
    modeLabel: "Phone Call",
  },
];

/** Calendar month shown in the widget (matches Figma “October 2023”). */
export const CONSULTATION_CALENDAR_MONTH = new Date(2023, 9, 1);

/** Day highlighted as the active consultation (Julianne’s meeting). */
export const CONSULTATION_CALENDAR_SELECTED_DAY = 24;

/** Pro tip references the confirmed card designer. */
export const CONSULTATION_PRO_TIP = {
  designerFirstName: "Julianne",
} as const;
