import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/site";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/terms")({
  head: () =>
    pageHead(
      "Terms of use",
      "Founding-stage terms for using the ASSET VIZION ALLIANCE website.",
      true,
    ),
  component: Legal,
});
function Legal() {
  return (
    <>
      <PageIntro
        label="Terms of use"
        title="Terms of use"
        description="Founding-stage information for visitors and applicants."
      />
      <section className="container section prose" style={{ maxWidth: 850 }}>
        <div className="legal-notice">
          <strong>Draft — owner review required before publication.</strong> The legal and privacy
          details below are not yet finalised.
        </div>
        <h2>About this website</h2>
        <p>
          ASSET VIZION ALLIANCE is a founding-stage international research and innovation network.
          It is not a separately incorporated organisation: its founding host organisation,
          VizionMinds Ltd (registered in England and Wales, Company No. 16939575), provides
          administrative and operational support and operates this website on the Alliance's behalf.
          Thematic areas and programmes describe plans and potential collaboration, not completed
          work or confirmed partnerships.
        </p>
        <h2>Membership applications and partnership enquiries</h2>
        <p>
          Applications are subject to review. Submission does not guarantee acceptance, create a
          member account, or imply a fee or contractual membership entitlement. A partnership
          enquiry does not establish a formal partnership.
        </p>
        <h2>Responsible use</h2>
        <p>
          Do not misuse the site, submit misleading information, attempt unauthorised access, or
          send confidential intellectual property through initial enquiry forms.
        </p>
        <h2>Research and external material</h2>
        <p>
          Website information is provided for general information and does not constitute
          professional advice. Any third-party links do not imply endorsement or institutional
          partnership.
        </p>
        <h2>Details awaiting confirmation</h2>
        <p>
          The owner must review legal identity, intellectual-property terms, liability wording,
          governing law, contact details and final membership terms before these terms are
          published.
        </p>
      </section>
    </>
  );
}
