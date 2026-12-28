import type { ArticleSummary } from "./content";
import { expandedReferences } from "./publication-records";

export type PublicationReference = {
  title: string;
  authors: string;
  venue: string;
  year: number;
  type: "Journal article" | "Conference paper" | "Book" | "Edited book" | "Book chapter" | "Preprint" | "Conference programme" | "Publication";
  theme: string;
  doi?: string;
  isbn?: string;
  status?: "Published" | "Preprint" | "Programme listing" | "Author-listed";
  note?: string;
  source: string;
};

// Curated bibliographic references verified against publisher or institutional
// repositories. These are external works, not claims of Alliance-funded research.
// Additional editable records are managed in the existing Publication category.
const telecomAuthors =
  "Miracle Agholor, Sunday Cookey Ekpo, Stanislus Tochukwu Ukwuani, Leandra De Almeida, Zacheous Aasa, Fanuel Elias, Chinonyerem Oreoluwa Nwankwo, Iresh Ubesiri Narayana, Michael Ejim, Mehmood Ul Haq, Ekemini Ituen, Stephen Alabi";

export const publicationReferences: readonly PublicationReference[] = [
  {
    title:
      "AI-Enabled Wake Scheduling for Low-Power IoT Devices: Simulated Benchmarks for Event-Driven NB-IoT Traffic and Beam-Sweep Paging",
    authors: telecomAuthors.replace("Mehmood Ul Haq", "Muhammad Mehmood Ul Haq"),
    venue: "Telecom, 7(6), 157",
    year: 2026,
    type: "Journal article",
    theme: "AI, IoT and telecommunications",
    doi: "10.3390/telecom7060157",
    source: "https://www.mdpi.com/2673-4001/7/6/157",
  },
  {
    title:
      "Wireless Power Transfer Scheduling and Aperture Sharing for FR3 Ultra-Massive MIMO 6G Base Stations: A Reproducible Benchmark of Heuristic and Learning-Based Policies",
    authors: telecomAuthors,
    venue: "Telecom, 7(6), 153",
    year: 2026,
    type: "Journal article",
    theme: "6G and wireless power",
    doi: "10.3390/telecom7060153",
    source: "https://www.mdpi.com/2673-4001/7/6/153",
  },
  {
    title:
      "An Explainable Multimodal Framework for Breast Ultrasound Report Generation Using Vision-Language Transformers",
    authors: "Prashanth Gowda Attahalli Shivakumar, Azhar Mahmood, Shaheen Khatoon",
    venue: "Journal of Imaging, 12(8), 338",
    year: 2026,
    type: "Journal article",
    theme: "AI and healthcare",
    doi: "10.3390/jimaging12080338",
    source: "https://pubmed.ncbi.nlm.nih.gov/42645937/",
  },
  {
    title:
      "Automated Radiological Report Generation from Breast Ultrasound Images Using Vision and Language Transformers",
    authors: "Shaheen Khatoon, Azhar Mahmood",
    venue: "Journal of Imaging, 12(2), 68",
    year: 2026,
    type: "Journal article",
    theme: "AI and healthcare",
    doi: "10.3390/jimaging12020068",
    source: "https://pubmed.ncbi.nlm.nih.gov/41745433/",
  },
  {
    title:
      "Decentralized Healthcare Crowdfunding: Leveraging Smart Contracts for Global Medical Research and Treatment",
    authors: "Miracle Agholor, Shaheen Khatoon, Mhd Saeed Sharif",
    venue:
      "2024 IEEE International Conference on Innovation and Intelligence for Informatics, Computing, and Technologies (3ICT), pp. 771–776; published online 2025",
    year: 2024,
    type: "Conference paper",
    theme: "Blockchain and healthcare",
    doi: "10.1109/3ict64318.2024.10824646",
    source: "https://uel-repository.worktribe.com/output/440358",
  },
  ...expandedReferences,
];

export function publicationKey(p: PublicationReference) {
  return p.doi ?? p.isbn ?? normalisePublicationTitle(p.title);
}

export function publicationUrl(p: PublicationReference) {
  return p.doi ? doiUrl(p.doi) : p.source;
}

export function doiUrl(doi: string) {
  return `https://doi.org/${doi}`;
}

export function normalisePublicationTitle(value: string) {
  return value
    .toLocaleLowerCase("en-GB")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

export function matchesPublication(query: string, values: readonly string[]) {
  const words = normalisePublicationTitle(query).split(/\s+/).filter(Boolean);
  const text = normalisePublicationTitle(values.join(" "));
  return words.every((word) => text.includes(word));
}

// Keep article content plain text. Only explicitly labelled HTTPS source URLs
// are rendered as links; arbitrary markup and unsafe schemes are never parsed.
export function publicationSource(body: string): string | undefined {
  const match = body.match(/^Source:\s*(https:\/\/[^\s]+)\s*$/im);
  if (!match?.[1]) return undefined;
  try {
    const url = new URL(match[1]);
    if (url.protocol !== "https:" || url.username || url.password) return undefined;
    return url.href;
  } catch {
    return undefined;
  }
}

export function additionalPublications(items: ArticleSummary[]) {
  const titles = new Set(publicationReferences.map((p) => normalisePublicationTitle(p.title)));
  return items.filter(
    (item) => item.category === "Publication" && !titles.has(normalisePublicationTitle(item.title)),
  );
}
