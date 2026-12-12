import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, Eyebrow } from "@/components/site";
import { PartnershipForm } from "@/components/forms";
import { collaborationAreas, pageHead } from "@/lib/content";
import campusImage from "@/assets/vizion-campus.webp.asset.json";
export const Route = createFileRoute("/network")({
  head: () =>
    pageHead(
      "Global Network and Partnerships",
      "VIZION Alliance seeks relationships with universities, research institutes, companies, startups and innovators worldwide. Send a partnership enquiry.",
      false,
      "/network",
    ),
  component: NetworkPage,
});
const groups = [
  [
    "Universities and higher education institutions",
    "For academic collaboration, joint research and exchange.",
  ],
  [
    "Research institutes and laboratories",
    "For shared research agendas and access to complementary expertise.",
  ],
  ["Technology companies", "For applied research, technology development and industry challenges."],
  ["Engineering organisations", "For technical development, prototyping and engineering practice."],
  [
    "Startups and innovation businesses",
    "For early-stage innovation and routes from idea to product.",
  ],
  [
    "Independent researchers and innovators",
    "For individuals whose work sits outside large institutions.",
  ],
  [
    "Professional associations",
    "For professional development and links to practitioner communities.",
  ],
  [
    "International development and innovation organisations",
    "For projects that address development and global challenges.",
  ],
] as const;
function NetworkPage() {
  return (
    <>
      <PageIntro
        label="Global Network and Partnerships"
        title="Relationships across institutions, industries and borders."
        description="VIZION Alliance seeks to build a global network. The organisation types below are those we hope to work with; they are not a list of existing partners."
      />
      <section className="container section">
        <div className="split">
          <div>
            <Eyebrow>Our intended network</Eyebrow>
            <h2>Who we seek to build relationships with</h2>
            <p>
              We welcome interest from organisations in Europe, the UK, the Americas, Africa, Asia
              and beyond, and we especially encourage participation from research communities that
              are underrepresented internationally.
            </p>
            <p>
              Confirmed partners will be named here only once a relationship has been formally
              agreed and both sides have approved publication.
            </p>
          </div>
          <img
            className="feature-image"
            src={campusImage.url}
            alt="Illustrative university and innovation campus at dusk"
            width={1200}
            height={800}
          />
        </div>
        <div className="value-grid four" style={{ marginTop: 45 }}>
          {groups.map(([title, text]) => (
            <div className="info-card" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mission-section">
        <div className="container section form-layout">
          <div className="prose">
            <Eyebrow>Become a Partner</Eyebrow>
            <h2>Express your organisation's interest</h2>
            <p>Eligible organisations are invited to express interest in:</p>
            <ul>
              {collaborationAreas.map((a) => (
                <li key={a}>{a}.</li>
              ))}
            </ul>
            <div className="info-card" style={{ marginTop: 25 }}>
              <h3>What happens next</h3>
              <p>
                Your enquiry is stored securely and reviewed by the Alliance. Submitting an enquiry
                does not automatically establish a formal partnership; any partnership would be
                agreed separately in writing.
              </p>
            </div>
            <p>
              Please do not include confidential research or unpublished intellectual property in
              this first enquiry.
            </p>
          </div>
          <PartnershipForm />
        </div>
      </section>
    </>
  );
}
