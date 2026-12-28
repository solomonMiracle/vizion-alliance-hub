import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow, LoadError, MissingPage, PageIntro } from "@/components/site";
import { affiliatedMembersQuery } from "@/lib/queries";
import { pageHead, type AffiliatedMember } from "@/lib/content";

const programmeUrl =
  "https://assetgrp.org/wp-content/uploads/2026/07/AAGTUJ3eFFsq6wu5ii0YKpFfDGZ_2_Technical-Sessions-Programme-Hybrid-ASSET2026_29-31072026_v2_29072026.pdf";

export const Route = createFileRoute("/affiliated-members")({
  loader: ({ context }) => context.queryClient.ensureQueryData(affiliatedMembersQuery()),
  head: () =>
    pageHead(
      "Affiliated Members",
      "Read the ASSET International Conference 2026 committee roles published in its official programme. Conference roles are distinct from Alliance membership.",
      false,
      "/affiliated-members",
    ),
  component: AffiliatedMembersPage,
  errorComponent: LoadError,
  notFoundComponent: MissingPage,
});

function initials(name: string) {
  return name
    .replace(/^(Prof|Dr|Engr)\.?\s+/i, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function MemberCard({ item }: { item: AffiliatedMember }) {
  return (
    <article className="affiliated-card">
      {item.photo_url ? (
        <img
          className="affiliated-avatar"
          src={item.photo_url}
          alt={`Portrait of ${item.full_name}`}
          width={76}
          height={76}
          loading="lazy"
        />
      ) : (
        <span className="affiliated-initials" aria-hidden="true">
          {initials(item.full_name)}
        </span>
      )}
      <div>
        <span className="article-meta">{item.role_title}</span>
        <h3>{item.full_name}</h3>
        <p>
          {item.organisation}
          {item.organisation && item.country ? " · " : ""}
          {item.country}
        </p>
        {item.biography && <p>{item.biography}</p>}
        {item.profile_url && (
          <a href={item.profile_url} target="_blank" rel="noopener noreferrer">
            Professional profile <ArrowUpRight size={14} />
          </a>
        )}
      </div>
    </article>
  );
}

function AffiliatedMembersPage() {
  const { data } = useSuspenseQuery(affiliatedMembersQuery());
  const assetMembers = data.filter((item) => item.section === "asset_conference");
  const allianceMembers = data.filter((item) => item.section === "alliance");
  return (
    <>
      <PageIntro
        label="Affiliated Members"
        title="ASSET International Conference affiliated members."
        description="Explore the conference roles published in ASSET's official 2026 programme. These affiliations are separate from membership of ASSET VIZION ALLIANCE."
      />
      <section className="container section">
        <div className="section-heading">
          <div>
            <Eyebrow>ASSET International Conference 2026</Eyebrow>
            <h2>Published conference roles</h2>
          </div>
          <a className="button light" href={programmeUrl} target="_blank" rel="noopener noreferrer">
            Official programme <ArrowUpRight size={16} />
          </a>
        </div>
        <p className="affiliation-note">
          The names and roles below come from ASSET's official 2026 technical programme. A
          conference role does not, by itself, make someone a member, partner or representative of
          ASSET VIZION ALLIANCE.
        </p>
        <p className="affiliation-note">
          Available portraits are reproduced with ASSET's permission from its{" "}
          <a href="https://assetgrp.org/" target="_blank" rel="noopener noreferrer">
            official conference website
          </a>
          . Initials are shown where a verified portrait is not available.
        </p>
        <p className="affiliation-note">
          <Link to="/research" hash="publications" className="text-link">
            Explore publications from the research community <ArrowUpRight size={16} />
          </Link>
        </p>
        {assetMembers.length ? (
          <div className="affiliated-grid">
            {assetMembers.map((item) => (
              <MemberCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <p>No published ASSET Conference affiliations are available yet.</p>
        )}
      </section>
      {allianceMembers.length > 0 && (
        <section className="mission-section">
          <div className="container section">
            <Eyebrow>ASSET VIZION ALLIANCE</Eyebrow>
            <h2>Alliance member profiles</h2>
            <div className="affiliated-grid">
              {allianceMembers.map((item) => (
                <MemberCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
