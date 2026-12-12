import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import {
  AssetLogo,
  PageIntro,
  Eyebrow,
  MembershipCallout,
  LoadError,
  MissingPage,
} from "@/components/site";
import { organisationQuery } from "@/lib/queries";
import {
  founder,
  chairName,
  governanceBodies,
  organisation,
  pageHead,
  publishedCoFounders,
} from "@/lib/content";
export const Route = createFileRoute("/governance")({
  loader: ({ context }) => context.queryClient.ensureQueryData(organisationQuery()),
  head: () =>
    pageHead(
      "Governance and Leadership",
      "The proposed founding governance model of ASSET VIZION ALLIANCE: the Founder and Global Coordinator, three leadership bodies, the Global Steering Committee and the Secretariat.",
      false,
      "/governance",
    ),
  component: Governance,
  errorComponent: LoadError,
  notFoundComponent: MissingPage,
});
const founderDuties = [
  "Protecting the founding mission and identity.",
  "Providing strategic direction.",
  "Coordinating the principal leadership bodies.",
  "Convening the Global Steering Committee.",
  "Supporting institutional partnerships.",
  "Coordinating international development.",
  "Encouraging research and innovation programmes.",
];
const secretariatDuties = [
  "Administration.",
  "Membership coordination.",
  "Institutional partnerships.",
  "Communications.",
  "Programmes and events.",
  "Documentation and reporting.",
];
const committee = [
  "Founder and Global Coordinator",
  "Chair, Academic Council",
  "Chair, Technical and Innovation Board",
  "Chair, International Advisory Board",
];
function Governance() {
  const { data } = useSuspenseQuery(organisationQuery());
  return (
    <>
      <PageIntro
        label="Governance and Leadership"
        title="Three principal leadership bodies, equal in standing."
        description="The governance structure consists of three principal leadership bodies, supported by a Global Steering Committee and a Global Executive Secretariat. Appointments are in progress."
      />
      <section className="container section">
        <Eyebrow>Organisational structure</Eyebrow>
        <h2>How the Alliance is organised</h2>
        <div className="org-chart" role="group" aria-label="Organisational structure diagram">
          <div className="org-node lead">
            <small>Founding leadership</small>
            <strong>Founder and Global Coordinator</strong>
            <span>{founder.name}</span>
          </div>
          <div className="org-link" aria-hidden="true" />
          <div className="org-bodies">
            {governanceBodies.map((b) => (
              <div className="org-node body" key={b.name}>
                <small>Principal leadership body</small>
                <strong>{b.name}</strong>
                <span>Chair: {chairName(b.chair)}</span>
              </div>
            ))}
          </div>
          <div className="org-link" aria-hidden="true" />
          <div className="org-pair">
            <div className="org-node">
              <small>Strategic coordination</small>
              <strong>Global Steering Committee</strong>
              <span>The Founder and Global Coordinator with the three Chairs</span>
            </div>
            <div className="org-node">
              <small>Administration and operations</small>
              <strong>Global Executive Secretariat</strong>
              <span>Supports every body and the membership</span>
            </div>
          </div>
          <div className="org-link" aria-hidden="true" />
          <div className="org-node wide network">
            <small>The wider network</small>
            <strong>International Membership and Institutional Network</strong>
            <span>Individuals, institutions, companies and partner organisations</span>
          </div>
        </div>
        <p className="org-caption">
          The Academic Council, the Technical and Innovation Board and the International Advisory
          Board are complementary bodies of equal standing.
        </p>
      </section>

      <section className="mission-section">
        <div className="container section prose">
          <div className="content-grid">
            <div>
              <Eyebrow>A. Founder and Global Coordinator</Eyebrow>
              <h2>{founder.name}</h2>
              <p>
                The Founder and Global Coordinator provides founding leadership, strategic direction
                and overall coordination.
              </p>
              {publishedCoFounders.length > 0 && (
                <>
                  <h3>Co-founders</h3>
                  <ul>
                    {publishedCoFounders.map((c) => (
                      <li key={c.name}>
                        {c.name}, {c.role}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
            <div>
              <h3>Responsibilities</h3>
              <ul>
                {founderDuties.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="container section">
        <Eyebrow>B, C and D. Principal leadership bodies</Eyebrow>
        <h2>Three complementary and equally respected bodies</h2>
        <div className="body-grid detailed">
          {governanceBodies.map((b) => (
            <article className="body-card" key={b.name}>
              <h3>{b.name}</h3>
              <span className="pending">
                {b.chairTitle}: {chairName(b.chair)}
              </span>
              <h4>Purpose</h4>
              <p>{b.purpose}</p>
              <h4>Responsibilities</h4>
              <ul>
                {b.responsibilities.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
              <h4>Membership</h4>
              <p>{b.membership}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mission-section">
        <div className="container section prose">
          <div className="content-grid">
            <div>
              <Eyebrow>E. Global Steering Committee</Eyebrow>
              <h2>Coordinating strategic priorities</h2>
              <p>
                The Committee coordinates the strategic direction and activities of the three
                principal leadership bodies.
              </p>
              <h3>Composition</h3>
              <ul>
                {committee.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <div>
              <Eyebrow>F. Global Executive Secretariat</Eyebrow>
              <h2>Administrative and operational support</h2>
              <p>The Secretariat is responsible for:</p>
              <ul>
                {secretariatDuties.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="container section prose">
        {data.leadership.length > 0 && (
          <div style={{ marginBottom: 45 }}>
            <Eyebrow>Appointments</Eyebrow>
            <h2>Published appointments</h2>
            {data.leadership.map((l) => (
              <div className="info-card" key={l.id}>
                <h3>
                  {l.name || "Vacant position"}{" "}
                  <span className="status-badge">{l.appointment_status}</span>
                </h3>
                <p>
                  {l.role_title}
                  {l.affiliation ? ` · ${l.affiliation}` : ""}
                </p>
                <p>{l.biography}</p>
                {l.expertise && <p>Expertise: {l.expertise}</p>}
              </div>
            ))}
          </div>
        )}
        <div className="content-grid">
          <div>
            <Eyebrow>Appointments</Eyebrow>
            <h2>How appointments are published</h2>
            <p>
              Appointments are in progress. Positions that have not been formally appointed are
              shown as "To be announced". Names, biographies and photographs are published only
              after an appointment is confirmed and the person has authorised publication.
            </p>
          </div>
          <div>
            <Eyebrow>Governance and legal information</Eyebrow>
            <h2 id="legal">Legal status during the founding phase</h2>
            <p>
              ASSET VIZION ALLIANCE is not a separately incorporated organisation. Its founding host
              organisation, {organisation.company} (registered in England and Wales, Company No.{" "}
              {organisation.companyNumber}), provides administrative and operational support and is
              the data controller for information submitted through this website. The Alliance keeps
              an identity distinct from the host company's products, services and commercial
              activities.
            </p>
            <p>
              ASSET VIZION ALLIANCE is the proposed public name of the Alliance. The name does not
              by itself indicate ownership, funding, endorsement or legal control by any other
              organisation. Institutional relationships will be described here once they have been
              formally agreed.
            </p>
            <AssetLogo />
            <p className="org-caption">
              The logo of ASSET (Adaptive and Sustainable Science, Engineering and Technology) is
              shown with permission.
            </p>
          </div>
        </div>
      </section>
      <MembershipCallout />
    </>
  );
}
