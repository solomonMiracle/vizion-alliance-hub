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
  Boxes,
  Bot,
  Cpu,
  ShieldCheck,
} from "lucide-react";
import { organisation, type Research } from "@/lib/content";
import allianceLogo from "@/assets/vizion-alliance-logo.webp.asset.json";
export const researchIcons = [BrainCircuit, RadioTower, Boxes, Bot, Cpu, ShieldCheck];
export function Wordmark() {
  return <img className="wordmark" src={allianceLogo.url} alt="" width={1200} height={732} />;
}
const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/research", label: "Research & Innovation" },
  { to: "/collaboration", label: "Collaboration" },
  { to: "/membership", label: "Membership" },
  { to: "/contact", label: "Contact" },
] as const;
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => setOpen(false), [pathname]);
  return (
    <>
      <div className="topline">
        <div className="container">
          <span>Connecting minds. Advancing research. Transforming technology.</span>
          <span>
            Coordinated by VizionMinds Ltd <ArrowUpRight size={12} />
          </span>
        </div>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" aria-label="VIZION Alliance home">
            <Wordmark />
          </Link>
          <nav aria-label="Main navigation" className="desktop-nav">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeProps={{ className: "active" }}
                activeOptions={{ exact: n.to === "/" }}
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
            {nav.map((n) => (
              <Link key={n.to} to={n.to}>
                {n.label}
              </Link>
            ))}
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
          <Link to="/" aria-label="VIZION Alliance home">
            <Wordmark />
          </Link>
          <p>
            Connecting knowledge and expertise across countries and continents to shape intelligent,
            connected and resilient technologies.
          </p>
          <span className="coordinator">
            Coordinated by {organisation.company}, registered in England and Wales, Company No.{" "}
            {organisation.companyNumber}
          </span>
        </div>
        <div>
          <h3>Explore the alliance</h3>
          <Link to="/about">About & Governance</Link>
          <Link to="/research">Research & Innovation</Link>
          <Link to="/collaboration">Collaboration</Link>
        </div>
        <div>
          <h3>Connect with us</h3>
          <Link to="/membership">Become a member</Link>
          <Link to="/contact">General enquiries</Link>
          <a href={organisation.vizionMindsUrl} target="_blank" rel="noopener noreferrer">
            VizionMinds
          </a>
          <a href={organisation.linkedInUrl} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          {signedIn ? (
            <Link to="/admin">Administration</Link>
          ) : (
            <Link to="/auth">Administrator sign-in</Link>
          )}
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} VIZION Alliance. All rights reserved.</span>
        <div>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms of use</Link>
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
  return (
    <section className="page-intro">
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
          <Eyebrow>Become part of something bigger</Eyebrow>
          <h2>
            Great ideas begin with
            <br />
            meaningful connections.
          </h2>
          <p>Bring your expertise. Find common ground. Help shape what comes next.</p>
        </div>
        <Link to="/membership" className="button orange">
          Join the Alliance <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}
export function Ecosystem() {
  return (
    <div className="ecosystem">
      <h2>Our ecosystem</h2>
      <p>
        The VIZION Alliance works alongside the ASSET International Conference, where research is
        presented and published, and the VX International Tech Summit, where innovation meets
        industry, investors and founders. The Alliance turns those relationships into joint research
        and innovation projects.
      </p>
    </div>
  );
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
              <span>0{r.sort_order}</span>
            </div>
            <h3>{r.short_title}</h3>
            <p>{r.summary}</p>
            <span className="card-more">
              Explore research <ArrowUpRight size={17} />
            </span>
          </Link>
        );
      })}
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
