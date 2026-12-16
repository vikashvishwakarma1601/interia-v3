import type { ConsultationPaymentMethod } from "@/modules/consultationBooking/components/consultation-booking";

export type { ConsultationPaymentMethod };

export interface ConsultationTypeOption {
  id: string;
  title: string;
  description: string;
  priceLabel: string;
  durationLabel: string;
  /** Price as number for totals (USD). */
  priceValue: number;
}
