"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";
import type { Option, OptionGroup } from "@/data/forms";

const control =
  "peer block w-full border-0 border-b border-charcoal/25 bg-transparent px-0 py-3 text-[16px] text-charcoal placeholder:text-charcoal/35 transition-colors focus:border-charcoal focus:outline-none focus:ring-0 aria-[invalid=true]:border-[#9a4a3a]";

/** Boxed fields for dark pages (the contact page). */
const boxed =
  "mt-3 block w-full border border-ivory/10 bg-ivory/[0.04] px-4 py-4 text-[16px] text-ivory placeholder:text-ivory/30 transition-colors focus:border-ivory/45 focus:bg-ivory/[0.06] focus:outline-none aria-[invalid=true]:border-[#e09a87]";

type BaseProps = {
  name: string;
  /** Boxed, light-on-dark styling. */
  dark?: boolean;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
};

function FieldShell({ name, label, error, hint, required, dark, className = "", children }: BaseProps & { children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={name} className={`block text-[11px] font-medium uppercase tracking-[0.2em] ${dark ? "text-ivory/70" : "text-charcoal/60"}`}>
        {label}
        {!required && !dark && <span className="ml-2 normal-case tracking-normal text-charcoal/40">(optional)</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${name}-hint`} className={`mt-2 text-[12px] ${dark ? "text-ivory/45" : "text-charcoal/50"}`}>
          {hint}
        </p>
      )}
      {error && (
        <p id={`${name}-error`} className={`mt-2 text-[13px] ${dark ? "text-[#e09a87]" : "text-[#9a4a3a]"}`}>
          {error}
        </p>
      )}
    </div>
  );
}

function describedBy(name: string, error?: string, hint?: string) {
  return error ? `${name}-error` : hint ? `${name}-hint` : undefined;
}

export function TextField({
  type = "text",
  autoComplete,
  defaultValue,
  ...props
}: BaseProps & { type?: string; autoComplete?: string; defaultValue?: string }) {
  const { name, error, hint, required, dark } = props;
  return (
    <FieldShell {...props}>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        defaultValue={defaultValue}
        required={required}
        aria-invalid={!!error}
        aria-describedby={describedBy(name, error, hint)}
        className={dark ? boxed : control}
      />
    </FieldShell>
  );
}

export function TextArea({ defaultValue, rows = 4, ...props }: BaseProps & { defaultValue?: string; rows?: number }) {
  const { name, error, hint, required, dark } = props;
  return (
    <FieldShell {...props}>
      <textarea
        id={name}
        name={name}
        rows={rows}
        defaultValue={defaultValue}
        required={required}
        aria-invalid={!!error}
        aria-describedby={describedBy(name, error, hint)}
        className={`${dark ? boxed : control} resize-y`}
      />
    </FieldShell>
  );
}

export function SelectField({
  options,
  groups,
  defaultValue,
  placeholder = "Please choose",
  ...props
}: BaseProps & { options?: Option[]; groups?: OptionGroup[]; defaultValue?: string; placeholder?: string }) {
  const { name, error, hint, required } = props;
  return (
    <FieldShell {...props}>
      <div className="relative">
        <select
          id={name}
          name={name}
          defaultValue={defaultValue ?? ""}
          required={required}
          aria-invalid={!!error}
          aria-describedby={describedBy(name, error, hint)}
          className={`${control} cursor-pointer appearance-none pr-8`}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options?.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
          {groups?.map((g) => (
            <optgroup key={g.label} label={g.label}>
              {g.options.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        <span aria-hidden className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-[10px] text-charcoal/60">
          ▾
        </span>
      </div>
    </FieldShell>
  );
}

/** Radio buttons styled as a row of understated choices. */
export function ChoiceField({
  name,
  label,
  options,
  defaultValue,
  error,
  required,
}: {
  name: string;
  label: string;
  options: Option[];
  defaultValue?: string;
  error?: string;
  required?: boolean;
}) {
  return (
    <fieldset aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal/60">
        {label}
        {!required && <span className="ml-2 normal-case tracking-normal text-charcoal/40">(optional)</span>}
      </legend>
      <div className="mt-4 flex flex-wrap gap-3">
        {options.map((o) => (
          <label key={o.value} className="cursor-pointer">
            <input
              type="radio"
              name={name}
              value={o.value}
              defaultChecked={defaultValue === o.value}
              required={required}
              className="peer sr-only"
            />
            <span className="inline-flex h-11 items-center border border-charcoal/20 px-5 text-[14px] text-charcoal/75 transition-colors hover:border-charcoal/50 peer-checked:border-charcoal peer-checked:bg-charcoal peer-checked:text-ivory peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-olive">
              {o.label}
            </span>
          </label>
        ))}
      </div>
      {error && (
        <p id={`${name}-error`} className="mt-2 text-[13px] text-[#9a4a3a]">
          {error}
        </p>
      )}
    </fieldset>
  );
}

export function CheckboxField({
  name,
  children,
  error,
  defaultChecked,
  required,
}: {
  name: string;
  children: ReactNode;
  error?: string;
  defaultChecked?: boolean;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="flex cursor-pointer items-start gap-4 text-[14px] leading-relaxed text-charcoal/70">
        <input
          id={name}
          name={name}
          type="checkbox"
          defaultChecked={defaultChecked}
          required={required}
          aria-invalid={!!error}
          aria-describedby={error ? `${name}-error` : undefined}
          className="mt-[3px] h-4 w-4 shrink-0 cursor-pointer appearance-none border border-charcoal/40 bg-transparent bg-center bg-no-repeat checked:border-charcoal checked:bg-charcoal check-tick focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive"
        />
        <span>{children}</span>
      </label>
      {error && (
        <p id={`${name}-error`} className="ml-8 mt-2 text-[13px] text-[#9a4a3a]">
          {error}
        </p>
      )}
    </div>
  );
}

export function PrivacyConsent({ error, defaultChecked }: { error?: string; defaultChecked?: boolean }) {
  return (
    <CheckboxField name="consent" error={error} defaultChecked={defaultChecked} required>
      I have read the{" "}
      <Link href="/privacy" className="underline underline-offset-4 hover:text-charcoal">
        privacy policy
      </Link>{" "}
      and agree to Vitality Elite Club contacting me about this request.
    </CheckboxField>
  );
}

export function SubmitButton({ children }: { children: ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="btn-fill inline-flex h-14 w-full items-center justify-center bg-charcoal px-8 text-[12px] font-medium uppercase tracking-[0.18em] text-ivory disabled:cursor-wait disabled:opacity-70 sm:w-auto"
    >
      {pending ? "Sending…" : children}
    </button>
  );
}

export function FormErrorSummary({ count, dark, message }: { count: number; dark?: boolean; message?: string }) {
  if (!count && !message) return null;
  return (
    <p role="alert" className={`border-l-2 pl-4 text-[14px] ${dark ? "border-[#e09a87] text-[#e09a87]" : "border-[#9a4a3a] text-[#9a4a3a]"}`}>
      {count ? (count === 1 ? "Please correct the highlighted field." : `Please correct the ${count} highlighted fields.`) : message}
    </p>
  );
}
