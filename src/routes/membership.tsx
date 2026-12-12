import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/site";
import { MembershipForm } from "@/components/forms";
import { Download } from "lucide-react";
import { categories, organisation, pageHead } from "@/lib/content";
export const Route = createFileRoute("/membership")({
  head: () =>
    pageHead(
      "Membership",
      "Apply to join the VIZION Alliance founding community and explore international research collaboration. Applications are reviewed individually.",
    ),
  component: Membership,
});
function Membership() {
  return (
    <>
      <PageIntro
        label="Membership"
        title="Your expertise. Our shared future."
        description="Express your interest in an inclusive research community connecting disciplines, institutions, countries and continents. Applications are reviewed individually."
      />
      <section className="container section form-layout">
        <div className="prose">
          <h2>Find your place in the alliance</h2>
          <p>
            We welcome interest from researchers, engineers, universities, companies, manufacturers,
            research centres, institutions and emerging innovators worldwide whose work aligns with
            our research priorities and values.
          </p>
          <p>
            We especially encourage participation from Africa, South America and other
            underrepresented research communities.
          </p>
          <h3>Proposed membership categories</h3>
          <div className="category-list">
            {categories.map((c, i) => (
              <div className="category-item" key={c}>
                <span>0{i + 1}</span>
                {c}
              </div>
            ))}
          </div>
          <p>
            Organisations that join before 30 June 2027 will be recognised as Founding Members.
            Membership is currently free. Membership terms are set out in the VIZION Alliance
            Charter.
          </p>
          <p>
            <a className="button" href={organisation.charterUrl}>
              Download the Charter (PDF) <Download size={16} />
            </a>
          </p>
          <h3>Opportunities to contribute</h3>
          <ul>
            <li>
              Explore connections with complementary expertise across disciplines and regions.
            </li>
            <li>Share knowledge and help shape future international research conversations.</li>
            <li>
              Explore participation in collaborative projects and partnerships as they develop.
            </li>
            <li>Support responsible innovation and research excellence.</li>
          </ul>
          <div className="info-card">
            <h3>How the process works</h3>
            <p>
              1. Submit your expression of interest.
              <br />
              2. Administrators review alignment and eligibility.
              <br />
              3. A membership decision is made following review.
            </p>
          </div>
          <p>
            Members are expected to act with integrity, respect diverse perspectives and contribute
            constructively.
          </p>
        </div>
        <MembershipForm />
      </section>
    </>
  );
}
