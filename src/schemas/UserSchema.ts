import { z } from "zod";

/** Stub schemas for future user profile forms. */
export const userProfileSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
});

export type UserProfileInput = z.infer<typeof userProfileSchema>;
