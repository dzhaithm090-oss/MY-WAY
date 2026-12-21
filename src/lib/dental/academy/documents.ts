import type { Tri } from "./types";

/**
 * Professional editable medical-document templates. Templates contain
 * {{placeholders}} the user fills in; the app NEVER invents patient data,
 * signatures or credentials — those are left as fields for the clinician.
 */

export interface DocField {
  key: string;
  label: Tri;
  multiline?: boolean;
}

export interface DocTemplate {
  id: string;
  group: string;
  title: Tri;
  /** LEARN: purpose and when to use it. */
  purpose: Tri;
  instructions: Tri[];
  /** PERSONALIZE: fields to fill. */
  fields: DocField[];
  /** MODEL: template text (fr) with {{field.key}} placeholders. */
  body: { fr: string; ar: string };
}

const common: DocField[] = [
  { key: "dentist", label: { fr: "Nom du praticien", ar: "اسم الطبيب", en: "Practitioner name" } },
  { key: "patient", label: { fr: "Nom du patient", ar: "اسم المريض", en: "Patient name" } },
  { key: "date", label: { fr: "Date", ar: "التاريخ", en: "Date" } },
];

export const DOC_TEMPLATES: DocTemplate[] = [
  {
    id: "doc-ordonnance",
    group: "prescription",
    title: { fr: "Ordonnance médicale", ar: "وصفة طبية", en: "Medical prescription" },
    purpose: { fr: "Prescrire des médicaments au patient après un acte ou pour une pathologie bucco-dentaire.", ar: "وصف الأدوية للمريض بعد إجراء أو لعلّة فموية.", en: "Prescribe medication after a procedure or for an oral condition." },
    instructions: [
      { fr: "Vérifier allergies, antécédents et interactions avant de prescrire.", ar: "التحقّق من التحسّس والسوابق والتداخلات قبل الوصف.", en: "Check allergies, history and interactions before prescribing." },
      { fr: "Indiquer DCI, dose, voie, fréquence et durée.", ar: "ذكر الاسم العلمي والجرعة والطريق والتكرار والمدّة.", en: "State INN, dose, route, frequency and duration." },
    ],
    fields: [...common, { key: "medications", label: { fr: "Médicaments (DCI, dose, durée)", ar: "الأدوية (الاسم، الجرعة، المدّة)", en: "Medications (INN, dose, duration)" }, multiline: true }],
    body: {
      fr: "ORDONNANCE\n\nDr {{dentist}}\nDate : {{date}}\n\nPatient : {{patient}}\n\nPrescription :\n{{medications}}\n\nSignature et cachet :",
      ar: "وصفة طبية\n\nالطبيب: {{dentist}}\nالتاريخ: {{date}}\n\nالمريض: {{patient}}\n\nالموصوف:\n{{medications}}\n\nالتوقيع والختم:",
    },
  },
  {
    id: "doc-orientation-medecin",
    group: "referral",
    title: { fr: "Orientation vers le médecin traitant", ar: "إحالة إلى الطبيب المعالج", en: "Referral to the treating physician" },
    purpose: { fr: "Informer le médecin traitant et demander un avis avant un acte à risque.", ar: "إعلام الطبيب المعالج وطلب رأيه قبل إجراء ذي خطورة.", en: "Inform the physician and request advice before a risky procedure." },
    instructions: [
      { fr: "Résumer le motif, l'acte envisagé et la question posée.", ar: "تلخيص السبب والإجراء المزمع والسؤال المطروح.", en: "Summarize the reason, planned procedure and the question asked." },
    ],
    fields: [...common, { key: "reason", label: { fr: "Motif / question", ar: "السبب / السؤال", en: "Reason / question" }, multiline: true }],
    body: {
      fr: "Cher Confrère,\n\nJe vous adresse mon patient {{patient}} pour avis.\n\nMotif : {{reason}}\n\nJe vous remercie de votre retour.\n\nDr {{dentist}} — {{date}}",
      ar: "زميلي العزيز،\n\nأحيل إليكم المريض {{patient}} لطلب الرأي.\n\nالسبب: {{reason}}\n\nشكراً لتعاونكم.\n\nالطبيب {{dentist}} — {{date}}",
    },
  },
  {
    id: "doc-orientation-specialiste",
    group: "referral",
    title: { fr: "Orientation vers un spécialiste", ar: "إحالة إلى أخصّائي", en: "Referral to a specialist" },
    purpose: { fr: "Adresser le patient à un spécialiste (chirurgie, orthodontie, etc.).", ar: "إحالة المريض إلى أخصّائي (جراحة، تقويم، إلخ).", en: "Refer the patient to a specialist (surgery, orthodontics, etc.)." },
    instructions: [{ fr: "Préciser la spécialité, le motif et les examens déjà réalisés.", ar: "تحديد التخصّص والسبب والفحوص المنجزة.", en: "Specify the specialty, the reason and exams already done." }],
    fields: [...common, { key: "specialty", label: { fr: "Spécialité", ar: "التخصّص", en: "Specialty" } }, { key: "reason", label: { fr: "Motif", ar: "السبب", en: "Reason" }, multiline: true }],
    body: {
      fr: "Cher Confrère ({{specialty}}),\n\nJe vous adresse {{patient}} pour prise en charge.\n\nMotif : {{reason}}\n\nConfraternellement,\nDr {{dentist}} — {{date}}",
      ar: "زميلي العزيز ({{specialty}})،\n\nأحيل إليكم {{patient}} للتكفّل.\n\nالسبب: {{reason}}\n\nمع التحية،\nالطبيب {{dentist}} — {{date}}",
    },
  },
  {
    id: "doc-certificat",
    group: "certificate",
    title: { fr: "Certificat médical", ar: "شهادة طبية", en: "Medical certificate" },
    purpose: { fr: "Attester de soins réalisés ou d'une incapacité temporaire.", ar: "إثبات علاج مُنجز أو عجز مؤقّت.", en: "Attest to care provided or a temporary incapacity." },
    instructions: [
      { fr: "Rédiger des faits constatés uniquement ; ne jamais antidater.", ar: "كتابة الوقائع المعاينة فقط؛ ودون تأريخ رجعي.", en: "State observed facts only; never backdate." },
    ],
    fields: [...common, { key: "statement", label: { fr: "Constatation", ar: "المعاينة", en: "Statement" }, multiline: true }],
    body: {
      fr: "CERTIFICAT MÉDICAL\n\nJe soussigné(e) Dr {{dentist}} certifie avoir examiné {{patient}} ce jour et constaté :\n\n{{statement}}\n\nCertificat remis en main propre pour faire valoir ce que de droit.\n\nFait le {{date}}\nSignature :",
      ar: "شهادة طبية\n\nأنا الموقّع أدناه الطبيب {{dentist}} أشهد بأنّني فحصت {{patient}} هذا اليوم وعاينت:\n\n{{statement}}\n\nسُلّمت هذه الشهادة لصاحبها لاستعمالها عند الاقتضاء.\n\nحُرّر في {{date}}\nالتوقيع:",
    },
  },
  {
    id: "doc-cr-operatoire",
    group: "report",
    title: { fr: "Compte rendu opératoire", ar: "تقرير عملية", en: "Operative report" },
    purpose: { fr: "Documenter un acte chirurgical réalisé.", ar: "توثيق إجراء جراحي مُنجز.", en: "Document a surgical procedure performed." },
    instructions: [{ fr: "Décrire l'acte, l'anesthésie, les constatations et les suites.", ar: "وصف الإجراء والتخدير والمعاينات والمآل.", en: "Describe the procedure, anesthesia, findings and aftercare." }],
    fields: [...common, { key: "procedure", label: { fr: "Acte réalisé", ar: "الإجراء المُنجز", en: "Procedure performed" }, multiline: true }, { key: "followup", label: { fr: "Suites et consignes", ar: "المآل والتعليمات", en: "Aftercare and instructions" }, multiline: true }],
    body: {
      fr: "COMPTE RENDU OPÉRATOIRE\n\nPraticien : Dr {{dentist}}\nPatient : {{patient}}\nDate : {{date}}\n\nActe : {{procedure}}\n\nSuites et consignes : {{followup}}\n\nSignature :",
      ar: "تقرير عملية\n\nالطبيب: {{dentist}}\nالمريض: {{patient}}\nالتاريخ: {{date}}\n\nالإجراء: {{procedure}}\n\nالمآل والتعليمات: {{followup}}\n\nالتوقيع:",
    },
  },
  {
    id: "doc-demande-examen",
    group: "referral",
    title: { fr: "Demande d'examens complémentaires", ar: "طلب فحوص مكمّلة", en: "Request for complementary exams" },
    purpose: { fr: "Demander un examen (radiographie, biologie) à un confrère/laboratoire.", ar: "طلب فحص (أشعة، تحاليل) من زميل/مخبر.", en: "Request an exam (imaging, labs) from a colleague/lab." },
    instructions: [{ fr: "Préciser l'examen demandé et le renseignement clinique.", ar: "تحديد الفحص المطلوب والمعلومة السريرية.", en: "Specify the requested exam and the clinical information." }],
    fields: [...common, { key: "exam", label: { fr: "Examen demandé", ar: "الفحص المطلوب", en: "Requested exam" }, multiline: true }],
    body: {
      fr: "DEMANDE D'EXAMEN\n\nPraticien : Dr {{dentist}}\nPatient : {{patient}}\nDate : {{date}}\n\nExamen demandé / renseignement clinique :\n{{exam}}\n\nSignature :",
      ar: "طلب فحص\n\nالطبيب: {{dentist}}\nالمريض: {{patient}}\nالتاريخ: {{date}}\n\nالفحص المطلوب / المعلومة السريرية:\n{{exam}}\n\nالتوقيع:",
    },
  },
];
