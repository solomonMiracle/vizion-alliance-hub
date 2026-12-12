import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { PageIntro, LoadError, MissingPage } from "@/components/site";
import { EnquiryForm } from "@/components/forms";
import { organisationQuery } from "@/lib/queries";
import { organisation, pageHead } from "@/lib/content";
export const Route = createFileRoute("/contact")({
  loader: ({ context }) => context.queryClient.ensureQueryData(organisationQuery()),
  head: () =>
    pageHead(
      "Contact",
      "Contact VIZION Alliance for membership, research collaboration, institutional partnerships and general enquiries.",
    ),
  component: Contact,
  errorComponent: LoadError,
  notFoundComponent: MissingPage,
});
function Contact() {
  const { data } = useSuspenseQuery(organisationQuery());
  return (
    <>
      <PageIntro
        label="Contact"
        title="A conversation can open new possibilities."
        description="Have a question, a research interest or an idea for collaboration? We would like to hear from you."
      />
      <section className="container section form-layout">
        <div className="prose">
          <h2>Connect with the alliance</h2>
          <p>
            Use the form for general questions, membership interest, research collaboration,
            institutional partnerships or media enquiries.
          </p>
          <div className="info-card">
            <h3>Coordinating organisation</h3>
            <p>
              {organisation.company}
              {organisation.addressLines.map((line) => (
                <span key={line}>
                  <br />
                  {line}
                </span>
              ))}
            </p>
            <p>Registered in England and Wales, Company No. {organisation.companyNumber}.</p>
            <p>
              Email: <a href={`mailto:${organisation.email}`}>{organisation.email}</a>
            </p>
            <p>
              <a href={organisation.linkedInUrl} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </p>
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
        <EnquiryForm />
      </section>
    </>
  );
}
