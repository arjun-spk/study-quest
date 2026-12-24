import { z } from "zod";

export const ENQUIRY_DESTINATIONS = [
  "Australia",
  "New Zealand",
  "United Kingdom",
  "United States",
  "Europe — Germany",
  "Europe — France",
  "Europe — Finland",
  "Europe — Ireland",
  "Undecided / General Consultation",
] as const;

/**
 * Shared Zod Validation Schema for Appointment Enquiries (SRS FR-042 to FR-053).
 * Used identically on both client and server to prevent drift.
 */
export const appointmentEnquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Full name must be under 100 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(120, "Email address must be under 120 characters."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid contact number.")
    .max(25, "Contact number must be under 25 characters.")
    .regex(
      /^[0-9+\-\s()]+$/,
      "Contact number may only include digits, spaces, +, -, and parentheses."
    ),
  destination: z.enum(ENQUIRY_DESTINATIONS, {
    message: "Please select your preferred study destination.",
  }),
  preferredDateTime: z
    .string()
    .trim()
    .min(1, "Please select your preferred appointment date and time.")
    .refine((value) => {
      const parsed = new Date(value);
      return !Number.isNaN(parsed.getTime());
    }, "Please provide a valid date and time."),
  message: z
    .string()
    .trim()
    .max(1000, "Message must be 1,000 characters or fewer.")
    .optional()
    .default(""),
  /** Honeypot field — must remain empty for legitimate users. */
  website: z.string().max(0, "Spam detected.").optional().default(""),
});

export type AppointmentEnquiryInput = z.infer<typeof appointmentEnquirySchema>;
