"use client";

import { useActionState, useRef } from "react";
import { requestConsultation } from "@/app/actions";
import { appointmentTypes, initialFormState, interestGroups, preferredTimes } from "@/data/forms";
import { site } from "@/data/site";
import { ArrowLink } from "../ui";
import {
  CheckboxField,
  ChoiceField,
  FormErrorSummary,
  PrivacyConsent,
  SelectField,
  SubmitButton,
  TextArea,
  TextField,
} from "./fields";
import { useFormFocus } from "./useFormFocus";

export function BookingForm({ defaultInterest = "" }: { defaultInterest?: string }) {
  const [state, action] = useActionState(requestConsultation, initialFormState);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  useFormFocus(state, formRef, successRef);

  if (state.status === "success") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="py-10 outline-none">
        <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-olive">Request received</p>
        <h2 className="mt-6 font-serif text-[clamp(2.4rem,4vw,3.6rem)] font-light leading-[1.18]">
          Thank you, {state.values?.firstName}.
        </h2>
        <p className="mt-6 max-w-md text-[16px] leading-relaxed text-charcoal/70">
          A member of our team will be in touch to arrange your consultation. If your request is urgent, please call us
          on {site.contact.phone}.
        </p>
        <ArrowLink href="/treatments" className="mt-10">
          Explore treatments
        </ArrowLink>
      </div>
    );
  }

  const v = state.values ?? {};
  const e = state.errors ?? {};

  return (
    <form ref={formRef} key={state.key} action={action} noValidate className="space-y-10">
      <FormErrorSummary count={Object.keys(e).length} />

      <div className="grid gap-10 sm:grid-cols-2">
        <TextField name="firstName" label="First name" autoComplete="given-name" required defaultValue={v.firstName} error={e.firstName} />
        <TextField name="lastName" label="Last name" autoComplete="family-name" required defaultValue={v.lastName} error={e.lastName} />
        <TextField name="email" type="email" label="Email" autoComplete="email" required defaultValue={v.email} error={e.email} />
        <TextField name="phone" type="tel" label="Phone" autoComplete="tel" required defaultValue={v.phone} error={e.phone} />
      </div>

      <SelectField
        name="interest"
        label="I'd like to discuss"
        groups={interestGroups}
        required
        defaultValue={v.interest ?? defaultInterest}
        error={e.interest}
      />

      <div className="grid gap-10 sm:grid-cols-2">
        <ChoiceField
          name="appointmentType"
          label="Consultation"
          options={appointmentTypes}
          required
          defaultValue={v.appointmentType ?? "in-clinic"}
          error={e.appointmentType}
        />
        <ChoiceField name="preferredTime" label="Preferred time" options={preferredTimes} defaultValue={v.preferredTime} error={e.preferredTime} />
      </div>

      <TextArea
        name="message"
        label="Anything you'd like us to know"
        defaultValue={v.message}
        error={e.message}
        hint="Please don't include detailed medical information here — your clinician will discuss your health history with you in person."
      />

      <div className="space-y-5 border-t border-charcoal/10 pt-8">
        <PrivacyConsent error={e.consent} defaultChecked={v.consent === "on"} />
        <CheckboxField name="marketing" defaultChecked={v.marketing === "on"}>
          I&rsquo;d like to receive occasional news and invitations from Vitality Elite Club. You can unsubscribe at any time.
        </CheckboxField>
      </div>

      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <SubmitButton>Request consultation</SubmitButton>
        <p className="text-[13px] text-charcoal/55">We&rsquo;ll reply to confirm a time — nothing is booked until then.</p>
      </div>
    </form>
  );
}
