"use client";

import { signInAction } from "@/lib/server/staff-actions";
import { useActionState } from "react";

export function StaffSignIn() {
  const [state, action, pending] = useActionState(signInAction, null);

  return (
    <form action={action} className="grid max-w-md gap-4">
      <label className="field">
        <span>Access token</span>
        <input name="password" type="password" autoComplete="current-password" required />
      </label>
      {state?.error ? (
        <p className="field-error m-0" role="alert">
          {state.error}
        </p>
      ) : null}
      <button type="submit" className="button button-primary" disabled={pending}>
        {pending ? "Checking" : "Open register"}
      </button>
    </form>
  );
}
