import { MapPin, Phone, VideoCamera } from "@/icons/phosphor";

import type { ConsultationTypeOption } from "@/modules/consultationBooking/types";

export const CONSULTATION_TYPE_OPTIONS: ConsultationTypeOption[] = [
  {
    id: "phone",
    title: "Phone consultation",
    description: "Quick discovery and initial design brief",
    priceLabel: "$50",
    durationLabel: "30 minutes",
    priceValue: 50,
  },
  {
    id: "video",
    title: "Video consultation",
    description: "Face-to-face visual planning and mood boards",
    priceLabel: "$120",
    durationLabel: "45 minutes",
    priceValue: 120,
  },
  {
    id: "in-person",
    title: "In-person visit",
    description: "Comprehensive site measurement and analysis",
    priceLabel: "$200",
    durationLabel: "60 minutes",
    priceValue: 200,
  },
];

export const CONSULTATION_TYPE_ICONS = {
  phone: Phone,
  video: VideoCamera,
  "in-person": MapPin,
} as const;

export const DEFAULT_TIME_SLOTS = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "2:00 PM",
  "3:30 PM",
  "4:00 PM",
];

export const SERVICE_CHARGE = 10;

export const CONSULTATION_BOOKING_TOTAL_STEPS = 3;
