import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  ArrowUpRight,
  Globe2,
  GraduationCap,
  Building2,
  Lightbulb,
  Microscope,
  Users,
  Landmark,
  Network,
  ShieldCheck,
  Radio,
  Cpu,
} from "lucide-react";
import {
  Eyebrow,
  ResearchCards,
  Ecosystem,
  MembershipCallout,
  LoadError,
  MissingPage,
} from "@/components/site";
import { researchQuery } from "@/lib/queries";
import { pageHead } from "@/lib/content";
import networkImage from "@/assets/research-network-webp.asset.json";
export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(researchQuery()),
  head: () => {
    const head = pageHead(
      "Connecting Minds. Advancing Research.",
      "VIZION Alliance aims to connect researchers, universities, companies, manufacturers and institutions for cross-country research, innovation and partnership.",
    );
    return /^https:\/\//.test(networkImage.url)
      ? {
          meta: [
            ...head.meta,
            { property: "og:image", content: networkImage.url },
            { name: "twitter:image", content: networkImage.url },
          ],
        }
      : head;
  },
  component: Home,
  errorComponent: LoadError,
  notFoundComponent: MissingPage,
});
function Home() {
  const { data } = useSuspenseQuery(researchQuery());
  return (
    <>
      <section className="hero">
        <img
          className="hero-visual"
          src={networkImage.url}
          alt="Illustrative interconnected global research network"
          width={1792}
          height={1008}
          fetchPriority="high"
        />
        <div className="container">
          <div className="hero-content">
            <Eyebrow>International research & innovation network</Eyebrow>
            <h1>
              Advancing Research.
              <br />
              Connecting Innovation.
              <br />
              <em>Shaping the Future.</em>
            </h1>
            <p>
              We aim to connect researchers, universities, companies, manufacturers and institutions
              across countries and continents to advance trustworthy AI, next-generation
              connectivity and emerging technologies.
            </p>
            <div className="hero-actions">
              <Link to="/research" className="button orange">
                Explore Research <ArrowUpRight size={17} />
              </Link>
              <Link to="/membership" className="button outline">
                Become a Member <ArrowRight size={17} />
              </Link>
            </div>
            <div className="hero-note">
              <span />
              Independent thinking. Collective possibility.
            </div>
          </div>
        </div>
      </section>
      <div className="focus-strip">
        <div className="container">
          <strong>Research with purpose. Innovation with impact.</strong>
          <span>
            <ShieldCheck size={16} />
            Trustworthy intelligence
          </span>
          <span>
            <Radio size={16} />
            Resilient connectivity
          </span>
          <span>
            <Cpu size={16} />
            Emerging technologies
          </span>
        </div>
      </div>
      <div className="news-line">
        <div className="container">
          <strong>News</strong>
          <span>
            VIZION Alliance launched at the VX International Tech Conference, Manchester, December
            2026.
          </span>
        </div>
      </div>
      <section className="container section">
        <div className="section-heading">
          <div>
            <Eyebrow>Our research priorities</Eyebrow>
            <h2>
              Exploring the technologies
              <br />
              that will shape tomorrow.
            </h2>
            <p>Six interconnected areas. One shared commitment to responsible innovation.</p>
          </div>
          <Link to="/research" className="text-link">
            Discover our research <ArrowUpRight size={17} />
          </Link>
        </div>
        <ResearchCards items={data} />
      </section>
      <section className="mission-section">
        <div className="container section mission-grid">
          <div className="mission-art" aria-hidden="true">
            <span className="art-label">
              <Network size={16} />
              Knowledge without boundaries
            </span>
            <Globe2 />
            <small>One vision. A world of possibilities.</small>
          </div>
          <div>
            <Eyebrow>Our purpose</Eyebrow>
            <h2>
              Progress happens when
              <br />
              minds come together.
            </h2>
            <p>
              Great challenges do not belong to a single discipline. Neither do their solutions.
            </p>
            <p>
              Our mission is to enable cross-country and cross-continent collaboration—connecting
              knowledge, expertise and innovation across disciplines so research can grow into
              responsible technologies and partnerships with real-world potential.
            </p>
            <p>
              We welcome researchers and innovators worldwide, including Africa, South America and
              other underrepresented research communities.
            </p>
            <Link to="/about" className="text-link">
              Get to know the alliance <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <section className="container section">
        <Ecosystem />
      </section>
      <section className="container section collaboration-grid">
        <div>
          <Eyebrow>Collaboration without boundaries</Eyebrow>
          <h2>
            A shared space for
            <br />
            different perspectives.
          </h2>
          <p>
            We are building a network where academic insight, engineering expertise and industry
            ambition can meet across borders. Our aim is to create pathways to research projects,
            innovation and partnerships with collaborators in Europe, the UK, the Americas, Africa
            and beyond.
          </p>
          <Link to="/collaboration" className="text-link" style={{ marginTop: 25 }}>
            Explore collaboration <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="collaborator-list">
          {[
            [GraduationCap, "Universities & academic institutions"],
            [Microscope, "Research centres & laboratories"],
            [Building2, "Companies & manufacturers"],
            [Lightbulb, "Startups & innovators"],
            [Users, "Researchers & academics"],
            [Landmark, "Public-sector institutions"],
          ].map(([Icon, label]) => {
            const I = Icon as typeof GraduationCap;
            return (
              <div key={String(label)}>
                <I size={20} strokeWidth={1.5} />
                {String(label)}
              </div>
            );
          })}
        </div>
      </section>
      <MembershipCallout />
    </>
  );
}
