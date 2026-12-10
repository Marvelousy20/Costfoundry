"use server";

import { redirect } from "next/navigation";
import { signInStaff, signOutStaff } from "./staff-auth";

export async function signInAction(
  _previous: { error: string } | null,
  formData: FormData,
) {
  const password = String(formData.get("password") ?? "");
  const accepted = await signInStaff(password);
  if (!accepted) return { error: "That access token was not accepted." };
  redirect("/staff/requests");
}

export async function signOutAction() {
  await signOutStaff();
  redirect("/staff/requests");
}
