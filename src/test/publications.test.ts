import { describe, expect, it } from "vitest";
import {
  doiUrl,
  publicationKey,
  publicationUrl,
  matchesPublication,
  publicationReferences,
  publicationSource,
  additionalPublications,
} from "@/lib/publications";
describe("Publication catalogue", () => {
  it("has unique reference keys and secure publisher links", () => {
    expect(publicationReferences).toHaveLength(28);
    expect(new Set(publicationReferences.map(publicationKey)).size).toBe(
      publicationReferences.length,
    );
    for (const p of publicationReferences) {
      if (p.doi) {
        expect(p.doi).toMatch(/^10\.\d+\//);
        expect(new URL(doiUrl(p.doi)).hostname).toBe("doi.org");
      }
      expect(new URL(publicationUrl(p)).protocol).toBe("https:");
      expect(new URL(p.source).protocol).toBe("https:");
    }
  });
  it("distinguishes preprints, author-listed books and conference programmes", () => {
    for (const status of ["Preprint", "Author-listed", "Programme listing"]) {
      expect(publicationReferences.some((p) => p.status === status)).toBe(true);
    }
    expect(publicationReferences.some((p) => p.isbn && p.type === "Book")).toBe(true);
    expect(publicationReferences.some((p) => p.authors.includes("Chidiogo Maduka"))).toBe(true);
  });
  it("matches author and topic without case sensitivity", () => {
    expect(
      matchesPublication("khatoon healthcare", ["SHAHEEN KHATOON", "Blockchain and healthcare"]),
    ).toBe(true);
    expect(matchesPublication("unknown", ["AI"])).toBe(false);
  });
  it("only turns a labelled HTTPS source into a link", () => {
    expect(publicationSource("Summary\n\nSource: https://doi.org/10.1000/test")).toBe(
      "https://doi.org/10.1000/test",
    );
    expect(publicationSource("Source: javascript:alert(1)")).toBeUndefined();
    expect(publicationSource("Source: https://user:pass@example.org")).toBeUndefined();
    expect(publicationSource("https://example.org")).toBeUndefined();
  });
  it("excludes duplicate titles and non-publication categories", () => {
    const base = {
      slug: "test",
      category: "Publication",
      author_name: "Author",
      author_role: "",
      summary: "Summary",
      published_at: "2026-01-01",
      title: "An original new paper",
    };
    expect(
      additionalPublications([
        base,
        { ...base, title: publicationReferences[0]!.title },
        { ...base, category: "Announcement" },
      ]),
    ).toEqual([base]);
  });
});
