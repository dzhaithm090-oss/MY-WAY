/**
 * Dental Academy configuration — the single source of truth for which libraries
 * exist, which icon and fields each one uses, and the specialty taxonomy. Both
 * the UI (cards, forms, filters) and search read from here, so adding a field or
 * a section never means touching storage or sync.
 */
import {
  BookOpen,
  Video,
  NotebookPen,
  Stethoscope,
  Library,
  ListChecks,
  Wrench,
  ScanLine,
  FlaskConical,
  AlertTriangle,
  Layers,
  ClipboardList,
  Images,
  Pill,
  type LucideIcon,
} from "lucide-react";
import type { DentalCategory, DentalSection } from "@/lib/db/types";

/** Specialty taxonomy, in display order. Labels come from `dental.categories`. */
export const DENTAL_CATEGORIES: DentalCategory[] = [
  "endodontie",
  "prothese-fixe",
  "prothese-amovible",
  "dentisterie-conservatrice",
  "parodontologie",
  "implantologie",
  "chirurgie-orale",
  "orthodontie",
  "pedodontie",
  "pathologie-buccale",
  "occlusodontie",
  "imagerie-radiologie",
];

export interface SectionField {
  /** Matches a key in `dental.fields` and in the item's `fields` map. */
  key: string;
  multiline?: boolean;
}

export interface SectionConfig {
  key: DentalSection;
  icon: LucideIcon;
  hasFiles: boolean;
  hasLinks: boolean;
  hasCategory: boolean;
  /** Images-only attachments (gallery/radiology); docs allowed otherwise. */
  imagesOnly?: boolean;
  fields: SectionField[];
}

/** Every library, in the order shown on the Dental Academy home. */
export const DENTAL_SECTIONS: SectionConfig[] = [
  { key: "lessons", icon: BookOpen, hasFiles: true, hasLinks: true, hasCategory: true, fields: [{ key: "description", multiline: true }] },
  { key: "videos", icon: Video, hasFiles: true, hasLinks: true, hasCategory: true, fields: [{ key: "description", multiline: true }] },
  { key: "notes", icon: NotebookPen, hasFiles: true, hasLinks: true, hasCategory: true, fields: [{ key: "body", multiline: true }] },
  { key: "cases", icon: Stethoscope, hasFiles: true, hasLinks: false, hasCategory: true, fields: [{ key: "diagnosis", multiline: true }, { key: "notes", multiline: true }] },
  { key: "references", icon: Library, hasFiles: true, hasLinks: true, hasCategory: true, fields: [{ key: "author" }, { key: "notes", multiline: true }] },
  { key: "protocols", icon: ListChecks, hasFiles: true, hasLinks: true, hasCategory: true, fields: [{ key: "steps", multiline: true }, { key: "instruments", multiline: true }, { key: "materials", multiline: true }, { key: "notes", multiline: true }, { key: "mistakes", multiline: true }] },
  { key: "instruments", icon: Wrench, hasFiles: true, hasLinks: false, hasCategory: true, fields: [{ key: "uses", multiline: true }, { key: "notes", multiline: true }] },
  { key: "radiology", icon: ScanLine, hasFiles: true, hasLinks: false, hasCategory: true, imagesOnly: true, fields: [{ key: "interpretation", multiline: true }, { key: "notes", multiline: true }] },
  { key: "materials", icon: FlaskConical, hasFiles: true, hasLinks: false, hasCategory: true, fields: [{ key: "properties", multiline: true }, { key: "uses", multiline: true }, { key: "advantages", multiline: true }, { key: "disadvantages", multiline: true }, { key: "notes", multiline: true }] },
  { key: "mistakes", icon: AlertTriangle, hasFiles: true, hasLinks: false, hasCategory: true, fields: [{ key: "whatHappened", multiline: true }, { key: "lessonLearned", multiline: true }] },
  { key: "flashcards", icon: Layers, hasFiles: true, hasLinks: false, hasCategory: true, fields: [{ key: "question", multiline: true }, { key: "answer", multiline: true }] },
  { key: "treatment", icon: ClipboardList, hasFiles: true, hasLinks: false, hasCategory: true, fields: [{ key: "diagnosis", multiline: true }, { key: "options", multiline: true }, { key: "alternatives", multiline: true }, { key: "stages", multiline: true }] },
  { key: "gallery", icon: Images, hasFiles: true, hasLinks: false, hasCategory: true, imagesOnly: true, fields: [{ key: "notes", multiline: true }] },
  { key: "pharma", icon: Pill, hasFiles: true, hasLinks: true, hasCategory: true, fields: [
    { key: "genericName" },
    { key: "commercial" },
    { key: "indications", multiline: true },
    { key: "mechanism", multiline: true },
    { key: "dosage", multiline: true },
    { key: "contraindications", multiline: true },
    { key: "interactions", multiline: true },
    { key: "adverseEffects", multiline: true },
    { key: "dentalUse", multiline: true },
  ] },
];

const BY_KEY = new Map(DENTAL_SECTIONS.map((s) => [s.key, s]));

export function sectionConfig(key: DentalSection): SectionConfig {
  const s = BY_KEY.get(key);
  if (!s) throw new Error(`Unknown dental section: ${key}`);
  return s;
}
