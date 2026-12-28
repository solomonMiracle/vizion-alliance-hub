import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowUpRight } from "lucide-react";
import { PageIntro, ArticleList, LoadError, MissingPage } from "@/components/site";
import { articlesQuery } from "@/lib/queries";
import { articleCategories, pageHead } from "@/lib/content";
import { conferencePhotos } from "@/components/visual-language";
import { PublicationCatalogue } from "@/components/publications";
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
        title="Ideas, insights and discoveries."
        description="Announcements, research updates, expert insights and publications are shared here as they are approved for publication."
      />
      <section className="container section">
        <div className="section-heading">
          <h2>Member and collaborator research</h2>
          <Link to="/research/publications" className="text-link">
            Browse research publications <ArrowUpRight size={17} />
          </Link>
        </div>
        {data.length ? (
          <ArticleList items={data} />
        ) : (
          <div className="documentary-launch-note">
            <strong className="article-meta">Announcement</strong>
            <h3>Alliance launch in Manchester</h3>
            <p>The Alliance launched at the VX International Tech Conference, Manchester, December 2026. VX is an independent conference platform.</p>
            <div className="theme-chips" style={{ marginBottom: 0 }}>
              {articleCategories.map((c) => <span key={c}>{c}</span>)}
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
      <section className="container documentary-report" aria-labelledby="conference-report-title">
        <div className="section-heading">
          <div><h2 id="conference-report-title">Research in conversation</h2><p>Photographs from conference engagement and research presentations, shared from the community's own archive.</p></div>
        </div>
        <div className="documentary-report-grid">
          {[conferencePhotos.presentation, conferencePhotos.speaker].map(photo => <figure className="documentary-figure" key={photo.src}>
            <div className="documentary-photo-frame"><img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async"/></div>
            <figcaption>{photo.caption}</figcaption>
          </figure>)}
        </div>
      </section>
      <PublicationCatalogue preview/>
    </>
  );
}
