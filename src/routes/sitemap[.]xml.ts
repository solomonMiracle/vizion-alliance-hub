import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { publicClient } = await import("@/lib/cloud.server");
        const db = publicClient();
        const [{ data, error }, articles] = await Promise.all([
          db.from("research_content").select("slug").eq("published", true),
          db.from("articles").select("slug").eq("published", true).limit(500),
        ]);
        if (error || articles.error) return new Response("Sitemap unavailable", { status: 503 });
        const origin = new URL(request.url).origin;
        const paths = [
          "/",
          "/about",
          "/research",
          "/governance",
          "/programmes",
          "/network",
          "/affiliated-members",
          "/membership",
          "/news",
          "/contact",
          "/privacy",
          ...(data ?? []).map((r) => `/research/${encodeURIComponent(r.slug)}`),
          ...(articles.data ?? []).map((a) => `/news/${encodeURIComponent(a.slug)}`),
        ];
        const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((p) => `<url><loc>${origin.replace(/&/g, "&amp;")}${p}</loc></url>`).join("")}</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml" } });
      },
    },
  },
});
