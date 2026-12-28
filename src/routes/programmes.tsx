import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageIntro, StatusBadge, MembershipCallout } from "@/components/site";
import { pageHead, programmes } from "@/lib/content";
import { editorialImages } from "@/components/visual-language";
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
        title="Turning shared knowledge into action."
        description="Every programme is labelled Proposed, In Development, Active or Completed according to its actual status. All six are currently proposals."
      />
      <section className="container section">
        <div className="section-heading"><div><div className="eyebrow"><span/>Founding-stage programmes</div><h2>Six pathways to collaboration</h2><p>Explore the objectives, intended participants and collaboration opportunities of each proposed initiative.</p></div></div>
        <div className="programme-grid editorial-programme-grid">
          {programmes.map((p, i) => (
            <article className="programme-card editorial-programme-card" key={p.name}>
              <img className="programme-photo" src={[editorialImages.community,editorialImages.research,editorialImages.hero,editorialImages.campus,editorialImages.community,editorialImages.research][i%6]} alt="" loading="lazy" width={1672} height={941}/>
              <div className="programme-content">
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
              </div>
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
