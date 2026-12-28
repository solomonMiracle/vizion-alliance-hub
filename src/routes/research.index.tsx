import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageIntro, ResearchCards, Eyebrow, LoadError, MissingPage } from "@/components/site";
import { researchQuery } from "@/lib/queries";
import { PublicationCatalogue } from "@/components/publications";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/research/")({
  loader: ({ context }) => context.queryClient.prefetchQuery(researchQuery()),
  head: () =>
    pageHead(
      "Research and Innovation",
      "Eight thematic areas, from artificial intelligence, robotics and telecommunications to health, sustainability and commercialisation, and how to propose a collaboration.",
      false,
      "/research",
    ),
  component: ResearchPage,
  errorComponent: LoadError,
  notFoundComponent: MissingPage,
});
function ResearchPage() {
  const research = useQuery({ ...researchQuery(), retry: false });
  const data = research.data ?? [];
  return (
    <>
      <PageIntro
        label="Research and Innovation"
        title="Research for a changing world."
        description="The Alliance organises its activities into the thematic areas below. Each describes research opportunities, potential technical applications and collaboration possibilities."
      />
      <section className="container section">
        <div className="section-heading"><div><Eyebrow>Research priorities</Eyebrow><h2>Eight thematic areas</h2><p>Explore the disciplines and collaboration opportunities that form the Alliance’s planned research agenda.</p></div><Link to="/research/publications" className="button light">Research publications</Link></div>
        <div className="legal-notice">
          <strong>Status of these areas.</strong> The Alliance is in its founding phase. Every area
          below is a planned focus area in which collaboration is being developed; none is yet an
          established programme of completed work. Established activities will be labelled as such
          when they exist.
        </div>
        {research.isPending ? (
          <p role="status">Loading research areas…</p>
        ) : research.isError ? (
          <p role="status">
            Research areas could not be refreshed.{" "}
            <button className="text-link" onClick={() => void research.refetch()}>
              Try again
            </button>
          </p>
        ) : data.length ? (
          <ResearchCards items={data} />
        ) : (
          <p>Research areas will appear as they are published.</p>
        )}
      </section>
      <PublicationCatalogue />
      <section className="mission-section">
        <div className="container section split">
          <div>
            <Eyebrow>Collaborate on Research and Innovation</Eyebrow>
            <h2>
              Collaborate with us to advance research, develop innovative technologies and address
              global challenges.
            </h2>
            <p>
              Researchers, innovators, companies and institutions are invited to propose
              collaborative opportunities in any of these areas, whether a joint study, a technical
              development project, a pilot or a shared challenge.
            </p>
            <div className="hero-actions">
              <Link
                to="/contact"
                search={{ enquiry: "Research Collaboration" }}
                className="button orange"
              >
                Propose a collaboration <ArrowUpRight size={17} />
              </Link>
              <Link to="/network" className="button light">
                Institutional partnerships <ArrowRight size={17} />
              </Link>
            </div>
          </div>
          <div className="prose">
            <h3>Multidisciplinary by design</h3>
            <p>
              Many of the most useful questions sit between disciplines. We encourage proposals that
              combine academic research with engineering and practical experience.
            </p>
            <h3>Responsible by intention</h3>
            <p>
              Research quality, integrity and sustainable, responsible technological development
              guide the Alliance's approach.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
