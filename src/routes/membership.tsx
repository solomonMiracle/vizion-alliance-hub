import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/site";
import { MembershipForm } from "@/components/forms";
import { categories, pageHead } from "@/lib/content";
export const Route = createFileRoute("/membership")({
  head: () =>
    pageHead(
      "Membership",
      "Apply to join the VIZION Alliance founding community. Membership applications are reviewed individually and do not grant automatic membership.",
    ),
  component: Membership,
});
function Membership() {
  return (
    <>
      <PageIntro
        label="Membership"
        title="Your expertise. Our shared future."
        description="Express your interest in a research community that connects disciplines, institutions and ideas. Membership applications are reviewed individually."
      />
      <section className="container section form-layout">
        <div className="prose">
          <h2>Find your place in the alliance</h2>
          <p>
            We welcome interest from researchers, engineers, institutions, industry partners and
            emerging innovators whose work aligns with our research priorities and values.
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
          <h3>Opportunities to contribute</h3>
          <ul>
            <li>Connect with complementary expertise across disciplines.</li>
            <li>Share knowledge and help shape future research conversations.</li>
            <li>Explore participation in collaborative initiatives as they develop.</li>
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
            constructively. Categories and final terms are being developed; no membership fee is
            asserted here.
          </p>
        </div>
        <MembershipForm />
      </section>
    </>
  );
}
