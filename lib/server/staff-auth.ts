import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "sb_staff";

export function staffAccessConfigured() {
  return Boolean(process.env.STAFF_ACCESS_TOKEN);
}

export function tokenMatches(input: string, expected: string) {
  const left = createHash("sha256").update(input).digest();
  const right = createHash("sha256").update(expected).digest();
  return timingSafeEqual(left, right);
}

function sessionValue(token: string) {
  return createHash("sha256").update(`scopebuilt-staff-v1:${token}`).digest("base64url");
}

export async function isStaffSignedIn() {
  const token = process.env.STAFF_ACCESS_TOKEN;
  if (!token) return false;
  const jar = await cookies();
  const value = jar.get(COOKIE)?.value;
  if (!value) return false;
  return tokenMatches(value, sessionValue(token));
}

export async function signInStaff(password: string) {
  const token = process.env.STAFF_ACCESS_TOKEN;
  if (!token || !tokenMatches(password, token)) return false;
  const jar = await cookies();
  jar.set(COOKIE, sessionValue(token), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
  return true;
}

export async function signOutStaff() {
  const jar = await cookies();
  jar.delete(COOKIE);
}
