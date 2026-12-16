/**
 * Figma screen names (progress line: “Step n of 3: …”).
 * @see frames Select Consultation Type, Choose Date & Time, Payment & Confirmation
 */
export const CONSULTATION_SCREEN_PHASES = [
  "Select Consultation Type",
  "Choose Date & Time",
  "Payment & Confirmation",
] as const;

export type ConsultationScreenPhase =
  (typeof CONSULTATION_SCREEN_PHASES)[number];

export function getConsultationPhaseLabel(step: number): string {
  return CONSULTATION_SCREEN_PHASES[step - 1] ?? CONSULTATION_SCREEN_PHASES[0];
}
