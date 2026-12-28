import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { ArrowLeft, Linkedin, Mail, Link2, Twitter } from "lucide-react";
import { Eyebrow, LoadError, MissingPage, formatDate } from "@/components/site";
import { articleQuery } from "@/lib/queries";
import { publicationSource } from "@/lib/publications";
import { jsonLdScript, organisationSchemaId, pageHead, siteUrl } from "@/lib/content";
export const Route = createFileRoute("/news/$slug")({
  loader: async ({ context, params }) => {
    const article = await context.queryClient.ensureQueryData(articleQuery(params.slug));
    if (!article) throw notFound();
    return article;
  },
  head: ({ loaderData, params }) => {
    const head = pageHead(
      loaderData?.title ?? "News",
      loaderData?.summary ?? "News, insights and publications from ASSET VIZION ALLIANCE.",
      !loaderData,
      `/news/${params.slug}`,
    );
    const url = `${siteUrl}/news/${params.slug}`;
    return {
      ...head,
      meta: head.meta.map((m) =>
        "property" in m && m.property === "og:type" ? { ...m, content: "article" } : m,
      ),
      scripts: [
        ...head.scripts,
        ...(loaderData
          ? [
              jsonLdScript({
                "@context": "https://schema.org",
                "@graph": [
                  {
                    "@type": "Article",
                    "@id": `${url}#article`,
                    headline: loaderData.title,
                    description: loaderData.summary,
                    datePublished: loaderData.published_at,
                    author: { "@type": "Person", name: loaderData.author_name },
                    publisher: { "@id": organisationSchemaId },
                    mainEntityOfPage: { "@id": `${url}#webpage` },
                    inLanguage: "en-GB",
                  },
                  {
                    "@type": "BreadcrumbList",
                    "@id": `${url}#breadcrumb`,
                    itemListElement: [
                      {
                        "@type": "ListItem",
                        position: 1,
                        name: "News, Insights and Publications",
                        item: `${siteUrl}/news`,
                      },
                      { "@type": "ListItem", position: 2, name: loaderData.title, item: url },
                    ],
                  },
                ],
              }),
            ]
          : []),
      ],
    };
  },
  component: ArticlePage,
  errorComponent: LoadError,
  notFoundComponent: MissingPage,
});
function ArticlePage() {
  const { slug } = Route.useParams();
  const { data: a } = useSuspenseQuery(articleQuery(slug));
  const [copied, setCopied] = useState(false);
  if (!a) return <MissingPage />;
  const url = `${siteUrl}/news/${a.slug}`;
  const source = a.category === "Publication" ? publicationSource(a.body) : undefined;
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(a.title);
  return (
    <article className="container section article">
      <Link to="/news" className="text-link">
        <ArrowLeft size={16} /> All news, insights and publications
      </Link>
      <header>
        <Eyebrow>{a.category}</Eyebrow>
        <h1>{a.title}</h1>
        <p className="article-summary">{a.summary}</p>
        <p className="article-byline">
          By <strong>{a.author_name}</strong>
          {a.author_role ? `, ${a.author_role}` : ""} ·{" "}
          <time dateTime={a.published_at}>{formatDate(a.published_at)}</time>
        </p>
      </header>
      {source && (
        <p>
          <a className="button light" href={source} target="_blank" rel="noopener noreferrer">
            Read the original publication
          </a>
        </p>
      )}
      <div className="prose article-body">
        {a.body
          .split(/\n\s*\n/)
          .filter((p) => p.trim() && !(source && /^Source:\s*https:\/\/[^\s]+\s*$/i.test(p.trim())))
          .map((p, i) => (
            <p key={i}>{p.trim()}</p>
          ))}
      </div>
      <footer className="share-row">
        <span>Share</span>
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Linkedin size={16} /> LinkedIn
        </a>
        <a
          href={`https://twitter.com/intent/tweet?url=${u}&text=${t}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Twitter size={16} /> X
        </a>
        <a href={`mailto:?subject=${t}&body=${u}`}>
          <Mail size={16} /> Email
        </a>
        <button
          type="button"
          onClick={() => {
            void navigator.clipboard.writeText(url).then(() => setCopied(true));
          }}
        >
          <Link2 size={16} /> {copied ? "Link copied" : "Copy link"}
        </button>
      </footer>
    </article>
  );
}
