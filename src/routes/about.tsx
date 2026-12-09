import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { PageIntro, Eyebrow, MembershipCallout, LoadError, MissingPage } from "@/components/site";
import { organisationQuery } from "@/lib/queries";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/about")({
  loader: ({ context }) => context.queryClient.ensureQueryData(organisationQuery()),
  head: () =>
    pageHead(
      "About & Governance",
      "Discover the mission, vision, values and founding-stage governance of VIZION Alliance, coordinated by VizionMinds Ltd.",
    ),
  component: About,
  errorComponent: LoadError,
  notFoundComponent: MissingPage,
});
function About() {
  const { data } = useSuspenseQuery(organisationQuery());
  return (
    <>
      <PageIntro
        label="About Us"
        title="Connecting exceptional minds. Creating shared progress."
        description="VIZION Alliance is a founding-stage international research and innovation initiative, coordinated by VizionMinds Ltd, a UK-based deep technology and research company."
      />
      <section className="container section prose">
        <div className="content-grid">
          <div>
            <Eyebrow>Who we are</Eyebrow>
            <h2>A network built around possibility</h2>
            <p>
              We bring a collaborative vision to the intersection of academic research, engineering
              and emerging technology. Our ambition is to connect researchers, institutions and
              innovators around meaningful technological challenges.
            </p>
            <p>
              The alliance has its own research and community identity, distinct from its
              coordinating organisation. It is not a commercial technology consultancy or service
              provider.
            </p>
          </div>
          <div>
            <div className="info-card">
              <h3>Our mission</h3>
              <p>
                To enable meaningful collaboration across research, engineering and innovation
                communities, accelerating the development and responsible adoption of transformative
                technologies.
              </p>
            </div>
            <div className="info-card">
              <h3>Our vision</h3>
              <p>
                To become a globally recognised research and innovation alliance connecting
                exceptional minds, institutions and industries to shape the next generation of
                intelligent, connected and resilient technologies.
              </p>
            </div>
          </div>
        </div>
        <div style={{ marginTop: 55 }}>
          <Eyebrow>What guides us</Eyebrow>
          <h2>Shared values. Lasting foundations.</h2>
          <div className="value-grid">
            {[
              [
                "Research excellence",
                "Rigorous thinking and a commitment to meaningful scientific enquiry.",
              ],
              ["Trust & integrity", "Transparent communication and accurate, verifiable claims."],
              [
                "Collaboration",
                "Different disciplines and perspectives working towards shared goals.",
              ],
              [
                "Responsible innovation",
                "Considering the societal implications of emerging technologies.",
              ],
              [
                "Inclusivity & exchange",
                "Welcoming diverse expertise and global knowledge exchange.",
              ],
              ["Real-world impact", "Connecting research questions with practical challenges."],
            ].map(([title, text]) => (
              <div className="info-card" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="content-grid" style={{ marginTop: 45 }}>
          <div>
            <h2>Our approach</h2>
            <p>
              We aim to support interdisciplinary research, knowledge exchange and industry–academia
              dialogue. Opportunities will develop with the interests and expertise of the founding
              community.
            </p>
          </div>
          <div>
            <h2>Leadership & governance</h2>
            <p>
              VizionMinds Ltd coordinates the founding-stage initiative. Leadership appointments and
              governance arrangements will be published as they are confirmed. No external
              institutional partnership is implied.
            </p>
          </div>
        </div>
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
      </section>
      <MembershipCallout />
    </>
  );
}
