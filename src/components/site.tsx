import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { SiteSearch } from "./site-search";
import { editorialImages, researchArtwork } from "./visual-language";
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
  ChevronDown,
} from "lucide-react";
import { organisation, tagline, type Research, type ArticleSummary } from "@/lib/content";
import assetLogo from "@/assets/asset-council-logo.png.asset.json";
import emblem from "@/assets/asset-vizion-emblem.webp.asset.json";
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
  { to: "/about", label: "About the Alliance" },
  { to: "/governance", label: "Governance and leadership" },
  { to: "/affiliated-members", label: "People and affiliations" },
  { to: "/research", label: "Research and innovation" },
  { to: "/programmes", label: "Programmes" },
  { to: "/network", label: "Partnerships" },
  { to: "/news", label: "Insights" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [disclosure, setDisclosure] = useState<"alliance" | "research" | "network" | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const allianceButton = useRef<HTMLButtonElement>(null);
  const researchButton = useRef<HTMLButtonElement>(null);
  const networkButton = useRef<HTMLButtonElement>(null);
  const mobileButton = useRef<HTMLButtonElement>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const closeMenu = () => { setOpen(false); setDisclosure(null); };
  useEffect(() => { setOpen(false); setDisclosure(null); }, [pathname]);
  useEffect(() => {
    const sync = () => setScrolled(window.scrollY > 24);
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, []);
  useEffect(() => {
    if (!disclosure && !open) return;
    const outside = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setDisclosure(null); setOpen(false);
      }
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (disclosure === "alliance") allianceButton.current?.focus();
      if (disclosure === "research") researchButton.current?.focus();
      if (disclosure === "network") networkButton.current?.focus();
      if (open) mobileButton.current?.focus();
      setDisclosure(null); setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [disclosure, open]);
  const isAlliancePage = ["/about", "/governance", "/affiliated-members"].includes(pathname);
  const isResearchPage = pathname.startsWith("/research");
  const isNetworkPage = ["/network", "/contact"].includes(pathname);
  return (
    <header ref={headerRef} className={`site-header editorial-header institute-header${pathname === "/" ? " home-header" : ""}${scrolled ? " is-scrolled" : ""}`}>
      <div className="container header-inner">
        <Link to="/" aria-label="ASSET VIZION ALLIANCE home" className="institute-brand" onClick={closeMenu}>
          <Wordmark />
        </Link>
        <nav aria-label="Main navigation" className="desktop-nav">
          <div className="institute-nav-group">
            <button ref={allianceButton} type="button" className={`institute-nav-trigger${isAlliancePage ? " active" : ""}`}
              aria-expanded={disclosure === "alliance"} aria-controls="alliance-nav-panel"
              onClick={() => setDisclosure(disclosure === "alliance" ? null : "alliance")}>
              The Alliance <ChevronDown size={15} aria-hidden="true"/>
            </button>
            {disclosure === "alliance" && <div className="institute-dropdown" id="alliance-nav-panel">
              <Link to="/about" activeProps={{className:"active"}} onClick={closeMenu}>About the Alliance</Link>
              <Link to="/governance" activeProps={{className:"active"}} onClick={closeMenu}>Governance and leadership</Link>
              <Link to="/affiliated-members" activeProps={{className:"active"}} onClick={closeMenu}>People and affiliations</Link>
            </div>}
          </div>
          <div className="institute-nav-group">
            <button ref={researchButton} type="button" className={`institute-nav-trigger${isResearchPage ? " active" : ""}`}
              aria-expanded={disclosure === "research"} aria-controls="research-nav-panel"
              onClick={() => setDisclosure(disclosure === "research" ? null : "research")}>
              Research <ChevronDown size={15} aria-hidden="true"/>
            </button>
            {disclosure === "research" && <div className="institute-dropdown" id="research-nav-panel">
              <Link to="/research" onClick={closeMenu}>Research and innovation</Link>
              <Link to="/research/publications" onClick={closeMenu}>Research publications</Link>
            </div>}
          </div>
          <Link to="/programmes" activeProps={{className:"active"}} onClick={closeMenu}>Programmes</Link>
          <div className="institute-nav-group">
            <button ref={networkButton} type="button" className={`institute-nav-trigger${isNetworkPage ? " active" : ""}`}
              aria-expanded={disclosure === "network"} aria-controls="network-nav-panel"
              onClick={()=>setDisclosure(disclosure === "network" ? null : "network")}>
              Network <ChevronDown size={15} aria-hidden="true"/>
            </button>
            {disclosure === "network" && <div className="institute-dropdown" id="network-nav-panel">
              <Link to="/network" activeProps={{className:"active"}} onClick={closeMenu}>Global partnerships</Link>
              <Link to="/contact" activeProps={{className:"active"}} onClick={closeMenu}>Contact and collaboration</Link>
            </div>}
          </div>
          <Link to="/news" activeProps={{className:"active"}} activeOptions={{exact:false}} onClick={closeMenu}>Insights</Link>
        </nav>
        <div className="institute-header-actions">
        <SiteSearch onOpen={closeMenu}/>
        <Link to="/membership" className="button institute-join header-join" onClick={closeMenu}>Join the Alliance</Link>
        <button ref={mobileButton} className="menu-button" type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open} aria-controls="institute-mobile-menu"
          onClick={() => {setOpen(!open);setDisclosure(null);}}>
          {open ? <X/> : <Menu/>}
        </button>
        </div>
      </div>
      {open && <nav id="institute-mobile-menu" className="mobile-nav" aria-label="Mobile navigation">
        <Link to="/" onClick={closeMenu}>Home</Link>
        {nav.map(n => <Link key={n.to} to={n.to} onClick={closeMenu}>{n.label}</Link>)}
        <Link to="/research/publications" onClick={closeMenu}>Research publications</Link>
        <Link to="/membership" className="button institute-join" onClick={closeMenu}>Join the Alliance</Link>
      </nav>}
    </header>
  );
}
export function SiteFooter({ signedIn = false }: { signedIn?: boolean }) {
  return (
    <footer className="site-footer quiet-footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" aria-label="ASSET VIZION ALLIANCE home">
            <Wordmark />
          </Link>
          <p>An international research and innovation network.</p>
          <span className="coordinator">
            ASSET VIZION ALLIANCE is not a separately incorporated organisation. During its founding
            phase it is hosted by {organisation.company}, registered in England and Wales, Company
            No. {organisation.companyNumber}, which provides administrative and operational support.
          </span>
        </div>
        <div>
          <h3>The Alliance</h3>
          <Link to="/about">About Us</Link>
          <Link to="/governance">Governance and Leadership</Link>
          <Link to="/affiliated-members">Affiliated Members</Link>
          <Link to="/research">Research</Link>
          <Link to="/research/publications">
            Research Publications
          </Link>
          <Link to="/programmes">Programmes</Link>
          <Link to="/news">Insights</Link>
        </div>
        <div>
          <h3>Take part</h3>
          <Link to="/membership">Membership</Link>
          <Link to="/network">Global partnerships</Link>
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
    "About Us": editorialImages.community,
    "Research and Innovation": editorialImages.hero,
    "Research publications": editorialImages.research,
    "Planned focus area": editorialImages.research,
    "Governance and Leadership": editorialImages.campus,
    "Global Network and Partnerships": editorialImages.evening,
    "Programmes and Initiatives": editorialImages.research,
    "Affiliated Members": editorialImages.community,
    Membership: editorialImages.exchange,
    "News, Insights and Publications": researchArtwork["artificial-intelligence"] ?? editorialImages.hero,
    "Contact and Collaboration": editorialImages.evening,
    "Privacy and cookies": editorialImages.campus,
    "Terms of use": editorialImages.campus,
  };
  const pathname = useRouterState({select: s => s.location.pathname});
  const image = researchArtwork[pathname.split("/").pop() ?? ""] ?? artwork[label] ?? (pathname.startsWith("/news/") ? editorialImages.research : editorialImages.campus);
  const compact = label === "Privacy and cookies" || label === "Terms of use";
  return (
    <section className={`page-intro page-intro-cinematic editorial-intro${compact ? " editorial-intro-compact" : ""}`}>
      <img className="page-intro-art" src={image} alt="" width={1672} height={941} fetchPriority="high" decoding="async"/>
      <div className="container">
        <div className="breadcrumb"><Link to="/">Home</Link><span>/</span><span>{label}</span></div>
        <div className="inner-hero-copy">
          <h1>{title}</h1><p>{description}</p>
        </div>
        <div className="inner-hero-bottom"><button type="button" className="scroll-discover" onClick={(event) => { const hero = event.currentTarget.closest("section"); const next = hero?.nextElementSibling; next?.scrollIntoView({block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"}); }}>Explore this page <ChevronDown size={18}/></button><span className="art-credit">Illustrative imagery</span></div>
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
    <div className="research-grid editorial-research-grid">
      {items.map((r) => {
        return (
          <Link className="research-card editorial-research-card" key={r.slug} to="/research/$slug" params={{slug:r.slug}}>
            <div className="research-card-image">
              <img loading="lazy" width={900} height={506} src={researchArtwork[r.slug] ?? editorialImages.research} alt="" />
            </div>
            <div className="research-card-content">
              <span className="research-category">Planned focus area</span>
              <h3>{r.short_title}</h3><p>{r.summary}</p>
              <span className="card-more">Explore research</span>
            </div>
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
