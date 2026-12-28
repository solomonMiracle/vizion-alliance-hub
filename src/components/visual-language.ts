// Illustrative photorealistic editorial imagery, not photographs of actual Alliance facilities.
export const editorialImages = {
  hero: "/visuals/editorial/gallery-laboratory.webp",
  research: "/visuals/editorial/precision-research.webp",
  community: "/visuals/editorial/gallery-symposium.webp",
  campus: "/visuals/editorial/gallery-campus.webp",
  evening: "/visuals/editorial/research-campus.webp",
  exchange: "/visuals/editorial/global-community.webp",
  robotics: "/visuals/editorial/hero-laboratory.webp",
} as const;
export const researchArtwork: Record<string, string> = {
  "artificial-intelligence": "/visuals/editorial/ai-research.webp",
  "robotics": editorialImages.robotics,
  "engineering-advanced-technology": editorialImages.hero,
  "electronics-embedded-systems": editorialImages.research,
  "telecommunications-digital-infrastructure": "/visuals/editorial/wireless-research.webp",
  "blockchain-emerging-digital": "/visuals/editorial/digital-infrastructure.webp",
  "science-health-sustainability": "/visuals/editorial/health-science.webp",
  "commercialisation-entrepreneurship": editorialImages.exchange,
};

// User-supplied documentary photographs. Preserve the original framing and distinguish
// conference participation from any formal role or membership in the Alliance.
export const conferencePhotos = {
  group: { src: "/visuals/conference/asset-2026-group.webp", width: 1536, height: 862, alt: "ASSET team at the conference in front of the Manchester Metropolitan University and ASSET event backdrops", caption: "ASSET team · Manchester, ASSET 2026" },
  auditorium: { src: "/visuals/conference/asset-2026-auditorium.webp", width: 1536, height: 862, alt: "ASSET team gathered in the auditorium beneath the ASSET conference title slide", caption: "ASSET team · Manchester Metropolitan University, ASSET 2026" },
  discussion: { src: "/visuals/conference/asset-2026-discussion.webp", width: 1536, height: 862, alt: "ASSET team members in conversation at the ASSET 2026 conference", caption: "ASSET team · In discussion at ASSET 2026" },
  presentation: { src: "/visuals/conference/asset-2026-presentation.webp", width: 1536, height: 1121, alt: "Research presentation on proactive power scheduling projected in a conference lecture theatre", caption: "ASSET 2026 · Research presentation" },
  speaker: { src: "/visuals/conference/asset-2026-speaker.webp", width: 1536, height: 1152, alt: "A conference presenter speaking into a microphone", caption: "Conference presentation · Supplied photograph" },
} as const;
