import type { Database } from "@/integrations/supabase/types";
type Tables = Database["public"]["Tables"];
export type Research = Tables["research_content"]["Row"];
export type Application = Tables["membership_applications"]["Row"];
export type Enquiry = Tables["enquiries"]["Row"];
export type Partnership = Tables["partnership_enquiries"]["Row"];
export type Article = Tables["articles"]["Row"];
export type AffiliatedMember = Tables["affiliated_members"]["Row"];
export type ArticleSummary = Pick<
  Article,
  "slug" | "title" | "category" | "author_name" | "author_role" | "summary" | "published_at"
>;

export const siteUrl = "https://vizionalliance.org";
export const allianceName = "ASSET VIZION ALLIANCE";
export const tagline = "Connecting Minds. Advancing Innovation. Transforming the Future.";

// Proposed membership categories. Descriptions state intended audience only: no fees,
// benefits or privileges are published until the owner approves the policies.
export const membershipCategories = [
  {
    name: "Individual Members",
    audience:
      "Professionals, practitioners, independent innovators and others with a genuine interest in research, technology and innovation.",
    purpose: "To take part in the network in a personal capacity and contribute experience.",
  },
  {
    name: "Research and Academic Members",
    audience:
      "Professors, lecturers, research fellows, research scientists, postdoctoral and doctoral researchers, and experienced independent researchers.",
    purpose: "To connect scholarly work with collaborators across disciplines and countries.",
  },
  {
    name: "Technical and Innovation Members",
    audience:
      "Engineers, software developers, AI professionals, inventors, product designers, founders and technology entrepreneurs.",
    purpose:
      "To bring technical and practical expertise to collaborative development. Academic qualifications are not a requirement.",
  },
  {
    name: "Institutional Members",
    audience: "Universities, higher education institutions, research institutes and laboratories.",
    purpose: "To explore institution-level collaboration in research and knowledge exchange.",
  },
  {
    name: "Corporate and Industry Members",
    audience: "Technology companies, engineering organisations, manufacturers and startups.",
    purpose: "To connect industry challenges and capabilities with research and innovation.",
  },
  {
    name: "Strategic Partners",
    audience:
      "Organisations wishing to work with the Alliance on its long-term development and programmes.",
    purpose:
      "To develop a closer working relationship, agreed case by case. An application does not create a partnership.",
  },
  {
    name: "Honorary and Distinguished Members",
    audience: "Individuals recognised for exceptional contribution to research or innovation.",
    purpose:
      "A proposed category of recognition. The criteria and process have not yet been approved.",
  },
] as const;
export const categories = [
  "Individual Members",
  "Research and Academic Members",
  "Technical and Innovation Members",
  "Institutional Members",
  "Corporate and Industry Members",
  "Strategic Partners",
  "Honorary and Distinguished Members",
] as const;
export const enquiryKinds = [
  "General Enquiries",
  "Membership Enquiries",
  "Institutional Partnerships",
  "Research Collaboration",
  "Technical and Innovation Collaboration",
  "Media and Events",
  "Programmes and Initiatives",
] as const;
export type EnquiryKind = (typeof enquiryKinds)[number];
export const organisationTypes = [
  "University or higher education institution",
  "Research institute or laboratory",
  "Technology company",
  "Engineering organisation",
  "Startup or innovation business",
  "Independent researcher or innovator",
  "Professional association",
  "International development or innovation organisation",
  "Other",
] as const;
export const collaborationAreas = [
  "Joint research",
  "Academic collaboration",
  "Technology development",
  "Innovation programmes",
  "International projects",
  "Knowledge exchange",
] as const;
export const articleCategories = [
  "Research update",
  "Announcement",
  "Expert insight",
  "Interview",
  "Case study",
  "Conference report",
  "Project update",
  "Publication",
] as const;

export const objectives = [
  "Promote international research collaboration.",
  "Connect universities, research institutions and industry.",
  "Support multidisciplinary research and innovation.",
  "Encourage practical technological development.",
  "Facilitate academic-industry partnerships.",
  "Promote innovation commercialisation.",
  "Support emerging researchers and innovators.",
  "Encourage international funding and collaborative projects.",
  "Promote responsible and sustainable innovation.",
  "Build a global network of knowledge and expertise.",
] as const;

export type ProgrammeStatus = "Proposed" | "In Development" | "Active" | "Completed";
export const programmes: readonly {
  name: string;
  status: ProgrammeStatus;
  description: string;
  participants: string;
  objectives: string;
  opportunities: string;
}[] = [
  {
    name: "International Research Collaboration Programme",
    status: "Proposed",
    description:
      "A framework to help researchers in different countries find one another, shape shared questions and develop joint research.",
    participants: "Researchers, research groups, universities and research institutes.",
    objectives:
      "To encourage multidisciplinary, cross-border research and widen participation from underrepresented research communities.",
    opportunities: "Joint research proposals, co-authored work and shared research agendas.",
  },
  {
    name: "Emerging Technology and Innovation Programme",
    status: "Proposed",
    description:
      "A programme focused on the practical development of emerging technologies, from early concept to working prototype.",
    participants: "Engineers, developers, inventors, startups and technology companies.",
    objectives:
      "To support applied innovation in areas such as AI, robotics, electronics and digital systems.",
    opportunities: "Prototype development, technical working groups and technology showcases.",
  },
  {
    name: "Academic–Industry Collaboration Programme",
    status: "Proposed",
    description:
      "A route for companies and academic teams to work on real industry challenges together.",
    participants: "Universities, research teams, companies, manufacturers and industry bodies.",
    objectives:
      "To bridge academic knowledge and practical implementation, and to make collaboration easier to start.",
    opportunities: "Industry-defined challenges, applied research projects and placements.",
  },
  {
    name: "Global Research and Innovation Forum",
    status: "Proposed",
    description:
      "A recurring forum intended to bring the network together to share work, exchange ideas and form collaborations.",
    participants: "Members, partner organisations, invited speakers and the wider community.",
    objectives: "To give research and innovation an international platform for exchange.",
    opportunities: "Presentations, panels, workshops and partnership meetings.",
  },
  {
    name: "Researcher and Innovator Development Programme",
    status: "Proposed",
    description:
      "Development support for emerging researchers and innovators, including those outside traditional academic routes.",
    participants: "Early-career researchers, students, new founders and emerging innovators.",
    objectives: "To support mentorship, skills and professional development across the network.",
    opportunities: "Mentoring, seminars, skills sessions and peer networks.",
  },
  {
    name: "Technology Commercialisation and Knowledge Exchange Programme",
    status: "Proposed",
    description:
      "A programme to help research results and inventions move towards practical use, products and ventures.",
    participants: "Researchers, inventors, founders, investors and technology transfer teams.",
    objectives: "To promote the translation of knowledge into practical outcomes.",
    opportunities: "Commercialisation guidance, industry introductions and knowledge exchange.",
  },
];

// chair holds a name only once the appointment is confirmed and authorised for publication;
// an empty chair is shown as "To be announced".
export const governanceBodies: readonly {
  name: string;
  chairTitle: string;
  chair: string;
  purpose: string;
  responsibilities: readonly string[];
  membership: string;
}[] = [
  {
    name: "Academic Council",
    chairTitle: "Chair, Academic Council",
    chair: "Dr Sunday Cookey Ekpo",
    purpose: "Academic leadership, research direction and scholarly collaboration.",
    responsibilities: [
      "Research priorities.",
      "Academic quality and integrity.",
      "University and research institution collaboration.",
      "Research publications.",
      "Academic events and knowledge exchange.",
      "Researcher development.",
    ],
    membership:
      "Membership may include professors, lecturers, research fellows, research scientists, postdoctoral researchers and experienced independent researchers.",
  },
  {
    name: "Technical and Innovation Board",
    chairTitle: "Chair, Technical and Innovation Board",
    chair: "",
    purpose: "Technology development, applied innovation and commercialisation.",
    responsibilities: [
      "Emerging technologies.",
      "Artificial intelligence and robotics.",
      "Engineering and product development.",
      "Prototyping and technical innovation.",
      "Industry collaboration.",
      "Technology transfer and commercialisation.",
    ],
    membership:
      "Membership may include software engineers, AI professionals, inventors, entrepreneurs, technology founders, engineers, product designers and industry professionals. Academic qualifications are not a universal requirement.",
  },
  {
    name: "International Advisory Board",
    chairTitle: "Chair, International Advisory Board",
    chair: "",
    purpose: "International strategy, institutional relationships and global development.",
    responsibilities: [
      "International partnerships.",
      "Global expansion.",
      "Strategic advice.",
      "Institutional relations.",
      "International representation.",
      "Funding and sponsorship opportunities.",
    ],
    membership:
      "Membership may include university leaders, academics, research directors, entrepreneurs, business executives, policy advisers and recognised innovation leaders.",
  },
];
export const chairName = (chair: string) => chair || "To be announced";

export const organisationSchemaId = `${siteUrl}/#organisation`;
const websiteSchemaId = `${siteUrl}/#website`;

export function jsonLdScript(value: unknown) {
  return {
    type: "application/ld+json",
    // Prevent stored titles or summaries from closing the script element.
    children: JSON.stringify(value).replace(/</g, "\\u003c"),
  };
}

function pageStructuredData(title: string, description: string, path: string) {
  const url = `${siteUrl}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organisationSchemaId,
        name: allianceName,
        url: siteUrl,
        description: "International research, innovation and collaboration network.",
        email: organisation.email,
        founder: [
          { "@type": "Person", name: founder.name },
          ...publishedCoFounders.map((person) => ({ "@type": "Person", name: person.name })),
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteSchemaId,
        name: allianceName,
        url: siteUrl,
        publisher: { "@id": organisationSchemaId },
        inLanguage: "en-GB",
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        name: title,
        description,
        url,
        isPartOf: { "@id": websiteSchemaId },
        about: { "@id": organisationSchemaId },
        inLanguage: "en-GB",
      },
    ],
  };
}

export function pageHead(title: string, description: string, privatePage = false, path?: string) {
  const fullTitle = `${title} | ${allianceName}`;
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(path === undefined ? [] : [{ property: "og:url", content: `${siteUrl}${path}` }]),
      ...(privatePage ? [{ name: "robots", content: "noindex, nofollow" }] : []),
    ],
    links: path === undefined ? [] : [{ rel: "canonical", href: `${siteUrl}${path}` }],
    scripts:
      privatePage || path === undefined
        ? []
        : [jsonLdScript(pageStructuredData(fullTitle, description, path))],
  };
}
// Owner-verified organisation details. linkedInUrl and charterUrl stay empty until supplied;
// pages hide those links while they are empty.
const linkedInUrl: string = "";
const charterUrl: string = "";
export const organisation = {
  company: "VizionMinds Ltd",
  companyNumber: "16939575",
  addressLines: ["170 West Road", "Westcliff-on-Sea", "SS0 9DD", "United Kingdom"],
  email: "info@vizionalliance.org",
  vizionMindsUrl: "https://www.viziontechnology.com",
  linkedInUrl,
  charterUrl,
};
export const founder = { name: "Miracle Agholor", role: "Founder and Global Coordinator" } as const;
// Named on Governance at the owner's instruction (12 December 2026). Other chairs stay
// "To be announced" until confirmed and authorised for publication.
export const publishedCoFounders: readonly { name: string; role: string }[] = [
  { name: "Dr Sunday Cookey Ekpo", role: "Co-founder and Chair, Academic Council" },
  { name: "Michael Ejim", role: "Co-founder" },
  { name: "Engr Stanislus Tochukwu Ukwuani", role: "Co-founder" },
];
