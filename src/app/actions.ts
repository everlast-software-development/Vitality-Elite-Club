"use server";

import {
  appointmentTypes,
  contactSubjects,
  interestValues,
  preferredTimes,
  type FormState,
} from "@/data/forms";
import { site } from "@/data/site";

/*
 * Contact enquiries are emailed to the clinic team by the contact server in
 * server/ (see sendEnquiry). TODO before launch: deliver consultation requests
 * too (requestConsultation only validates and logs for now).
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
  const v = read(formData, ["firstName", "surname", "email", "phone", "subject", "message"]);
  const errors: Record<string, string> = {};

  if (!v.firstName) errors.firstName = "Please enter your first name.";
  if (!v.surname) errors.surname = "Please enter your surname.";
  if (!EMAIL.test(v.email)) errors.email = "Please enter a valid email address.";
  if (v.phone && !PHONE.test(v.phone)) errors.phone = "Please enter a valid phone number.";
  if (!oneOf(v.subject, contactSubjects)) errors.subject = "Please choose a subject.";
  if (v.message.length < 10) errors.message = "Please tell us a little more (at least 10 characters).";
  if (v.message.length > 2000) errors.message = "Please keep your message under 2,000 characters.";

  if (Object.keys(errors).length) return { status: "error", errors, values: v, key: Date.now() };

  // Hand the message to the contact server (server/), which emails it to the clinic team.
  const failed: FormState = {
    status: "error",
    message: `Sorry, your message couldn't be sent just now. Please try again, or email us at ${site.contact.email}.`,
    values: v,
    key: Date.now(),
  };
  const url = process.env.CONTACT_API_URL;
  const key = process.env.CONTACT_API_KEY;
  if (!url || !key) {
    console.error("[contact] CONTACT_API_URL / CONTACT_API_KEY are not set in .env.local");
    return failed;
  }
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json", "x-contact-key": key },
      body: JSON.stringify(v),
      signal: AbortSignal.timeout(15000),
      cache: "no-store",
    });
    if (res.status === 422) {
      const body = (await res.json().catch(() => ({}))) as { errors?: Record<string, string> };
      if (body.errors) return { status: "error", errors: body.errors, values: v, key: Date.now() };
    }
    if (!res.ok) {
      console.error("[contact] contact server replied", res.status);
      return failed;
    }
  } catch (err) {
    console.error("[contact] contact server unreachable:", (err as Error).message);
    return failed;
  }

  return { status: "success", values: { name: v.firstName }, key: Date.now() };
}
