import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowRight,
  Menu,
  X,
  ArrowUpRight,
  Network,
  BrainCircuit,
  RadioTower,
  Bot,
  Cpu,
  Blocks,
  HeartPulse,
  Rocket,
  Cog,
} from "lucide-react";
import { organisation, tagline, type Research, type ArticleSummary } from "@/lib/content";
import assetLogo from "@/assets/asset-council-logo.png.asset.json";
import emblem from "@/assets/asset-vizion-emblem.webp.asset.json";
import campusImage from "@/assets/vizion-campus.webp.asset.json";
import engineeringImage from "@/assets/vizion-engineering.webp.asset.json";
import labImage from "@/assets/vizion-lab.webp.asset.json";
export const researchIcons = [BrainCircuit, Bot, Cog, Cpu, RadioTower, Blocks, HeartPulse, Rocket];
// Shown with ASSET's permission (owner confirmed 12 December 2026); it states no ownership or funding.
export function AssetLogo() {
  return (
    <img
      className="asset-logo"
      src={assetLogo.url}
      alt="ASSET: Adaptive and Sustainable Science, Engineering and Technology"
      width={525}
      height={150}
      loading="lazy"
    />
  );
}
export function Wordmark() {
  return (
    <span className="wordmark">
      <img src={emblem.url} alt="" width={1160} height={320} />
      <span className="wordmark-name">
        <strong>ASSET VIZION</strong>
        <small>ALLIANCE</small>
      </span>
    </span>
  );
}
const nav = [
  { to: "/about", label: "About" },
  { to: "/research", label: "Research" },
  { to: "/governance", label: "Governance" },
  { to: "/programmes", label: "Programmes" },
  { to: "/network", label: "Partnerships" },
  { to: "/affiliated-members", label: "People" },
  { to: "/news", label: "Insights" },
  { to: "/contact", label: "Contact" },
] as const;
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => setOpen(false), [pathname]);
  return (
    <>
      {pathname !== "/" && (
        <div className="topline">
          <div className="container">
            <span>{tagline}</span>
            <span>International Research, Innovation and Collaboration Network</span>
          </div>
        </div>
      )}
      <header className={`site-header${pathname === "/" ? " home-header" : ""}`}>
        <div className="container header-inner">
          <Link to="/" aria-label="ASSET VIZION ALLIANCE home">
            <Wordmark />
          </Link>
          <nav aria-label="Main navigation" className="desktop-nav">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeProps={{ className: "active" }}
                activeOptions={{ exact: false }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <Link to="/membership" className="button orange header-join">
            Join the Alliance <ArrowUpRight size={15} />
          </Link>
          <button
            className="menu-button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            <Link to="/">Home</Link>
            {nav.map((n) => (
              <Link key={n.to} to={n.to}>
                {n.label}
              </Link>
            ))}
            <Link to="/membership" className="button orange">
              Join the Alliance <ArrowUpRight size={16} />
            </Link>
          </nav>
        )}
      </header>
    </>
  );
}
export function SiteFooter({ signedIn = false }: { signedIn?: boolean }) {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" aria-label="ASSET VIZION ALLIANCE home">
            <Wordmark />
          </Link>
          <p>
            An international research, innovation and collaboration network connecting people and
            institutions across disciplines, industries and borders.
          </p>
          <span className="coordinator">
            ASSET VIZION ALLIANCE is not a separately incorporated organisation. During its founding
            phase it is hosted by {organisation.company}, registered in England and Wales, Company
            No. {organisation.companyNumber}, which provides administrative and operational support.
          </span>
          <AssetLogo />
        </div>
        <div>
          <h3>The Alliance</h3>
          <Link to="/about">About Us</Link>
          <Link to="/governance">Governance and Leadership</Link>
          <Link to="/affiliated-members">Affiliated Members</Link>
          <Link to="/research">Research and Innovation</Link>
          <Link to="/research" hash="publications">
            Research Publications
          </Link>
          <Link to="/programmes">Programmes and Initiatives</Link>
          <Link to="/news">News, Insights and Publications</Link>
        </div>
        <div>
          <h3>Take part</h3>
          <Link to="/membership">Membership</Link>
          <Link to="/network">Global Network and Partnerships</Link>
          <Link to="/contact">Contact</Link>
          {signedIn ? (
            <Link to="/admin">Administration</Link>
          ) : (
            <Link to="/auth">Administrator sign-in</Link>
          )}
        </div>
        <div>
          <h3>Contact</h3>
          <a href={`mailto:${organisation.email}`}>{organisation.email}</a>
          <span className="footer-address">
            c/o {organisation.company}
            <br />
            {organisation.addressLines.join(", ")}
          </span>
          {organisation.linkedInUrl && (
            <a href={organisation.linkedInUrl} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          )}
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} ASSET VIZION ALLIANCE. All rights reserved.</span>
        <div>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms of Use</Link>
          <Link to="/privacy" hash="cookies">
            Cookie Policy
          </Link>
          <Link to="/governance" hash="legal">
            Governance and Legal Information
          </Link>
        </div>
      </div>
    </footer>
  );
}
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="eyebrow">
      <span />
      {children}
    </div>
  );
}
export function PageIntro({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  const artwork: Record<string, string> = {
    "About Us": campusImage.url,
    "Research and Innovation": "/visuals/alliance-lab.webp",
    "Planned focus area": labImage.url,
    "Governance and Leadership": "/visuals/alliance-network.webp",
    "Global Network and Partnerships": "/visuals/alliance-network.webp",
    "Programmes and Initiatives": engineeringImage.url,
    "Affiliated Members": campusImage.url,
    Membership: campusImage.url,
    "News, Insights and Publications": engineeringImage.url,
    "Contact and Collaboration": campusImage.url,
  };
  const image = artwork[label];
  return (
    <section className={`page-intro${image ? " page-intro-cinematic" : ""}`}>
      {image && (
        <img
          className="page-intro-art"
          src={image}
          alt=""
          width={1672}
          height={941}
          decoding="async"
        />
      )}
      <div className="container">
        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>{label}</span>
        </div>
        <Eyebrow>{label}</Eyebrow>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
export function MembershipCallout() {
  return (
    <section className="membership-callout">
      <div className="container callout-inner">
        <div>
          <Eyebrow>Call to collaborate</Eyebrow>
          <h2>Bring your expertise. Help shape what comes next.</h2>
          <p>
            Whether you are a researcher, an engineer, an entrepreneur or an institution, there is a
            way to take part.
          </p>
        </div>
        <div className="callout-actions">
          <Link to="/membership" className="button orange">
            Become a Member <ArrowUpRight size={18} />
          </Link>
          <Link to="/network" className="button outline">
            Partner With Us <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
export function StatusBadge({ children }: { children: ReactNode }) {
  return <span className="stage-badge">{children}</span>;
}
export function ResearchCards({ items }: { items: Research[] }) {
  return (
    <div className="research-grid">
      {items.map((r, i) => {
        const Icon = researchIcons[i] ?? Network;
        return (
          <Link
            className="research-card"
            key={r.slug}
            to="/research/$slug"
            params={{ slug: r.slug }}
          >
            <div className="card-top">
              <Icon size={28} strokeWidth={1.4} />
              <StatusBadge>Planned focus area</StatusBadge>
            </div>
            <h3>{r.short_title}</h3>
            <p>{r.summary}</p>
            <span className="card-more">
              Explore this area <ArrowUpRight size={17} />
            </span>
          </Link>
        );
      })}
    </div>
  );
}
export function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
export function ArticleList({ items }: { items: ArticleSummary[] }) {
  return (
    <div className="article-list">
      {items.map((a) => (
        <Link className="article-card" key={a.slug} to="/news/$slug" params={{ slug: a.slug }}>
          <span className="article-meta">
            {a.category} · {formatDate(a.published_at)}
          </span>
          <h3>{a.title}</h3>
          <p>{a.summary}</p>
          <span className="article-author">By {a.author_name}</span>
        </Link>
      ))}
    </div>
  );
}
export function LoadError() {
  return (
    <section className="container section">
      <h1>Information could not be loaded</h1>
      <p>Please refresh the page to try again.</p>
    </section>
  );
}
export function MissingPage() {
  return (
    <section className="container section">
      <h1>Page not found</h1>
      <Link to="/" className="button">
        Return home <ArrowRight size={16} />
      </Link>
    </section>
  );
}
