import type { Lesson } from "../data/lessons";
export const learningTerms = [
  {
    abbreviation: "HMI",
    full: "human-machine interface",
    glossary: "HMI",
    plural: true,
  },
  {
    abbreviation: "MOC",
    full: "Management of Change",
    glossary: "Management of Change",
  },
  {
    abbreviation: "AHU",
    full: "air-handling unit",
    glossary: "AHU",
    plural: true,
  },
  {
    abbreviation: "HVAC",
    full: "heating, ventilation, and air conditioning",
    glossary: "HVAC",
  },
  { abbreviation: "BAS", full: "building automation system", glossary: "BAS" },
  { abbreviation: "BMS", full: "building management system", glossary: "BMS" },
  {
    abbreviation: "SCADA",
    full: "supervisory control and data acquisition",
    glossary: "SCADA",
  },
  {
    abbreviation: "RTU",
    full: "remote terminal unit",
    glossary: "RTU",
    plural: true,
  },
  {
    abbreviation: "BACnet",
    full: "Building Automation and Control Networks",
    glossary: "BACnet",
  },
  { abbreviation: "3D", full: "three-dimensional", glossary: "3D" },
] as const;
export interface LearningSegment {
  text: string;
  term?: string;
}
export function glossarySlug(term: string): string {
  return term
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
const escape = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
// Do not expand equipment tags (AHU-01) or standard identifiers (ISA-101).
const patterns = learningTerms
  .flatMap((term) => [
    `${escape(term.full)}${"plural" in term ? "s?" : ""}(?:\\s*\\(${escape(term.abbreviation)}${"plural" in term ? "s?" : ""}\\))?`,
    `${escape(term.abbreviation)}${"plural" in term ? "s?" : ""}`,
  ])
  .sort((a, b) => b.length - a.length);
const pattern = new RegExp(`\\b(?:${patterns.join("|")})(?![a-z0-9-])`, "gi");
export function createTermAnnotator() {
  const seen = new Set<string>();
  return (text: string): LearningSegment[] => {
    const segments: LearningSegment[] = [];
    let position = 0;
    for (const match of text.matchAll(pattern)) {
      const raw = match[0],
        index = match.index!;
      const term = learningTerms.find(
        (item) =>
          raw.toLowerCase().startsWith(item.full.toLowerCase()) ||
          raw.toLowerCase() === item.abbreviation.toLowerCase() ||
          ("plural" in item &&
            raw.toLowerCase() === `${item.abbreviation}s`.toLowerCase()),
      );
      if (!term || seen.has(term.abbreviation)) continue;
      if (index > position)
        segments.push({ text: text.slice(position, index) });
      seen.add(term.abbreviation);
      const fullMention = raw.toLowerCase().startsWith(term.full.toLowerCase());
      const plural =
        !fullMention && raw.toLowerCase().endsWith("s") && "plural" in term;
      let full = term.full + (plural ? "s" : "");
      if (index === 0 || /[.!?]\s+$/.test(text.slice(0, index)))
        full = full[0]!.toUpperCase() + full.slice(1);
      const fullPlural =
        "plural" in term &&
        raw.replace(/\s*\([^)]*\)$/, "").toLowerCase() ===
          `${term.full}s`.toLowerCase();
      const abbreviation = term.abbreviation + (fullPlural ? "s" : "");
      const expanded = fullMention
        ? /\([^)]*\)$/.test(raw)
          ? raw
          : `${raw} (${abbreviation})`
        : `${full} (${raw})`;
      segments.push({ text: expanded, term: term.glossary });
      position = index + raw.length;
    }
    if (position < text.length) segments.push({ text: text.slice(position) });
    return segments.length ? segments : [{ text }];
  };
}
export function annotateLesson(lesson: Lesson) {
  const annotate = createTermAnnotator();
  return {
    summary: annotate(lesson.summary),
    sections: lesson.sections.map((section) => annotate(section.text)),
    cards: lesson.cards?.map((card) =>
      card.items.map((item) => annotate(item)),
    ),
    example: annotate(lesson.example),
    exercise: annotate(lesson.exercise),
    takeaway: annotate(lesson.takeaway),
  };
}
