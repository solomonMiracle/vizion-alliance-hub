import { describe, it, expect } from "vitest";
import {
  applicationSchema,
  applicationInsert,
  enquirySchema,
  reviewSchema,
  partnershipSchema,
  partnershipInsert,
  articleSchema,
  affiliatedMemberSchema,
} from "@/lib/validation";
const application = {
  full_name: "Test Researcher",
  email: "researcher@example.org",
  organisation: "Test Institution",
  professional_role: "Researcher",
  country: "United Kingdom",
  expertise: "Trustworthy AI",
  category: "Research and Academic Members" as const,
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
        kind: "General Enquiries",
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
  it("accepts each of the seven proposed membership categories and no others", () => {
    for (const category of [
      "Individual Members",
      "Research and Academic Members",
      "Technical and Innovation Members",
      "Institutional Members",
      "Corporate and Industry Members",
      "Strategic Partners",
      "Honorary and Distinguished Members",
    ])
      expect(applicationSchema.safeParse({ ...application, category }).success).toBe(true);
    expect(applicationSchema.safeParse({ ...application, category: "Fellow" }).success).toBe(false);
  });
});
const partnership = {
  organisation_name: "Test University",
  organisation_type: "University or higher education institution" as const,
  country: "Ghana",
  website: "",
  contact_name: "Test Contact",
  email: "contact@example.org",
  collaboration_area: "Joint research" as const,
  description: "We would like to explore joint research in robotics.",
  consent: true as const,
  website_confirm: "",
};
describe("Partnership enquiry rules", () => {
  it("never lets an enquirer set a status, so an enquiry cannot establish a partnership", () => {
    const result = partnershipInsert(
      partnershipSchema.parse({ ...partnership, status: "closed", partner: true }),
    );
    expect(result).not.toHaveProperty("status");
    expect(result).not.toHaveProperty("partner");
    expect(result).not.toHaveProperty("website_confirm");
  });
  it("requires a professional email, a description and privacy acknowledgement", () => {
    expect(partnershipSchema.safeParse({ ...partnership, email: "nope" }).success).toBe(false);
    expect(partnershipSchema.safeParse({ ...partnership, description: "short" }).success).toBe(
      false,
    );
    expect(partnershipSchema.safeParse({ ...partnership, consent: false }).success).toBe(false);
  });
  it("rejects a filled spam trap and unsafe website links", () => {
    expect(partnershipSchema.safeParse({ ...partnership, website_confirm: "x" }).success).toBe(
      false,
    );
    expect(
      partnershipSchema.safeParse({ ...partnership, website: "javascript:alert(1)" }).success,
    ).toBe(false);
  });
});
describe("Article rules", () => {
  it("requires a named author and a clean link name", () => {
    const article = {
      slug: "alliance-launch",
      title: "Title",
      category: "Announcement",
      author_name: "Author",
      author_role: "",
      summary: "Summary",
      body: "Body",
      published: false,
      published_at: "2026-12-12",
    };
    expect(articleSchema.safeParse(article).success).toBe(true);
    expect(articleSchema.safeParse({ ...article, author_name: "" }).success).toBe(false);
    expect(articleSchema.safeParse({ ...article, slug: "Bad Slug" }).success).toBe(false);
  });
});

const affiliatedMember = {
  full_name: "Test Researcher",
  role_title: "Steering Committee member",
  organisation: "Test University",
  country: "UK",
  affiliation: "ASSET International Conference 2026",
  section: "asset_conference" as const,
  biography: "",
  photo_url: "",
  profile_url: "",
  source_url: "https://assetgrp.org/programme.pdf",
  published: true,
  sort_order: 1,
};
describe("Affiliated member rules", () => {
  it("accepts only the ASSET Conference or Alliance page sections", () => {
    expect(affiliatedMemberSchema.safeParse(affiliatedMember).success).toBe(true);
    expect(
      affiliatedMemberSchema.safeParse({ ...affiliatedMember, section: "alliance" }).success,
    ).toBe(true);
    expect(
      affiliatedMemberSchema.safeParse({ ...affiliatedMember, section: "other" }).success,
    ).toBe(false);
  });
  it("requires a name and a published role", () => {
    expect(affiliatedMemberSchema.safeParse({ ...affiliatedMember, full_name: "" }).success).toBe(
      false,
    );
    expect(affiliatedMemberSchema.safeParse({ ...affiliatedMember, role_title: "" }).success).toBe(
      false,
    );
  });
  it("rejects unsafe profile links and unapproved photograph locations", () => {
    expect(
      affiliatedMemberSchema.safeParse({
        ...affiliatedMember,
        profile_url: "javascript:alert(1)",
      }).success,
    ).toBe(false);
    expect(
      affiliatedMemberSchema.safeParse({
        ...affiliatedMember,
        photo_url: "file:///private/photo.jpg",
      }).success,
    ).toBe(false);
    expect(
      affiliatedMemberSchema.safeParse({
        ...affiliatedMember,
        photo_url: "/__l5e/assets-v1/example/photo.webp",
      }).success,
    ).toBe(true);
  });
});
