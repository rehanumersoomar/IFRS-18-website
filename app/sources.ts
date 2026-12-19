// The IFRS Foundation pages that every fact on this site comes from.
// Each page of the site lists the ones it uses at the bottom.
// The number after a sentence (for example [3]) points to this list.

export type Source = {
  id: number;
  title: string;
  url: string;
};

export const SOURCES: Source[] = [
  {
    id: 1,
    title: "IFRS Foundation — IFRS 18 Presentation and Disclosure in Financial Statements (standard page)",
    url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/",
  },
  {
    id: 2,
    title: "IFRS Foundation — Supporting materials for IFRS 18",
    url: "https://www.ifrs.org/supporting-implementation/supporting-materials-by-ifrs-standards/ifrs-18/",
  },
  {
    id: 3,
    title: "IFRS Foundation — Project Summary: IFRS 18, April 2024 (PDF)",
    url: "https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/projectsummary-ifrs18-april2024.pdf",
  },
];

// Finds a source by its number, e.g. getSource(3)
export function getSource(id: number): Source {
  const source = SOURCES.find((s) => s.id === id);
  if (!source) {
    throw new Error(`No source with number ${id}`);
  }
  return source;
}
