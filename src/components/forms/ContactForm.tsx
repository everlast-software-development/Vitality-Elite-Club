"use client";

import { useActionState, useRef } from "react";
import { sendEnquiry } from "@/app/actions";
import { contactSubjects, initialFormState } from "@/data/forms";
import { FormErrorSummary, PrivacyConsent, SelectField, SubmitButton, TextArea, TextField } from "./fields";
import { useFormFocus } from "./useFormFocus";

type Props = { defaultSubject?: string; defaultMessage?: string };

export function ContactForm({ defaultSubject, defaultMessage }: Props = {}) {
  const [state, action] = useActionState(sendEnquiry, initialFormState);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  useFormFocus(state, formRef, successRef);

  if (state.status === "success") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="py-10 outline-none">
        <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-olive">Message sent</p>
        <h2 className="mt-6 font-serif text-[clamp(2.2rem,3.6vw,3.2rem)] font-light leading-[1.05]">
          Thank you, {state.values?.name}.
        </h2>
        <p className="mt-6 max-w-md text-[16px] leading-relaxed text-charcoal/70">
          We&rsquo;ve received your message and will reply as soon as we can.
        </p>
      </div>
    );
  }

  const v = state.values ?? {};
  const e = state.errors ?? {};

  return (
    <form ref={formRef} key={state.key} action={action} noValidate className="space-y-10">
      <FormErrorSummary count={Object.keys(e).length} />
      <div className="grid gap-10 sm:grid-cols-2">
        <TextField name="name" label="Name" autoComplete="name" required defaultValue={v.name} error={e.name} />
        <TextField name="email" type="email" label="Email" autoComplete="email" required defaultValue={v.email} error={e.email} />
        <TextField name="phone" type="tel" label="Phone" autoComplete="tel" defaultValue={v.phone} error={e.phone} />
        <SelectField name="subject" label="Subject" options={contactSubjects} required defaultValue={v.subject ?? defaultSubject} error={e.subject} />
      </div>
      <TextArea
        name="message"
        label="Message"
        rows={5}
        required
        defaultValue={v.message ?? defaultMessage}
        error={e.message}
        hint="Please don't include detailed medical information in this form."
      />
      <div className="border-t border-charcoal/10 pt-8">
        <PrivacyConsent error={e.consent} defaultChecked={v.consent === "on"} />
      </div>
      <SubmitButton>Send message</SubmitButton>
    </form>
  );
}
