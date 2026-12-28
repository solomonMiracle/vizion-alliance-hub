import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Building2,
  Lightbulb,
  Microscope,
  Users,
  Landmark,
  Wrench,
  Globe2,
} from "lucide-react";
import {
  Eyebrow,
  ResearchCards,
  MembershipCallout,
  ArticleList,
  StatusBadge,
  LoadError,
  MissingPage,
} from "@/components/site";
import { researchQuery, articlesQuery } from "@/lib/queries";
import {
  pageHead,
  programmes,
  governanceBodies,
  categories,
  founder,
  objectives,
  chairName,
} from "@/lib/content";
import { ImmersiveHero } from "@/components/immersive-hero";
import { PublicationCatalogue } from "@/components/publications";
import labImage from "@/assets/vizion-lab.webp.asset.json";
import campusImage from "@/assets/vizion-campus.webp.asset.json";
import engineeringImage from "@/assets/vizion-engineering.webp.asset.json";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Connecting Global Minds to Advance Research and Innovation",
      "ASSET VIZION ALLIANCE is an international research, innovation and collaboration network connecting researchers, innovators, entrepreneurs, companies and institutions.",
      false,
      "/",
    ),
  component: Home,
  errorComponent: LoadError,
  notFoundComponent: MissingPage,
});
const networkTypes = [
  [GraduationCap, "Universities and higher education"],
  [Microscope, "Research institutes and laboratories"],
  [Building2, "Technology companies"],
  [Wrench, "Engineering organisations"],
  [Lightbulb, "Startups and innovation businesses"],
  [Users, "Independent researchers"],
  [Landmark, "Professional organisations"],
  [Globe2, "International development organisations"],
] as const;
function Home() {
  const research = useQuery({ ...researchQuery(), retry: false });
  const news = useQuery({ ...articlesQuery(), retry: false });
  const data = research.data ?? [];
  const articles = news.data ?? [];
  return (
    <>
      <ImmersiveHero />

      <section className="container section split" id="discover">
        <div>
          <Eyebrow>Introducing ASSET VIZION ALLIANCE</Eyebrow>
          <h2>A network for everyone who advances knowledge and technology.</h2>
          <p>
            ASSET VIZION ALLIANCE brings together academics, researchers, scientists, engineers,
            technology professionals, innovators, entrepreneurs, businesses, universities and
            research institutions to facilitate international collaboration and advance research and
            innovation.
          </p>
          <p>
            Innovation is not limited to academic institutions. We value academic knowledge,
            technical expertise, entrepreneurial achievement, professional experience and practical
            innovation equally.
          </p>
          <Link to="/about" className="text-link">
            About the Alliance <ArrowUpRight size={17} />
          </Link>
        </div>
        <img
          className="feature-image"
          src={labImage.url}
          alt="Illustrative research laboratory with a robotic arm and instruments"
          width={1200}
          height={800}
          loading="lazy"
        />
      </section>

      <section className="mission-section">
        <div className="container section">
          <Eyebrow>Vision, mission and objectives</Eyebrow>
          <div className="statement-grid">
            <div className="statement">
              <h2>Our vision</h2>
              <p>
                To build a globally connected ecosystem in which knowledge, research, technology and
                innovation are brought together to create meaningful solutions and advance human
                progress.
              </p>
            </div>
            <div className="statement">
              <h2>Our mission</h2>
              <p>
                To connect people and institutions across disciplines and geographical boundaries,
                facilitate collaborative research and technological development, support innovation
                and entrepreneurship, and promote the translation of knowledge into practical
                outcomes.
              </p>
            </div>
          </div>
          <h2 className="objectives-heading">Our objectives</h2>
          <ol className="objective-list">
            {objectives.map((o, i) => (
              <li key={o}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {o}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container section">
        <div className="section-heading">
          <div>
            <Eyebrow>Our research and innovation priorities</Eyebrow>
            <h2>Eight thematic areas, from intelligent systems to commercialisation.</h2>
            <p>
              These are the areas in which the Alliance plans to develop collaboration. They are not
              claims of completed work.
            </p>
          </div>
          <Link to="/research" className="text-link">
            Research and Innovation <ArrowUpRight size={17} />
          </Link>
        </div>
        {research.isPending ? (
          <p role="status">Loading research areas…</p>
        ) : research.isError ? (
          <p role="status">
            Research areas could not be refreshed.{" "}
            <button className="text-link" onClick={() => void research.refetch()}>
              Try again
            </button>
          </p>
        ) : data.length ? (
          <ResearchCards items={data} />
        ) : (
          <p>Research areas will appear as they are published.</p>
        )}
      </section>

      <PublicationCatalogue preview />

      <section className="collaboration-spotlight">
        <div className="container section">
          <div className="section-heading">
            <div>
              <Eyebrow>Shared purpose</Eyebrow>
              <h2>Working together across research and innovation.</h2>
            </div>
            <Link to="/network" className="text-link">
              Global collaboration <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="collaboration-spotlight-grid">
            <article>
              <span className="article-meta">Scientific and engineering organisation</span>
              <h3>ASSET</h3>
              <p>
                Adaptive and Sustainable Science, Engineering and Technology brings together
                scientific and engineering communities. The Alliance draws on the connection to
                ASSET to foster interdisciplinary dialogue and knowledge exchange.
              </p>
              <Link to="/affiliated-members" className="text-link">
                Conference affiliations <ArrowUpRight size={16} />
              </Link>
              <a
                href="https://assetgrp.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                Visit ASSET <ArrowUpRight size={16} />
              </a>
            </article>
            <article>
              <span className="article-meta">Independent conference platform</span>
              <h3>VX International Tech Conference &amp; Business Summit</h3>
              <p>
                The Alliance launched at the VX International Tech Conference in Manchester in
                December 2026. VX retains its independent identity and provides an opportunity for
                researchers, entrepreneurs and industry to exchange ideas.
              </p>
              <Link to="/programmes" className="text-link">
                Knowledge exchange <ArrowUpRight size={16} />
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="mission-section">
        <div className="container section">
          <div className="section-heading">
            <div>
              <Eyebrow>Governance and leadership</Eyebrow>
              <h2>Three principal leadership bodies, one shared direction.</h2>
              <p>
                The proposed founding governance model gives academic, technical and international
                leadership equal standing, coordinated by {founder.name}, {founder.role}.
              </p>
            </div>
            <Link to="/governance" className="text-link">
              Governance and Leadership <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="body-grid">
            {governanceBodies.map((b) => (
              <div className="body-card" key={b.name}>
                <h3>{b.name}</h3>
                <p>{b.purpose}</p>
                <span className="pending">Chair: {chairName(b.chair)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container section split">
        <div>
          <Eyebrow>Global network and partnerships</Eyebrow>
          <h2>Building relationships across sectors and continents.</h2>
          <p>
            We seek to build relationships with organisations of every kind that advance research
            and innovation, across Europe, the UK, the Americas, Africa, Asia and beyond, including
            communities that are underrepresented in international research.
          </p>
          <div className="collaborator-list">
            {networkTypes.map(([Icon, label]) => (
              <div key={label}>
                <Icon size={20} strokeWidth={1.5} />
                {label}
              </div>
            ))}
          </div>
          <Link to="/network" className="text-link" style={{ marginTop: 28 }}>
            Global Network and Partnerships <ArrowUpRight size={17} />
          </Link>
        </div>
        <img
          className="feature-image"
          src={campusImage.url}
          alt="Illustrative university and innovation campus at dusk"
          width={1200}
          height={800}
          loading="lazy"
        />
      </section>

      <section className="mission-section">
        <div className="container section">
          <div className="section-heading">
            <div>
              <Eyebrow>Membership opportunities</Eyebrow>
              <h2>A place for individuals, institutions and industry.</h2>
              <p>
                Seven membership categories are proposed. Every application is reviewed; submitting
                one does not confer membership.
              </p>
            </div>
            <Link to="/membership" className="text-link">
              Membership <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="chip-grid">
            {categories.map((c, i) => (
              <div key={c}>
                <span>0{i + 1}</span>
                {c}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container section split reverse">
        <img
          className="feature-image"
          src={engineeringImage.url}
          alt="Illustrative engineering workbench with an electronics prototype"
          width={1200}
          height={800}
          loading="lazy"
        />
        <div>
          <Eyebrow>Programmes and initiatives</Eyebrow>
          <h2>Programmes planned for the founding phase.</h2>
          <p>
            Each programme is shown with its actual status. All six are currently proposals and are
            open to expressions of interest.
          </p>
          <ul className="programme-list">
            {programmes.map((p) => (
              <li key={p.name}>
                <span>{p.name}</span>
                <StatusBadge>{p.status}</StatusBadge>
              </li>
            ))}
          </ul>
          <Link to="/programmes" className="text-link">
            Programmes and Initiatives <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      <section className="mission-section">
        <div className="container section">
          <div className="section-heading">
            <div>
              <Eyebrow>News, insights and publications</Eyebrow>
              <h2>From the Alliance.</h2>
            </div>
            <Link to="/news" className="text-link">
              News, Insights and Publications <ArrowUpRight size={17} />
            </Link>
          </div>
          {news.isPending ? (
            <p role="status">Loading updates…</p>
          ) : news.isError ? (
            <p role="status">
              News could not be refreshed.{" "}
              <button className="text-link" onClick={() => void news.refetch()}>
                Try again
              </button>
            </p>
          ) : articles.length ? (
            <ArticleList items={articles.slice(0, 3)} />
          ) : (
            <div className="empty-note">
              <strong>Announcement</strong>
              <p>
                The Alliance launched at the VX International Tech Conference, Manchester, December
                2026.
              </p>
              <p>Articles, insights and publications will appear here as they are published.</p>
            </div>
          )}
        </div>
      </section>
      <MembershipCallout />
    </>
  );
}
