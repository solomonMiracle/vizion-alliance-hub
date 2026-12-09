import { z } from "zod";
import { categories, enquiryKinds } from "./content";
const name = z.string().trim().min(1, "Please enter your name.").max(100);
const email = z.string().trim().email("Enter a valid email address.").max(255);
const consent = z.literal(true, { error: "Please acknowledge the privacy information." });
export const applicationSchema = z.object({
  full_name: name,
  email,
  organisation: z.string().trim().min(1).max(200),
  professional_role: z.string().trim().min(1).max(200),
  country: z.string().trim().min(1).max(100),
  expertise: z.string().trim().min(1).max(500),
  category: z.enum(categories),
  statement: z.string().trim().min(20, "Please write at least 20 characters.").max(2000),
  profile_url: z.union([
    z.literal(""),
    z
      .string()
      .trim()
      .url()
      .max(500)
      .refine((v) => /^https?:\/\//.test(v), "Use an http or https URL."),
  ]),
  consent,
  website: z.string().max(0, "Submission could not be accepted."),
});
export const enquirySchema = z.object({
  full_name: name,
  email,
  organisation: z.string().trim().max(200),
  kind: z.enum(enquiryKinds),
  message: z.string().trim().min(20, "Please write at least 20 characters.").max(3000),
  consent,
  website: z.string().max(0, "Submission could not be accepted."),
});
export const reviewSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(["pending", "under_review", "approved", "declined"]),
  internal_notes: z.string().max(5000),
});
export const enquiryReviewSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(["new", "in_progress", "closed"]),
});
export const researchSchema = z.object({
  slug: z.string().min(1).max(100),
  title: z.string().trim().min(1).max(200),
  short_title: z.string().trim().min(1).max(100),
  summary: z.string().trim().min(1).max(2000),
  overview: z.string().trim().min(1).max(10000),
  themes: z.array(z.string().trim().min(1).max(200)).max(30),
  challenges: z.string().max(5000),
  applications: z.string().max(5000),
  collaboration: z.string().max(5000),
  published: z.boolean(),
  sort_order: z.number().int().min(1).max(5),
});
export const leadershipSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().trim().min(1).max(100),
  role_title: z.string().trim().min(1).max(200),
  biography: z.string().max(5000),
  affiliation: z.string().max(300),
  expertise: z.string().max(500),
  appointment_status: z.enum(["confirmed", "proposed", "vacant"]),
  published: z.boolean(),
});
export const settingsSchema = z.object({
  email: z.union([z.literal(""), email]),
  telephone: z.string().max(100),
  postal_address: z.string().max(1000),
  published: z.boolean(),
});
export function applicationInsert(input: z.infer<typeof applicationSchema>) {
  const { website, ...record } = applicationSchema.parse(input);
  return record;
}
