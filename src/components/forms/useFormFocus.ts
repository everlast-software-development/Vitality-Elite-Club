"use client";

import { useEffect, type RefObject } from "react";
import type { FormState } from "@/data/forms";

/** After a submission: focus the first invalid field, or the success message. */
export function useFormFocus(state: FormState, formRef: RefObject<HTMLFormElement | null>, successRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!state.key) return;
    if (state.status === "success") {
      successRef.current?.focus();
    } else if (state.status === "error") {
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    }
  }, [state.key, state.status, formRef, successRef]);
}
