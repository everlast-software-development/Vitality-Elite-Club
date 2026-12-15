import { treatmentCategories } from "./treatments";

export type Option = { value: string; label: string };
export type OptionGroup = { label: string; options: Option[] };

/** What a visitor can book a consultation about. Values are "kind:slug". */
export const interestGroups: OptionGroup[] = [
  { label: "General", options: [{ value: "general", label: "Not sure yet — I'd like advice" }] },
  ...treatmentCategories.map((c) => ({
    label: c.title,
    options: [
      { value: `treatment:${c.slug}`, label: `${c.title} — any` },
      ...c.treatments.map((t) => ({ value: `treatment:${t.slug}`, label: t.name })),
    ],
  })),
];

export const interestValues = new Set(interestGroups.flatMap((g) => g.options.map((o) => o.value)));

/** Maps ?treatment= from booking links to a select value. */
export function interestFromParams(treatment: string | null) {
  const v = treatment ? `treatment:${treatment}` : "";
  return interestValues.has(v) ? v : "";
}

export const appointmentTypes: Option[] = [
  { value: "in-clinic", label: "In clinic" },
  { value: "video", label: "Video call" },
];

export const preferredTimes: Option[] = [
  { value: "morning", label: "Morning" },
  { value: "afternoon", label: "Afternoon" },
  { value: "evening", label: "Evening" },
];

export const contactSubjects: Option[] = [
  { value: "general", label: "General enquiry" },
  { value: "treatments", label: "Treatments" },
  { value: "shop", label: "Shop & products" },
  { value: "existing", label: "Existing appointment" },
  { value: "press", label: "Press & partnerships" },
];

export type FormState = {
  status: "idle" | "error" | "success";
  errors?: Record<string, string>;
  /** A problem with the form as a whole (e.g. the message couldn't be sent), shown above it. */
  message?: string;
  values?: Record<string, string>;
  /** Changes on every submission so the form remounts with returned values. */
  key?: number;
};

export const initialFormState: FormState = { status: "idle" };
