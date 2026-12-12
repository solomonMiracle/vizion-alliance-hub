import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { PageIntro, LoadError, MissingPage } from "@/components/site";
import { EnquiryForm } from "@/components/forms";
import { organisationQuery } from "@/lib/queries";
import { z } from "zod";
import { enquiryKinds, organisation, pageHead, type EnquiryKind } from "@/lib/content";
export const Route = createFileRoute("/contact")({
  validateSearch: z.object({ enquiry: z.string().optional() }),
  loader: ({ context }) => context.queryClient.ensureQueryData(organisationQuery()),
  head: () =>
    pageHead(
      "Contact",
      "Contact ASSET VIZION ALLIANCE about membership, institutional partnerships, research or technical collaboration, media and events, or general enquiries.",
      false,
      "/contact",
    ),
  component: Contact,
  errorComponent: LoadError,
  notFoundComponent: MissingPage,
});
const routes: readonly (readonly [EnquiryKind, string])[] = [
  ["General Enquiries", "Questions about the Alliance and its work."],
  ["Membership Enquiries", "Questions about categories and applying."],
  ["Institutional Partnerships", "Collaboration between organisations."],
  ["Research Collaboration", "Joint research ideas and proposals."],
  ["Technical and Innovation Collaboration", "Technology development and applied innovation."],
  ["Media and Events", "Press, speaking and event enquiries."],
];
function Contact() {
  const { data } = useSuspenseQuery(organisationQuery());
  const { enquiry } = Route.useSearch();
  const kind = enquiryKinds.find((k) => k === enquiry) ?? "General Enquiries";
  return (
    <>
      <PageIntro
        label="Contact and Collaboration"
        title="Choose the right route for your enquiry."
        description="Select the enquiry route that fits, and your message will reach the Alliance's private inbox for that subject."
      />
      <section className="container section form-layout">
        <div className="prose">
          <h2>Enquiry routes</h2>
          <div className="route-list">
            {routes.map(([name, text]) => (
              <Link
                key={name}
                to="/contact"
                search={{ enquiry: name }}
                aria-current={kind === name}
              >
                <strong>{name}</strong>
                <span>{text}</span>
              </Link>
            ))}
          </div>
          <p>
            Organisations proposing a formal collaboration can also use the{" "}
            <Link to="/network">partnership enquiry form</Link>.
          </p>
          <div className="info-card">
            <h3>Official contact details</h3>
            <p>
              ASSET VIZION ALLIANCE, c/o {organisation.company} (founding host organisation)
              {organisation.addressLines.map((line) => (
                <span key={line}>
                  <br />
                  {line}
                </span>
              ))}
            </p>
            <p>
              {organisation.company} is registered in England and Wales, Company No.{" "}
              {organisation.companyNumber}.
            </p>
            <p>
              Email: <a href={`mailto:${organisation.email}`}>{organisation.email}</a>
            </p>
            {organisation.linkedInUrl && (
              <p>
                <a href={organisation.linkedInUrl} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </p>
            )}
          </div>
          {data.settings && (
            <div className="info-card">
              <h3>Contact details</h3>
              {data.settings.email && (
                <p>
                  <a href={`mailto:${data.settings.email}`}>{data.settings.email}</a>
                </p>
              )}
              {data.settings.telephone && <p>{data.settings.telephone}</p>}
              {data.settings.postal_address && <p>{data.settings.postal_address}</p>}
            </div>
          )}
          <p>
            Your message is stored securely for administrative review. Please do not include
            confidential research, sensitive personal information or unpublished intellectual
            property in this initial enquiry.
          </p>
        </div>
        <EnquiryForm kind={kind} />
      </section>
    </>
  );
}
