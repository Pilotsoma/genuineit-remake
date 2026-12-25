import type { Section } from "@/lib/catalog";

/**
 * Site photography. Every picture is an AI-generated illustration (Higgsfield), stored in
 * public/media/ as <key>-960.webp and <key>-1920.webp. They set a mood; none of them shows a
 * real GenuineIT office, employee, client or project, so they are always decorative (alt="")
 * and must not be captioned as if they did.
 */
const industryMedia = {
  "energy-utilities": "industry-energy",
  "oil-gas": "industry-oil-gas",
  manufacturing: "industry-manufacturing",
  defense: "industry-aerospace",
  banking: "industry-banking",
  insurance: "industry-insurance",
  "health-care": "industry-health",
  "pharma-life-sciences": "industry-pharma",
  government: "industry-government",
  transportation: "industry-transportation",
  communications: "industry-communications",
  retail: "industry-retail",
} as const;

const groupMedia = {
  services: {
    talent: "service-talent",
    consulting: "service-consulting",
    engineering: "service-engineering",
    managed: "service-managed",
    modernization: "service-modernization",
  },
  solutions: {
    erp: "solution-erp",
    crm: "solution-crm",
    content: "solution-content",
    "data-commerce": "solution-data",
  },
} as const;

export type MediaKey =
  | (typeof industryMedia)[keyof typeof industryMedia]
  | (typeof groupMedia.services)[keyof typeof groupMedia.services]
  | (typeof groupMedia.solutions)[keyof typeof groupMedia.solutions]
  | "overview-services"
  | "overview-solutions"
  | "overview-industries"
  | "hero"
  | "about"
  | "careers"
  | "contact";

const overviewMedia: Record<Section, MediaKey> = {
  services: "overview-services",
  solutions: "overview-solutions",
  industries: "overview-industries",
};

export function groupPhoto(section: Section, group: string): MediaKey {
  if (section === "industries") return overviewMedia.industries;
  return (groupMedia[section] as Record<string, MediaKey>)[group] ?? overviewMedia[section];
}

/** Picture for a detail page: its own, else its group's, else the section overview's. */
export function pageMedia(section: Section, slug: string, group: string): MediaKey {
  if (section === "industries") return (industryMedia as Record<string, MediaKey>)[slug] ?? overviewMedia.industries;
  return groupPhoto(section, group);
}

export function mediaSrc(key: MediaKey, width: 960 | 1920) {
  return `/media/${key}-${width}.webp`;
}
