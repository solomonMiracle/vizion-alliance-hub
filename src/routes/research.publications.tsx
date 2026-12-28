import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro } from "@/components/site";
import { PublicationCatalogue } from "@/components/publications";
import { pageHead } from "@/lib/content";

export const Route = createFileRoute("/research/publications")({
  validateSearch: (search: Record<string, unknown>): {q?: string} => (typeof search["q"] === "string" ? {q: search["q"].slice(0,300)} : {}),
  head: () => pageHead("Research publications, papers and books", "Browse journal articles, conference papers, books, Springer proceedings and preprints by ASSET VIZION ALLIANCE researchers and collaborators. Search by author, DOI, ISBN, year or topic.", false, "/research/publications"),
  component: PublicationsPage,
});
function PublicationsPage() {
  const {q} = Route.useSearch();
  return <>
    <PageIntro label="Research publications" title="Research papers, books and proceedings." description="Explore scholarly records from our research community. Find journal articles, conference proceedings, books and preprints, with links to original sources." />
    <PublicationCatalogue key={q ?? ""} archive initialSearch={q ?? ""} />
    <section className="container section">
      <Link to="/research" className="text-link">Explore the Alliance's research priorities</Link>
    </section>
  </>;
}
