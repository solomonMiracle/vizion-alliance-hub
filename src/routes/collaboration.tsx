import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/site";
import { EnquiryForm } from "@/components/forms";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/collaboration")({
  head: () =>
    pageHead(
      "Collaboration",
      "Explore potential cross-country research, innovation and institutional partnerships with VIZION Alliance across academia, industry and the public sector.",
    ),
  component: Collaboration,
});
function Collaboration() {
  return (
    <>
      <PageIntro
        label="Collaboration"
        title="Shared challenges. Stronger connections."
        description="We aim to bring researchers, universities, companies, manufacturers, research centres and institutions together across countries and continents."
      />
      <section className="container section form-layout">
        <div className="prose">
          <h2>From conversation to collaboration</h2>
          <p>
            We welcome discussions with universities, research groups, laboratories, technology
            companies, manufacturers, innovation hubs, industry organisations and public-sector
            institutions interested in international research, innovation and partnership.
          </p>
          {[
            [
              "Research collaboration",
              "Identify shared questions and explore opportunities for interdisciplinary and cross-country projects.",
            ],
            [
              "Knowledge exchange",
              "Discuss technical workshops, seminars and exchanges of expertise across institutions and regions.",
            ],
            [
              "Industry–academia dialogue",
              "Bring practical manufacturing and industry challenges into conversation with scientific perspectives.",
            ],
            [
              "International partnerships",
              "Explore potential collaborations across Europe, the UK, North and South America, Africa and beyond.",
            ],
            [
              "Emerging researcher development",
              "Explore ways to support early-career researchers and innovators worldwide.",
            ],
          ].map(([title, text]) => (
            <div className="info-card" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
          <p>
            We encourage participation from researchers and innovators worldwide, including Africa,
            South America and other underrepresented research communities.
          </p>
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
