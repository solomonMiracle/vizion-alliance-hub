import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/site";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead(
      "Privacy information",
      "How founding-stage VIZION Alliance applications and enquiries are handled.",
      true,
    ),
  component: Legal,
});
function Legal() {
  return (
    <>
      <PageIntro
        label="Privacy information"
        title="Privacy information"
        description="Founding-stage information for visitors and applicants."
      />
      <section className="container section prose" style={{ maxWidth: 850 }}>
        <div className="legal-notice">
          <strong>Draft — owner review required before publication.</strong> The legal and privacy
          details below are not yet finalised.
        </div>
        <h2>What we collect</h2>
        <p>
          Membership applications collect your name, professional email, organisation, role,
          country, expertise, category, statement of interest and optional professional profile
          link. Enquiries collect your name, email, organisation, enquiry type and message.
        </p>
        <h2>Why we collect it</h2>
        <p>
          Details are used to review membership interest, respond to enquiries, and discuss
          potential collaboration. Submitting an application does not confer membership.
        </p>
        <h2>Who can access it</h2>
        <p>
          Submissions are stored in Lovable Cloud and are accessible only to authorised
          administrators. Application and enquiry details are not published publicly.
        </p>
        <h2>Your choices and requests</h2>
        <p>
          Use the contact form to ask about your information, request correction or deletion, or
          withdraw your interest. Do not include sensitive personal information in initial
          submissions.
        </p>
        <h2>Cookies and optional tracking</h2>
        <p>
          This launch does not introduce advertising or optional analytics tracking. Administrator
          sign-in uses essential session storage. This notice must be updated if optional tracking
          is introduced.
        </p>
        <h2>Details awaiting confirmation</h2>
        <p>
          The owner must confirm the data controller’s legal identity, privacy contact, lawful
          basis, retention period, applicable rights and any international-transfer safeguards
          before publication.
        </p>
      </section>
    </>
  );
}
