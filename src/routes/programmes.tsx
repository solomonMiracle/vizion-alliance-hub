import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageIntro, StatusBadge, MembershipCallout } from "@/components/site";
import { pageHead, programmes } from "@/lib/content";
export const Route = createFileRoute("/programmes")({
  head: () =>
    pageHead(
      "Programmes and Initiatives",
      "The planned and developing programmes of ASSET VIZION ALLIANCE, each labelled with its actual status, with a route to express interest.",
      false,
      "/programmes",
    ),
  component: Programmes,
});
function Programmes() {
  return (
    <>
      <PageIntro
        label="Programmes and Initiatives"
        title="Programmes planned for the Alliance's founding phase."
        description="Every programme is labelled Proposed, In Development, Active or Completed according to its actual status. All six are currently proposals."
      />
      <section className="container section">
        <div className="programme-grid">
          {programmes.map((p) => (
            <article className="programme-card" key={p.name}>
              <StatusBadge>{p.status}</StatusBadge>
              <h2>{p.name}</h2>
              <p>{p.description}</p>
              <dl>
                <dt>Objectives</dt>
                <dd>{p.objectives}</dd>
                <dt>Intended participants</dt>
                <dd>{p.participants}</dd>
                <dt>Potential collaboration opportunities</dt>
                <dd>{p.opportunities}</dd>
              </dl>
              <Link
                to="/contact"
                search={{ enquiry: "Programmes and Initiatives" }}
                className="text-link"
              >
                Express interest <ArrowUpRight size={17} />
              </Link>
            </article>
          ))}
        </div>
        <p className="org-caption">
          A proposed programme has no confirmed dates, funding or participants. Its status will be
          updated here as it develops.
        </p>
      </section>
      <MembershipCallout />
    </>
  );
}
