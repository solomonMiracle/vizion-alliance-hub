import { createFileRoute, useNavigate, type ErrorComponentProps } from "@tanstack/react-router";
import { useSuspenseQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { PageIntro } from "@/components/site";
import {
  ApplicationReview,
  EnquiryReview,
  ResearchEditor,
  LeadershipEditor,
  SettingsEditor,
  PartnershipReview,
  ArticleEditor,
  AffiliatedMemberEditor,
} from "@/components/admin-editors";
import { adminQuery } from "@/lib/queries";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/_authenticated/admin")({
  validateSearch: z.object({ tab: z.string().optional() }),
  loader: ({ context }) => context.queryClient.ensureQueryData(adminQuery()),
  head: () => pageHead("Private administration", "Authorised administrator workspace.", true),
  component: Admin,
  errorComponent: AdminError,
});
function AdminError({ error }: ErrorComponentProps) {
  const navigate = useNavigate();
  const client = useQueryClient();
  return (
    <section className="container section">
      <h1>Administrator access required</h1>
      <p style={{ margin: "20px 0" }}>
        {error instanceof Error && error.message.includes("Access denied")
          ? "Your account is signed in but has not been authorised as an administrator. The owner must grant access separately."
          : "Administration could not be loaded. Please sign in again or try refreshing."}
      </p>
      <button
        className="button"
        onClick={async () => {
          await client.cancelQueries();
          client.clear();
          await supabase.auth.signOut();
          await navigate({ to: "/auth", replace: true });
        }}
      >
        Sign out
      </button>
    </section>
  );
}
function Admin() {
  const { data } = useSuspenseQuery(adminQuery());
  const { tab } = Route.useSearch();
  const navigate = Route.useNavigate();
  const client = useQueryClient();
  const tabs = [
    "Applications",
    "Enquiries",
    "Partnerships",
    "News",
    "Research",
    "Leadership",
    "Affiliations",
    "Contact settings",
  ];
  const selected = tabs.includes(tab ?? "") ? tab : "Applications";
  return (
    <>
      <PageIntro
        label="Private administration"
        title="Alliance workspace"
        description="Review expressions of interest and manage verified public information. Submissions and internal notes are private."
      />
      <section className="container section">
        <div className="section-heading">
          <p>Showing the latest 100 applications, enquiries and partnership enquiries.</p>
          <button
            className="button light"
            onClick={async () => {
              await client.cancelQueries();
              client.clear();
              await supabase.auth.signOut();
              await navigate({ to: "/auth", replace: true });
            }}
          >
            Sign out
          </button>
        </div>
        <div className="admin-tabs">
          {tabs.map((t) => (
            <button
              key={t}
              aria-pressed={selected === t}
              onClick={() => navigate({ search: { tab: t } })}
            >
              {t}
              {t === "Applications"
                ? ` (${data.applications.length})`
                : t === "Enquiries"
                  ? ` (${data.enquiries.length})`
                  : t === "Partnerships"
                    ? ` (${data.partnerships.length})`
                    : ""}
            </button>
          ))}
        </div>
        <div className="admin-grid">
          {selected === "Applications" &&
            (data.applications.length ? (
              data.applications.map((i) => (
                <ApplicationReview key={`${i.id}-${i.status}`} item={i} />
              ))
            ) : (
              <p>No membership applications yet.</p>
            ))}
          {selected === "Enquiries" &&
            (data.enquiries.length ? (
              data.enquiries.map((i) => <EnquiryReview key={`${i.id}-${i.status}`} item={i} />)
            ) : (
              <p>No enquiries yet.</p>
            ))}
          {selected === "Partnerships" &&
            (data.partnerships.length ? (
              data.partnerships.map((i) => (
                <PartnershipReview key={`${i.id}-${i.status}`} item={i} />
              ))
            ) : (
              <p>No partnership enquiries yet.</p>
            ))}
          {selected === "News" && (
            <>
              <ArticleEditor />
              {data.articles.map((i) => (
                <ArticleEditor key={`${i.id}-${i.published}`} item={i} />
              ))}
            </>
          )}
          {selected === "Research" &&
            data.research.map((i) => <ResearchEditor key={i.slug} item={i} />)}
          {selected === "Leadership" && (
            <>
              {data.leadership.map((i) => (
                <LeadershipEditor key={i.id} item={i} />
              ))}
              <LeadershipEditor />
            </>
          )}
          {selected === "Affiliations" && (
            <>
              <AffiliatedMemberEditor />
              {data.affiliations.map((i) => (
                <AffiliatedMemberEditor key={`${i.id}-${i.published}`} item={i} />
              ))}
            </>
          )}
          {selected === "Contact settings" && <SettingsEditor item={data.settings} />}
        </div>
      </section>
    </>
  );
}
