import { createFileRoute } from "@tanstack/react-router";
import { Download, User, Microscope, Wrench, GraduationCap, Building2, Handshake, Award } from "lucide-react";
import { PageIntro, Eyebrow } from "@/components/site";
import { MembershipForm } from "@/components/forms";
import { membershipCategories, organisation, pageHead } from "@/lib/content";
export const Route = createFileRoute("/membership")({
  head: () =>
    pageHead(
      "Membership",
      "Seven proposed membership categories for individuals, researchers, innovators, institutions and industry. Apply to join ASSET VIZION ALLIANCE; applications are reviewed.",
      false,
      "/membership",
    ),
  component: Membership,
});
function Membership() {
  return (
    <>
      <PageIntro
        label="Membership"
        title="Find your place in the Alliance."
        description="Membership is intended for people and organisations who advance research, technology and innovation, in academia, industry or independent practice."
      />
      <section className="container section">
        <Eyebrow>Proposed membership categories</Eyebrow>
        <h2>Seven ways to belong</h2>
        <div className="category-grid">
          {membershipCategories.map((c, i) => { const Icon = [User,Microscope,Wrench,GraduationCap,Building2,Handshake,Award][i] ?? User; return (
            <div className="category-card" key={c.name}>
              <span className="category-icon"><Icon size={28} strokeWidth={1.5}/></span>
              <h3>{c.name}</h3>
              <p>
                <strong>Intended participants:</strong> {c.audience}
              </p>
              <p>
                <strong>Purpose:</strong> {c.purpose}
              </p>
            </div>
          );})}
        </div>
      </section>
      <section className="mission-section">
        <div className="container section form-layout">
          <div className="prose">
            <h2>Before you apply</h2>
            <p>
              These categories are proposals. Benefits, designations and detailed membership
              policies will be published only after they have been approved, so none are promised
              here.
            </p>
            <p>
              Organisations that join before 30 June 2027 will be recognised as Founding Members.
              Membership is currently free. Membership terms are set out in the ASSET VIZION
              ALLIANCE Charter.
            </p>
            {organisation.charterUrl && (
              <p>
                <a className="button" href={organisation.charterUrl}>
                  Download the Charter (PDF) <Download size={16} />
                </a>
              </p>
            )}
            <div className="info-card">
              <h3>How the process works</h3>
              <p>
                1. Submit your application.
                <br />
                2. The Alliance reviews alignment and eligibility.
                <br />
                3. A membership decision is made following review.
              </p>
            </div>
            <p>
              Submitting an application does not confer membership. Members are expected to act with
              integrity, respect diverse perspectives and contribute constructively.
            </p>
          </div>
          <MembershipForm />
        </div>
      </section>
    </>
  );
}
