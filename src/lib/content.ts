import type { Database } from "@/integrations/supabase/types";
export type Research = Database["public"]["Tables"]["research_content"]["Row"];
export type Application = Database["public"]["Tables"]["membership_applications"]["Row"];
export type Enquiry = Database["public"]["Tables"]["enquiries"]["Row"];
export const categories = [
  "Academic and Research",
  "Professional and Technical",
  "Institutional",
  "Industry and Corporate",
  "Innovation and Entrepreneurial",
  "Early-Career Researchers",
] as const;
export const enquiryKinds = [
  "General",
  "Membership",
  "Research collaboration",
  "Institutional partnership",
  "Media",
] as const;
export function pageHead(title: string, description: string, privatePage = false) {
  const fullTitle = `${title} | VIZION Alliance`;
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(privatePage ? [{ name: "robots", content: "noindex, nofollow" }] : []),
    ],
  };
}
