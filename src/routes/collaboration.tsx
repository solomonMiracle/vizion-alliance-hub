import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/site";
import { EnquiryForm } from "@/components/forms";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/collaboration")({
  head: () =>
    pageHead(
      "Collaboration",
      "Explore research and institutional collaboration with VIZION Alliance across academia, industry and the public sector.",
    ),
  component: Collaboration,
});
function Collaboration() {
  return (
    <>
      <PageIntro
        label="Collaboration"
        title="Shared challenges. Stronger connections."
        description="Explore how your organisation or research group could help shape an interdisciplinary network for responsible technological progress."
      />
      <section className="container section form-layout">
        <div className="prose">
          <h2>From conversation to collaboration</h2>
          <p>
            We welcome discussions with universities, research groups, laboratories, technology
            companies, innovation hubs, industry organisations and public-sector institutions.
          </p>
          {[
            [
              "Research collaboration",
              "Identify shared questions and explore opportunities for interdisciplinary enquiry.",
            ],
            [
              "Knowledge exchange",
              "Discuss technical workshops, seminars and exchanges of expertise.",
            ],
            [
              "Industry–academia dialogue",
              "Bring practical challenges and scientific perspectives into the same conversation.",
            ],
            [
              "Emerging researcher development",
              "Explore ways to support early-career researchers and innovators.",
            ],
          ].map(([title, text]) => (
            <div className="info-card" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
          <p>
            These are potential collaboration opportunities, not currently operating programmes or
            confirmed partnerships. Tell us about your interests to begin a discussion.
          </p>
        </div>
        <EnquiryForm kind="Institutional partnership" />
      </section>
    </>
  );
}
