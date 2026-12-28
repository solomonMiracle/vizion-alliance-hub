import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowUpRight } from "lucide-react";
import { PageIntro, ArticleList, LoadError, MissingPage } from "@/components/site";
import { articlesQuery } from "@/lib/queries";
import { articleCategories, pageHead } from "@/lib/content";
export const Route = createFileRoute("/news/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(articlesQuery()),
  head: () =>
    pageHead(
      "News, Insights and Publications",
      "Announcements, research updates, expert insights, interviews, case studies, conference reports and publications from ASSET VIZION ALLIANCE.",
      false,
      "/news",
    ),
  component: NewsPage,
  errorComponent: LoadError,
  notFoundComponent: MissingPage,
});
function NewsPage() {
  const { data } = useSuspenseQuery(articlesQuery());
  return (
    <>
      <PageIntro
        label="News, Insights and Publications"
        title="Knowledge and news from the Alliance."
        description="Announcements, research updates, expert insights and publications are shared here as they are approved for publication."
      />
      <section className="container section">
        <div className="section-heading">
          <h2>Member and collaborator research</h2>
          <Link to="/research" hash="publications" className="text-link">
            Browse research publications <ArrowUpRight size={17} />
          </Link>
        </div>
        {data.length ? (
          <ArticleList items={data} />
        ) : (
          <div className="empty-note">
            <strong>Announcement</strong>
            <p>
              The Alliance launched at the VX International Tech Conference, Manchester, December
              2026.
            </p>
            <p>
              No articles have been published yet. This section will carry the following as they
              become available:
            </p>
            <div className="theme-chips" style={{ marginBottom: 0 }}>
              {articleCategories.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
          </div>
        )}
        <p className="org-caption">
          Have news or an insight to share with the network?{" "}
          <Link to="/contact" search={{ enquiry: "Media and Events" }} className="inline-link">
            Contact us <ArrowUpRight size={14} />
          </Link>
        </p>
      </section>
    </>
  );
}
