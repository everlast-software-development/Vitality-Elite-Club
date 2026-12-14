"use server";

import {
  appointmentTypes,
  contactSubjects,
  interestValues,
  preferredTimes,
  type FormState,
} from "@/data/forms";

/*
 * TODO before launch: deliver submissions somewhere — e.g. email the clinic
 * team, or push into the booking system / CRM. Until then, submissions are
 * validated and logged on the server only, and are NOT stored or sent.
 * Do not log personal data in production.
 */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^[+()\d\s-]{7,20}$/;

function read(formData: FormData, keys: string[]) {
  return Object.fromEntries(keys.map((k) => [k, String(formData.get(k) ?? "").trim()]));
}

function oneOf(value: string, options: { value: string }[]) {
  return options.some((o) => o.value === value);
}

export async function requestConsultation(_prev: FormState, formData: FormData): Promise<FormState> {
  const v = read(formData, [
    "firstName",
    "lastName",
    "email",
    "phone",
    "interest",
    "appointmentType",
    "preferredTime",
    "message",
    "consent",
    "marketing",
  ]);
  const errors: Record<string, string> = {};

  if (!v.firstName) errors.firstName = "Please enter your first name.";
  if (!v.lastName) errors.lastName = "Please enter your last name.";
  if (!EMAIL.test(v.email)) errors.email = "Please enter a valid email address.";
  if (!PHONE.test(v.phone)) errors.phone = "Please enter a valid phone number.";
  if (!interestValues.has(v.interest)) errors.interest = "Please choose what you'd like to discuss.";
  if (!oneOf(v.appointmentType, appointmentTypes)) errors.appointmentType = "Please choose an appointment type.";
  if (v.preferredTime && !oneOf(v.preferredTime, preferredTimes)) errors.preferredTime = "Please choose a time of day.";
  if (v.message.length > 1000) errors.message = "Please keep your message under 1,000 characters.";
  if (v.consent !== "on") errors.consent = "Please confirm you have read our privacy policy.";

  if (Object.keys(errors).length) return { status: "error", errors, values: v, key: Date.now() };

  if (process.env.NODE_ENV !== "production") {
    console.info("[booking] consultation request received for", v.interest);
  }
  return { status: "success", values: { firstName: v.firstName }, key: Date.now() };
}

export async function sendEnquiry(_prev: FormState, formData: FormData): Promise<FormState> {
  const v = read(formData, ["name", "email", "phone", "subject", "message", "consent"]);
  const errors: Record<string, string> = {};

  if (!v.name) errors.name = "Please enter your name.";
  if (!EMAIL.test(v.email)) errors.email = "Please enter a valid email address.";
  if (v.phone && !PHONE.test(v.phone)) errors.phone = "Please enter a valid phone number.";
  if (!oneOf(v.subject, contactSubjects)) errors.subject = "Please choose a subject.";
  if (v.message.length < 10) errors.message = "Please tell us a little more (at least 10 characters).";
  if (v.message.length > 2000) errors.message = "Please keep your message under 2,000 characters.";
  if (v.consent !== "on") errors.consent = "Please confirm you have read our privacy policy.";

  if (Object.keys(errors).length) return { status: "error", errors, values: v, key: Date.now() };

  if (process.env.NODE_ENV !== "production") {
    console.info("[contact] enquiry received:", v.subject);
  }
  return { status: "success", values: { name: v.name }, key: Date.now() };
}
