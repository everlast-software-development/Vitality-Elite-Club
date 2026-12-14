"use client";

import Link from "next/link";
import { useActionState, useRef } from "react";
import { useFormStatus } from "react-dom";
import { sendEnquiry } from "@/app/actions";
import { initialFormState } from "@/data/forms";
import { FormErrorSummary, TextArea, TextField } from "./fields";
import { useFormFocus } from "./useFormFocus";

type Props = { defaultSubject?: string; defaultMessage?: string };

function SendButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="flex h-16 w-full items-center justify-center border border-ivory/70 text-[13px] font-medium uppercase tracking-[0.14em] text-ivory transition-colors duration-300 hover:bg-ivory hover:text-ink disabled:cursor-wait disabled:opacity-60"
    >
      {pending ? "Sending…" : "Send message"}
    </button>
  );
}

/** The contact page form: boxed fields on the dark page. */
export function ContactForm({ defaultSubject, defaultMessage }: Props = {}) {
  const [state, action] = useActionState(sendEnquiry, initialFormState);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  useFormFocus(state, formRef, successRef);

  if (state.status === "success") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="py-10 outline-none">
        <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-taupe">Message sent</p>
        <h2 className="mt-6 font-serif text-[clamp(2.2rem,3.6vw,3.2rem)] leading-[1.18]">Thank you, {state.values?.name}.</h2>
        <p className="mt-6 max-w-md text-[16px] leading-relaxed text-ivory/70">
          We&rsquo;ve received your message and will reply as soon as we can.
        </p>
      </div>
    );
  }

  const v = state.values ?? {};
  const e = state.errors ?? {};

  return (
    <form ref={formRef} key={state.key} action={action} noValidate className="space-y-7">
      <FormErrorSummary dark count={Object.keys(e).length} />
      <input type="hidden" name="subject" value={v.subject || defaultSubject || "general"} />
      <div className="grid gap-7 sm:grid-cols-2 sm:gap-x-6">
        <TextField dark name="firstName" label="First name" autoComplete="given-name" required defaultValue={v.firstName} error={e.firstName} />
        <TextField dark name="surname" label="Surname" autoComplete="family-name" required defaultValue={v.surname} error={e.surname} />
        <TextField dark name="email" type="email" label="Email" autoComplete="email" required defaultValue={v.email} error={e.email} />
        <TextField dark name="phone" type="tel" label="Phone" autoComplete="tel" defaultValue={v.phone} error={e.phone} />
      </div>
      <TextArea dark name="message" label="Message" rows={5} required defaultValue={v.message ?? defaultMessage} error={e.message} />
      <p className="text-[16px] leading-relaxed text-ivory/75">
        We use what you send here only to reply to you. Our{" "}
        <Link href="/privacy" className="text-ivory underline underline-offset-4 hover:text-taupe">
          privacy policy
        </Link>{" "}
        explains how we look after it. Please do not include medical details in this form.
      </p>
      <SendButton />
    </form>
  );
}
