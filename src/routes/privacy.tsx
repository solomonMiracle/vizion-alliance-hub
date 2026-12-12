import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/site";
import { organisation, pageHead } from "@/lib/content";
export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead(
      "Privacy and cookies",
      "How ASSET VIZION ALLIANCE collects, uses, shares and keeps personal information from applications and enquiries, how cookies are used, and your rights under UK GDPR.",
      false,
      "/privacy",
    ),
  component: Legal,
});
function Legal() {
  return (
    <>
      <PageIntro
        label="Privacy and cookies"
        title="Privacy and cookie information"
        description="How we handle personal information from visitors, applicants and members."
      />
      <section className="container section prose" style={{ maxWidth: 850 }}>
        <h2>Data controller</h2>
        <p>
          {organisation.company} (Company No. {organisation.companyNumber}),{" "}
          {organisation.addressLines.join(", ")}, the founding host organisation, on behalf of the
          ASSET VIZION ALLIANCE. Privacy contact:{" "}
          <a href={`mailto:${organisation.email}`}>{organisation.email}</a>.
        </p>
        <h2>What we collect</h2>
        <p>
          Membership applications collect your name, professional email, organisation, role,
          country, expertise, category, statement of interest and optional professional profile
          link. Enquiries collect your name, email, organisation, enquiry type and message.
          Partnership enquiries collect the organisation's name, type, country and website, the
          contact person's name and professional email, the area of collaboration and a description.
        </p>
        <h2>Why we collect it</h2>
        <p>
          Details are used to review membership interest, respond to enquiries, and discuss
          potential collaboration. Submitting an application does not confer membership, and a
          partnership enquiry does not establish a partnership.
        </p>
        <h2>Lawful basis</h2>
        <p>
          Our legitimate interests in reviewing membership applications and responding to enquiries,
          and your consent where you tick the consent box.
        </p>
        <h2>Who can access it</h2>
        <p>
          Submissions are stored in Lovable Cloud and are accessible only to authorised
          administrators. Application, enquiry and partnership details are not published publicly.
        </p>
        <h2>Sharing</h2>
        <p>
          We do not sell your data. With your agreement, details may be shared with Alliance
          partners such as the ASSET International Conference and VX International Tech Summit for
          collaboration purposes. Our website and database provider (Lovable Cloud) processes data
          on our behalf.
        </p>
        <h2>Retention</h2>
        <p>
          Enquiries, including partnership enquiries, are kept for up to 12 months; membership
          applications and member records for as long as the membership lasts plus 2 years, then
          deleted.
        </p>
        <h2>Your rights under UK GDPR</h2>
        <p>
          You have the right to access, correction, deletion, restriction, objection and data
          portability, and to withdraw consent at any time, by emailing{" "}
          <a href={`mailto:${organisation.email}`}>{organisation.email}</a>. You can also complain
          to the Information Commissioner's Office (
          <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer">
            ico.org.uk
          </a>
          ). Do not include sensitive personal information in initial submissions.
        </p>
        <h2>International transfers</h2>
        <p>
          Where data is processed outside the UK, we rely on appropriate safeguards such as UK
          adequacy regulations or standard contractual clauses.
        </p>
        <h2 id="cookies">Cookies and similar technologies</h2>
        <p>
          This website does not use advertising cookies and does not share browsing data with
          advertisers. Administrator sign-in uses essential browser storage to keep an administrator
          signed in. The website records basic usage statistics, such as pages viewed, to help us
          understand how the site is used. This notice will be updated before any optional tracking
          is introduced, and consent will be requested where the law requires it.
        </p>
      </section>
    </>
  );
}
