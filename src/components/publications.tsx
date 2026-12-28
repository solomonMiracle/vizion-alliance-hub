import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowUpRight, BookOpen, Search } from "lucide-react";
import { publicationsQuery } from "@/lib/queries";
import {
  publicationReferences,
  additionalPublications,
  matchesPublication,
  publicationKey,
  publicationUrl,
  type PublicationReference,
} from "@/lib/publications";
import { researchProfiles } from "@/lib/publication-records";

function ReferenceCard({ item }: { item: PublicationReference }) {
  return (
    <article className="publication-card">
      <div className="publication-meta">
        <BookOpen size={19} strokeWidth={1.5} /> {item.type} · {item.year}
        {item.status && item.status !== "Published" && <span className="publication-status">{item.status}</span>}
      </div>
      <h3>
        <a href={publicationUrl(item)} target="_blank" rel="noopener noreferrer">
          {item.title}
        </a>
      </h3>
      <p className="publication-authors">{item.authors}</p>
      <p className="publication-venue">{item.venue}</p>
      {item.note && <p className="publication-note">{item.note}</p>}
      <div className="publication-card-footer">
        <span>{item.theme}</span>
        <a href={publicationUrl(item)} target="_blank" rel="noopener noreferrer" className="text-link">
          {item.type === "Book" || item.type === "Edited book" ? "Book details" : "View research record"} <ArrowUpRight size={15} />
        </a>
        {item.doi && <a
          href={item.source}
          target="_blank"
          rel="noopener noreferrer"
          className="publication-source"
        >
          Source record
        </a>}
      </div>
      {(item.doi || item.isbn) && <p className="publication-doi">{item.doi && `DOI: ${item.doi}`}{item.doi && item.isbn && " · "}{item.isbn && `ISBN: ${item.isbn}`}</p>}
    </article>
  );
}

export function PublicationCatalogue({ preview = false, archive = false, initialSearch = "" }: { preview?: boolean; archive?: boolean; initialSearch?: string }) {
  const [search, setSearch] = useState(initialSearch);
  const [year, setYear] = useState("");
  const [format, setFormat] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = archive ? Number.MAX_SAFE_INTEGER : 12;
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
  const exactMatch = publicationReferences.find(p => [p.doi,p.isbn].some(id=>id && id.toLowerCase()===search.trim().toLowerCase()));
  const refs = publicationReferences.filter(
    (p) =>
      (!year || String(p.year) === year) &&
      (!format || p.type === format) &&
      (!status || (p.status ?? "Published") === status) &&
      (exactMatch ? publicationKey(p) === publicationKey(exactMatch) : matchesPublication(search, [p.title, p.authors, p.venue, p.doi ?? "", p.isbn ?? "", p.theme, p.type, p.status ?? "Published"])),
  ).sort((a, b) => b.year - a.year);
  const articles = (exactMatch ? [] : extra).filter(
    (p) =>
      (!year || p.published_at.startsWith(year)) &&
      (!format || format === "Publication") && !status &&
      matchesPublication(search, [p.title, p.author_name, p.author_role, p.summary]),
  );
  const total = refs.length + articles.length;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const currentPage = Math.min(page, pageCount);
  const start = (currentPage - 1) * pageSize;
  const displayed = preview ? refs.slice(0, 3) : refs.slice(start, start + pageSize);
  const shownArticles = preview ? [] : articles.slice(Math.max(0, start - refs.length), Math.max(0, start + pageSize - refs.length));
  const types = [...new Set([...publicationReferences.map((p) => p.type), "Publication"])];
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
              Explore journal articles, conference papers, books and proceedings from the research community.
              Original authors and affiliations are retained. Preprints, programme entries and author-listed books are identified separately; listing does not imply Alliance funding or endorsement.
            </p>
          </div>
          {preview ? (
            <Link to="/research/publications" className="text-link">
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
            {!archive && <p className="org-caption"><Link to="/research/publications" className="text-link">Browse the complete research publication archive</Link></p>}
            <div className="research-index-links">
              <h3>Explore full publication histories</h3>
              <div className="research-profile-grid">{researchProfiles.map((p) => <a key={p.href} href={p.href} target="_blank" rel="noopener noreferrer"><strong>{p.name}</strong><span>{p.label}</span><ArrowUpRight size={17} /></a>)}</div>
            </div>
            <div className="publication-filters">
              <label className="publication-search">
                Search titles, authors, DOI or ISBN
                <div>
                  <Search size={18} />
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                    placeholder="e.g. Shaheen Khatoon, 6G, blockchain"
                  />
                </div>
              </label>
              <label>
                Year
                <select value={year} onChange={(e) => { setYear(e.target.value); setPage(1); }}>
                  <option value="">All years</option>
                  {years.map((y) => (
                    <option key={y}>{y}</option>
                  ))}
                </select>
              </label>
              <label>
                Type
                <select value={format} onChange={(e) => { setFormat(e.target.value); setPage(1); }}>
                  <option value="">All types</option>
                  {types.map((t) => <option key={t}>{t}</option>)}
                </select>
              </label>
              <label>
                Status
                <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
                  <option value="">All statuses</option>
                  {["Published", "Preprint", "Programme listing", "Author-listed"].map((s) => <option key={s}>{s}</option>)}
                </select>
              </label>
              <button
                type="button"
                className="button light"
                onClick={() => {
                  setSearch("");
                  setYear("");
                  setFormat("");
                  setStatus("");
                  setPage(1);
                }}
              >
                Clear filters
              </button>
            </div>
            <div className="research-author-shortcuts" aria-label="Find publications by researcher">
              <span>Find a researcher:</span>
              {["Miracle Agholor", "Sunday Ekpo", "Shaheen Khatoon", "Stanislus Tochukwu Ukwuani", "Chidiogo Maduka", "Michael Ejim", "Mfonobong Uko", "Fanuel Elias", "Stephen Alabi"].map((name) => <button type="button" key={name} aria-pressed={search === name} onClick={() => { setSearch(name); setPage(1); setFormat(""); setYear(""); setStatus(""); }}>{name}</button>)}
            </div>
            <p className="publication-results" role="status">
              {total} {total === 1 ? "record" : "records"}{total > pageSize ? ` · Showing ${start + 1}–${Math.min(start + pageSize, total)}` : ""}
              {published.isFetching ? " · Checking for new records…" : ""}
            </p>
          </>
        )}
        <div className="publication-grid">
          {displayed.map((p) => (
            <ReferenceCard key={publicationKey(p)} item={p} />
          ))}
          {!preview &&
            shownArticles.map((p) => (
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
        {!preview && pageCount > 1 && <nav aria-label="Publication pages" className="publication-pagination">
          <button type="button" className="button light" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>Previous</button>
          <span aria-live="polite">Page {currentPage} of {pageCount}</span>
          <button type="button" className="button light" disabled={currentPage === pageCount} onClick={() => setPage(currentPage + 1)}>Next</button>
        </nav>}
        {!preview && total === 0 && (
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
