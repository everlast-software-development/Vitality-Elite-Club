export type Option = { value: string; label: string };
export type OptionGroup = { label: string; options: Option[] };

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
