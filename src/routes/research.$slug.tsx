import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowUpRight } from "lucide-react";
import { PageIntro, LoadError, MissingPage } from "@/components/site";
import { researchQuery } from "@/lib/queries";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/research/$slug")({
  loader: async ({ context, params }) => {
    const data = await context.queryClient.ensureQueryData(researchQuery());
    const item = data.find((r) => r.slug === params.slug);
    if (!item) throw notFound();
    return item;
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData?.title ?? "Research",
      loaderData?.summary ?? "Explore the VIZION Alliance research agenda.",
    ),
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
      <PageIntro label="Research area" title={r.title} description={r.summary} />
      <section className="container section research-detail">
        <div className="prose">
          <h2>Research overview</h2>
          <p>{r.overview}</p>
          <h2>Research themes</h2>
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
            <h3>Explore collaboration</h3>
            <p>{r.collaboration}</p>
            <Link to="/collaboration" className="button" style={{ marginTop: 22 }}>
              Connect with us <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="info-card">
            <h3>A developing research agenda</h3>
            <p>
              These themes describe areas of interest and future collaboration. Publications and
              initiatives will be shared when verified material is available.
            </p>
          </div>
          <Link to="/research" className="text-link">
            All research areas <ArrowUpRight size={16} />
          </Link>
        </aside>
      </section>
    </>
  );
}
