import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import {
  PageIntro,
  ResearchCards,
  MembershipCallout,
  LoadError,
  MissingPage,
} from "@/components/site";
import { researchQuery } from "@/lib/queries";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/research/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(researchQuery()),
  head: () =>
    pageHead(
      "Research & Innovation",
      "Explore six interconnected research areas, from trustworthy AI and 6G networks to digital twins, robotics, advanced computing and secure sensing.",
    ),
  component: ResearchPage,
  errorComponent: LoadError,
  notFoundComponent: MissingPage,
});
function ResearchPage() {
  const { data } = useSuspenseQuery(researchQuery());
  return (
    <>
      <PageIntro
        label="Research & Innovation"
        title="New questions. Shared possibilities."
        description="Our research agenda connects six complementary areas to explore intelligent, connected and resilient technologies. These are research priorities—not claims of completed projects."
      />
      <section className="container section">
        <ResearchCards items={data} />
        <div className="content-grid prose" style={{ marginTop: 60 }}>
          <div>
            <h2>Interdisciplinary by design</h2>
            <p>
              We aim to bring together different perspectives through collaborative research,
              knowledge exchange, publications and technology demonstrations.
            </p>
          </div>
          <div>
            <h2>Responsible by intention</h2>
            <p>
              Research excellence, integrity and real-world usefulness guide our approach. We
              welcome conversations about research questions, potential applications and future
              joint work.
            </p>
          </div>
        </div>
      </section>
      <MembershipCallout />
    </>
  );
}
