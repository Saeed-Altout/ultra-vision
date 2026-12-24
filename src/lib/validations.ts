import { z } from "zod";

/**
 * Shared zod schemas — used on the client (react-hook-form) AND re-validated
 * on the server (server actions). Error messages are i18n keys resolved by the
 * form components via `Forms.errors.<key>`.
 */

const phoneRegex = /^[+()\d\s-]{7,20}$/;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "name").max(80, "name"),
  email: z.email("email"),
  phone: z.string().trim().regex(phoneRegex, "phone"),
  subject: z.enum(["sales", "service", "training", "other"], "required"),
  message: z.string().trim().min(10, "message").max(2000, "message"),
  consent: z.literal(true, "consent"),
  /** Honeypot — must stay empty. */
  website: z.string().max(0).optional(),
});
export type ContactInput = z.infer<typeof contactSchema>;

export const orgTypes = ["hospital", "center", "clinic", "university", "other"] as const;
export const specialties = [
  "obgyn",
  "radiology",
  "cardiology",
  "urology",
  "emergency",
  "msk",
  "general",
] as const;
export const requestTypes = ["demo", "quote", "both"] as const;
export const timelines = ["now", "quarter", "year", "exploring"] as const;

export const demoStep1 = z.object({
  organization: z.string().trim().min(2, "required").max(120, "required"),
  orgType: z.enum(orgTypes, "required"),
  city: z.string().trim().min(2, "required").max(60, "required"),
});

export const demoStep2 = z.object({
  specialty: z.enum(specialties, "required"),
  requestType: z.enum(requestTypes, "required"),
  timeline: z.enum(timelines, "required"),
  products: z.array(z.string()).max(20),
  message: z.string().trim().max(2000).optional(),
});

export const demoStep3 = z.object({
  name: z.string().trim().min(2, "name").max(80, "name"),
  email: z.email("email"),
  phone: z.string().trim().regex(phoneRegex, "phone"),
  consent: z.literal(true, "consent"),
  website: z.string().max(0).optional(),
});

export const demoSchema = demoStep1.extend(demoStep2.shape).extend(demoStep3.shape);
export type DemoInput = z.infer<typeof demoSchema>;

export const newsletterSchema = z.object({
  email: z.email("email"),
});
export type NewsletterInput = z.infer<typeof newsletterSchema>;
