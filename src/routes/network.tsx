import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageIntro, Eyebrow } from "@/components/site";
import { PartnershipForm } from "@/components/forms";
import { collaborationAreas, pageHead } from "@/lib/content";
import { conferencePhotos } from "@/components/visual-language";
export const Route = createFileRoute("/network")({
  head: () =>
    pageHead(
      "Global Network and Partnerships",
      "ASSET VIZION ALLIANCE seeks relationships with universities, research institutes, companies, startups and innovators worldwide. Send a partnership enquiry.",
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
  ["Independent researchers", "For individuals whose work sits outside large institutions."],
  [
    "Professional organisations",
    "For professional development and links to practitioner communities.",
  ],
  [
    "International development organisations",
    "For projects that address development and global challenges.",
  ],
] as const;
function NetworkPage() {
  return (
    <>
      <PageIntro
        label="Global Network and Partnerships"
        title="Connecting the world of research."
        description="ASSET VIZION ALLIANCE seeks to connect organisations worldwide. The organisation types below are those we hope to work with; they are not a list of existing partners."
      />
      <section className="container section">
        <div className="split">
          <div>
            <Eyebrow>Our intended network</Eyebrow>
            <h2>Who the Alliance seeks to connect</h2>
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
          <figure className="documentary-figure network-documentary">
            <div className="documentary-photo-frame"><img src={conferencePhotos.discussion.src} alt={conferencePhotos.discussion.alt} width={conferencePhotos.discussion.width} height={conferencePhotos.discussion.height} loading="lazy" decoding="async"/></div>
            <figcaption>{conferencePhotos.discussion.caption}</figcaption>
          </figure>
        </div>
        <div className="value-grid four" style={{ marginTop: 45 }}>
          {groups.map(([title, text]) => (
            <div className="info-card" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <div className="info-card" style={{ marginTop: 30 }}>
          <Eyebrow>Published affiliations</Eyebrow>
          <h2>ASSET International Conference</h2>
          <p>
            View the conference roles published in ASSET's official 2026 programme. Conference
            affiliations are listed separately from Alliance membership.
          </p>
          <Link to="/affiliated-members" className="button light">
            View affiliated members <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
      <section className="mission-section">
        <div className="container section form-layout">
          <div className="prose">
            <Eyebrow>Become an Institutional Partner</Eyebrow>
            <h2>Express your organisation's interest</h2>
            <p>Organisations are invited to express interest in:</p>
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
