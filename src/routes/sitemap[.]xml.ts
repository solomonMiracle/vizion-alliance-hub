import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { publicClient } = await import("@/lib/cloud.server");
        const { data, error } = await publicClient()
          .from("research_content")
          .select("slug")
          .eq("published", true);
        if (error) return new Response("Sitemap unavailable", { status: 503 });
        const origin = new URL(request.url).origin;
        const paths = [
          "/",
          "/about",
          "/research",
          "/collaboration",
          "/membership",
          "/contact",
          "/privacy",
          ...(data ?? []).map((r) => `/research/${encodeURIComponent(r.slug)}`),
        ];
        const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((p) => `<url><loc>${origin.replace(/&/g, "&amp;")}${p}</loc></url>`).join("")}</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml" } });
      },
    },
  },
});
