import { SPECIALTIES } from "./specialties";
import { PROTOCOLS } from "./protocols";
import { PHARMACOLOGY } from "./pharmacology";
import { INSTRUMENTS, MATERIALS } from "./equipment";
import { RADIOLOGY, LIBRARY, FORMATIONS } from "./knowledge";
import type { AcademyModule } from "./types";

/** Modules served by the generic AcademyModule renderer. */
export const ACADEMY_MODULES = {
  specialties: SPECIALTIES,
  protocols: PROTOCOLS,
  pharmacology: PHARMACOLOGY,
  instruments: INSTRUMENTS,
  materials: MATERIALS,
  radiology: RADIOLOGY,
  library: LIBRARY,
  formations: FORMATIONS,
} satisfies Record<string, AcademyModule>;

export type AcademyKey = keyof typeof ACADEMY_MODULES;

export { CLINICAL_CASES, EXAM_MCQS } from "./cases";
export { DOC_TEMPLATES } from "./documents";
export type { AcademyModule } from "./types";
