import { describe, it, expect } from "vitest";
import {
  applicationSchema,
  applicationInsert,
  enquirySchema,
  reviewSchema,
} from "@/lib/validation";
const application = {
  full_name: "Test Researcher",
  email: "researcher@example.org",
  organisation: "Test Institution",
  professional_role: "Researcher",
  country: "United Kingdom",
  expertise: "Trustworthy AI",
  category: "Academic and Research" as const,
  statement: "I would like to explore responsible AI research.",
  profile_url: "",
  consent: true as const,
  website: "",
};
describe("Founding-stage submission rules", () => {
  it("does not allow an applicant to supply a review status or roles", () => {
    const result = applicationInsert(
      applicationSchema.parse({ ...application, status: "approved", role: "admin" }),
    );
    expect(result).not.toHaveProperty("status");
    expect(result).not.toHaveProperty("role");
    expect(result).not.toHaveProperty("internal_notes");
  });
  it("requires acknowledgement of privacy information", () => {
    expect(applicationSchema.safeParse({ ...application, consent: false }).success).toBe(false);
  });
  it("rejects an invalid professional email", () => {
    expect(applicationSchema.safeParse({ ...application, email: "not-an-email" }).success).toBe(
      false,
    );
  });
  it("rejects short interest statements", () => {
    expect(applicationSchema.safeParse({ ...application, statement: "short" }).success).toBe(false);
  });
  it("rejects a filled spam honeypot", () => {
    expect(
      applicationSchema.safeParse({ ...application, website: "https://spam.example" }).success,
    ).toBe(false);
  });
  it("allows only http and https professional profile links", () => {
    expect(
      applicationSchema.safeParse({ ...application, profile_url: "javascript:alert(1)" }).success,
    ).toBe(false);
  });
  it("rejects enquiries without meaningful messages", () => {
    expect(
      enquirySchema.safeParse({
        full_name: "Test",
        email: "test@example.org",
        organisation: "",
        kind: "General",
        message: "short",
        consent: true,
        website: "",
      }).success,
    ).toBe(false);
  });
  it("allows a review decision but never accepts account creation fields", () => {
    const result = reviewSchema.parse({
      id: "00000000-0000-4000-8000-000000000001",
      status: "approved",
      internal_notes: "Reviewed",
      create_account: true,
    });
    expect(result.status).toBe("approved");
    expect(result).not.toHaveProperty("create_account");
  });
});
