import { describe, expect, it } from "vitest";
import { pageHead, siteUrl } from "@/lib/content";

describe("Search metadata", () => {
  it("uses the public domain for canonical, social and structured page URLs", () => {
    const head = pageHead("Research and Innovation", "Research description", false, "/research");

    expect(head.links).toEqual([{ rel: "canonical", href: `${siteUrl}/research` }]);
    expect(head.meta).toContainEqual({ property: "og:url", content: `${siteUrl}/research` });
    expect(head.scripts).toHaveLength(1);

    const data = JSON.parse(head.scripts[0]!.children) as {
      "@graph": Array<Record<string, unknown>>;
    };
    expect(data["@graph"]).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ "@type": "Organization", url: siteUrl }),
        expect.objectContaining({ "@type": "WebSite", url: siteUrl }),
        expect.objectContaining({ "@type": "WebPage", url: `${siteUrl}/research` }),
      ]),
    );
  });

  it("does not publish structured page data for private pages", () => {
    const head = pageHead("Private administration", "Authorised administrators only.", true);

    expect(head.scripts).toEqual([]);
    expect(head.meta).toContainEqual({ name: "robots", content: "noindex, nofollow" });
  });

  it("escapes stored text so it cannot close a structured-data script", () => {
    const head = pageHead("</script><script>alert(1)</script>", "Description", false, "/");

    expect(head.scripts[0]?.children).not.toContain("</script>");
    expect(head.scripts[0]?.children).toContain("\\u003c/script>");
  });
});
