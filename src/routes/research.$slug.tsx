import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowUpRight } from "lucide-react";
import { PageIntro, LoadError, MissingPage } from "@/components/site";
import { researchQuery } from "@/lib/queries";
import { jsonLdScript, pageHead, siteUrl } from "@/lib/content";
// Earlier research addresses forward to the thematic area that now covers them.
const movedSlugs: Record<string, string> = {
  "trustworthy-ai": "artificial-intelligence",
  "next-generation-networks": "telecommunications-digital-infrastructure",
  "sensing-energy-security": "electronics-embedded-systems",
  "digital-twins": "telecommunications-digital-infrastructure",
  "electronics-telecommunications": "electronics-embedded-systems",
  "digital-transformation": "telecommunications-digital-infrastructure",
  "advanced-computing": "engineering-advanced-technology",
};
export const Route = createFileRoute("/research/$slug")({
  loader: async ({ context, params }) => {
    const moved = movedSlugs[params.slug];
    if (moved) throw redirect({ to: "/research/$slug", params: { slug: moved }, statusCode: 301 });
    const data = await context.queryClient.ensureQueryData(researchQuery());
    const item = data.find((r) => r.slug === params.slug);
    if (!item) throw notFound();
    return item;
  },
  head: ({ loaderData, params }) => {
    const head = pageHead(
      loaderData?.title ?? "Research and Innovation",
      loaderData?.summary ?? "Explore the ASSET VIZION ALLIANCE thematic areas.",
      !loaderData,
      `/research/${params.slug}`,
    );
    if (!loaderData) return head;
    const url = `${siteUrl}/research/${params.slug}`;
    return {
      ...head,
      scripts: [
        ...head.scripts,
        jsonLdScript({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "@id": `${url}#breadcrumb`,
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Research and Innovation",
              item: `${siteUrl}/research`,
            },
            { "@type": "ListItem", position: 2, name: loaderData.title, item: url },
          ],
        }),
      ],
    };
  },
  component: ResearchDetail,
  errorComponent: LoadError,
  notFoundComponent: MissingPage,
});
function ResearchDetail() {
  const { slug } = Route.useParams();
  const { data } = useSuspenseQuery(researchQuery());
  const r = data.find((item) => item.slug === slug);
  if (!r) return <MissingPage />;
  return (
    <>
      <PageIntro label="Planned focus area" title={r.title} description={r.summary} />
      <section className="container section research-detail">
        <div className="prose">
          <h2>Overview</h2>
          <p>{r.overview}</p>
          <h2>Themes</h2>
          <div className="theme-chips">
            {r.themes.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <h2>Key challenges</h2>
          <p>{r.challenges}</p>
          <h2>Potential applications</h2>
          <p>{r.applications}</p>
        </div>
        <aside>
          <div className="info-card">
            <h3>Collaborate on this area</h3>
            <p>{r.collaboration}</p>
            <Link
              to="/contact"
              search={{ enquiry: "Research Collaboration" }}
              className="button"
              style={{ marginTop: 22 }}
            >
              Propose a collaboration <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="info-card">
            <h3>A planned focus area</h3>
            <p>
              This area is planned for development. It describes interests and opportunities, not
              completed work. Publications and projects will be shared when they exist.
            </p>
          </div>
          <Link to="/research" className="text-link">
            All thematic areas <ArrowUpRight size={16} />
          </Link>
        </aside>
      </section>
    </>
  );
}
