import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageIntro, Eyebrow, MembershipCallout } from "@/components/site";
import { objectives, organisation, pageHead } from "@/lib/content";
import { conferencePhotos } from "@/components/visual-language";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About Us",
      "Who we are, our vision, mission and objectives: ASSET VIZION ALLIANCE connects people and organisations across research, science, engineering, technology and entrepreneurship.",
      false,
      "/about",
    ),
  component: About,
});
const values = [
  ["Research excellence", "Rigorous thinking and a commitment to meaningful enquiry."],
  [
    "Practical innovation",
    "Equal respect for engineering, entrepreneurial and professional expertise.",
  ],
  ["Trust and integrity", "Transparent communication and accurate, verifiable claims."],
  ["Collaboration", "Different disciplines and sectors working towards shared goals."],
  [
    "Inclusive reach",
    "Welcoming participants worldwide, including Africa, South America and other underrepresented research communities.",
  ],
  ["Responsible development", "Considering the social and environmental effects of technology."],
] as const;
function About() {
  return (
    <>
      <PageIntro
        label="About Us"
        title="Connecting knowledge. Creating possibility."
        description="ASSET VIZION ALLIANCE is a founding-stage international research and innovation network. This page sets out who we are and what we intend to achieve."
      />
      <section className="container section prose">
        <div className="content-grid about-editorial-content">
          <div>
            <Eyebrow>Who we are</Eyebrow>
            <h2>An international research, innovation and collaboration network</h2>
            <p>
              ASSET VIZION ALLIANCE is an international network dedicated to connecting people and
              organisations across academia, research, science, engineering, technology and
              entrepreneurship.
            </p>
            <p>
              The Alliance aims to bridge the gap between academic research, technical innovation
              and practical implementation by encouraging multidisciplinary collaboration and
              international engagement.
            </p>
            <p>
              We recognise that innovation is not limited to academic institutions. The Alliance
              values academic knowledge, technical expertise, entrepreneurial achievement,
              professional experience and practical innovation equally.
            </p>
          </div>
          <div>
            <div className="info-card">
              <h3>Our vision</h3>
              <p>
                To build a globally connected ecosystem in which knowledge, research, technology and
                innovation are brought together to create meaningful solutions and advance human
                progress.
              </p>
            </div>
            <div className="info-card">
              <h3>Our mission</h3>
              <p>
                To connect people and institutions across disciplines and geographical boundaries,
                facilitate collaborative research and technological development, support innovation
                and entrepreneurship, and promote the translation of knowledge into practical
                outcomes.
              </p>
            </div>
          </div>
        </div>
        <figure className="about-wide-figure documentary-figure"><div className="documentary-photo-frame"><img src={conferencePhotos.auditorium.src} alt={conferencePhotos.auditorium.alt} width={conferencePhotos.auditorium.width} height={conferencePhotos.auditorium.height} loading="lazy" decoding="async"/></div><figcaption>{conferencePhotos.auditorium.caption}</figcaption></figure>
        <div style={{ marginTop: 55 }}>
          <Eyebrow>Our objectives</Eyebrow>
          <h2>What the Alliance sets out to do</h2>
          <ol className="objective-list">
            {objectives.map((o, i) => (
              <li key={o}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {o}
              </li>
            ))}
          </ol>
        </div>
        <div style={{ marginTop: 55 }}>
          <Eyebrow>What guides us</Eyebrow>
          <h2>Our values</h2>
          <div className="value-grid">
            {values.map(([title, text]) => (
              <div className="info-card" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="content-grid" style={{ marginTop: 45 }}>
          <div>
            <Eyebrow>Where we are now</Eyebrow>
            <h2>A founding-stage network</h2>
            <p>
              The Alliance launched in December 2026 and is in its founding phase. Its governance
              bodies, programmes and membership policies are being established, and this website
              labels proposed activities as proposals. We do not claim partnerships, members or
              results that have not been confirmed.
            </p>
            <Link to="/governance" className="text-link">
              Governance and Leadership <ArrowUpRight size={17} />
            </Link>
          </div>
          <div>
            <Eyebrow>Hosting arrangement</Eyebrow>
            <h2>Our founding host</h2>
            <p>
              ASSET VIZION ALLIANCE has its own identity as a research and innovation network. It is
              not a university, awarding institution, registered charity or government agency, and
              it is not a separately incorporated organisation. During the founding phase,{" "}
              {organisation.company} (registered in England and Wales, Company No.{" "}
              {organisation.companyNumber}) acts as host organisation and provides administrative
              and operational support. The Alliance is distinct from the host company's own
              products, services and commercial activities.
            </p>
          </div>
        </div>
      </section>
      <MembershipCallout />
    </>
  );
}
