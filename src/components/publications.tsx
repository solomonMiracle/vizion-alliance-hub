import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowUpRight, BookOpen, Search } from "lucide-react";
import { publicationsQuery } from "@/lib/queries";
import {
  publicationReferences,
  additionalPublications,
  matchesPublication,
  doiUrl,
  type PublicationReference,
} from "@/lib/publications";

function ReferenceCard({ item }: { item: PublicationReference }) {
  return (
    <article className="publication-card">
      <div className="publication-meta">
        <BookOpen size={19} strokeWidth={1.5} /> {item.type} · {item.year}
      </div>
      <h3>
        <a href={doiUrl(item.doi)} target="_blank" rel="noopener noreferrer">
          {item.title}
        </a>
      </h3>
      <p className="publication-authors">{item.authors}</p>
      <p className="publication-venue">{item.venue}</p>
      <div className="publication-card-footer">
        <span>{item.theme}</span>
        <a href={doiUrl(item.doi)} target="_blank" rel="noopener noreferrer" className="text-link">
          Read paper <ArrowUpRight size={15} />
        </a>
        <a
          href={item.source}
          target="_blank"
          rel="noopener noreferrer"
          className="publication-source"
        >
          Source record
        </a>
      </div>
      <p className="publication-doi">DOI: {item.doi}</p>
    </article>
  );
}

export function PublicationCatalogue({ preview = false }: { preview?: boolean }) {
  const [search, setSearch] = useState("");
  const [year, setYear] = useState("");
  const [format, setFormat] = useState("");
  const published = useQuery({ ...publicationsQuery(), enabled: !preview });
  const extra = additionalPublications(published.data ?? []);
  const years = [
    ...new Set([
      ...publicationReferences.map((p) => String(p.year)),
      ...extra.map((p) => p.published_at.slice(0, 4)),
    ]),
  ]
    .sort()
    .reverse();
  const refs = publicationReferences.filter(
    (p) =>
      (!year || String(p.year) === year) &&
      (!format || p.type === format) &&
      matchesPublication(search, [p.title, p.authors, p.venue, p.doi, p.theme]),
  );
  const articles = extra.filter(
    (p) =>
      (!year || p.published_at.startsWith(year)) &&
      (!format || format === "Publication") &&
      matchesPublication(search, [p.title, p.author_name, p.author_role, p.summary]),
  );
  const displayed = preview ? refs.slice(0, 3) : refs;
  return (
    <section className="publications-section" id={preview ? undefined : "publications"}>
      <div className="container section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span /> Research publications
            </div>
            <h2>Scholarship from our research community.</h2>
            <p>
              Discover selected peer-reviewed work by founders, members and research collaborators.
              External papers retain their original authors and institutional affiliations; listing
              does not imply Alliance funding or endorsement.
            </p>
          </div>
          {preview ? (
            <Link to="/research" hash="publications" className="text-link">
              View all publications <ArrowUpRight size={17} />
            </Link>
          ) : (
            <Link
              to="/contact"
              search={{ enquiry: "Research Collaboration" }}
              className="button orange"
            >
              Suggest a publication <ArrowUpRight size={17} />
            </Link>
          )}
        </div>
        {!preview && (
          <>
            <div className="publication-filters">
              <label className="publication-search">
                Search papers, authors or DOI
                <div>
                  <Search size={18} />
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="e.g. Shaheen Khatoon, 6G, blockchain"
                  />
                </div>
              </label>
              <label>
                Year
                <select value={year} onChange={(e) => setYear(e.target.value)}>
                  <option value="">All years</option>
                  {years.map((y) => (
                    <option key={y}>{y}</option>
                  ))}
                </select>
              </label>
              <label>
                Type
                <select value={format} onChange={(e) => setFormat(e.target.value)}>
                  <option value="">All types</option>
                  <option>Journal article</option>
                  <option>Conference paper</option>
                  <option>Publication</option>
                </select>
              </label>
              <button
                type="button"
                className="button light"
                onClick={() => {
                  setSearch("");
                  setYear("");
                  setFormat("");
                }}
              >
                Clear filters
              </button>
            </div>
            <p className="publication-results" role="status">
              {refs.length + articles.length}{" "}
              {refs.length + articles.length === 1 ? "publication" : "publications"}
              {published.isFetching ? " · Checking for new records…" : ""}
            </p>
          </>
        )}
        <div className="publication-grid">
          {displayed.map((p) => (
            <ReferenceCard key={p.doi} item={p} />
          ))}
          {!preview &&
            articles.map((p) => (
              <article className="publication-card" key={p.slug}>
                <div className="publication-meta">
                  <BookOpen size={19} strokeWidth={1.5} /> Publication ·{" "}
                  {p.published_at.slice(0, 4)}
                </div>
                <h3>
                  <Link to="/news/$slug" params={{ slug: p.slug }}>
                    {p.title}
                  </Link>
                </h3>
                <p className="publication-authors">{p.author_name}</p>
                {p.author_role && <p className="publication-venue">{p.author_role}</p>}
                <p>{p.summary}</p>
                <div className="publication-card-footer">
                  <Link to="/news/$slug" params={{ slug: p.slug }} className="text-link">
                    Publication details <ArrowUpRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
        </div>
        {!preview && refs.length + articles.length === 0 && (
          <div className="empty-note">
            No publications match these filters. Try a different author, topic or year.
          </div>
        )}
        {!preview && published.isError && (
          <p className="org-caption">
            The verified external references are available. Additional network records could not be
            refreshed.{" "}
            <button type="button" className="text-link" onClick={() => void published.refetch()}>
              Try again
            </button>
          </p>
        )}
        {!preview && (
          <p className="org-caption">
            Want your research included? Send the title, author list, DOI or publisher link and
            publication status for editorial review. Full-text PDFs are linked through the publisher
            or repository rather than uploaded without permission.
          </p>
        )}
      </div>
    </section>
  );
}
