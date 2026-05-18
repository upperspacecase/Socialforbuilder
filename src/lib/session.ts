import { cookies } from "next/headers";
import db, { UserRow } from "./db";

const COOKIE = "sfb_session";
const MAX_AGE = 60 * 60 * 24 * 30; // 30 days

export type CurrentUser = Omit<UserRow, "password_hash">;

export function getCurrentUser(): CurrentUser | null {
  const token = cookies().get(COOKIE)?.value;
  if (!token) return null;
  const row = db
    .prepare(
      `SELECT u.id, u.username, u.display_name, u.bio, u.website, u.created_at
       FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token = ?`,
    )
    .get(token) as CurrentUser | undefined;
  return row ?? null;
}

export function setSessionCookie(token: string) {
  cookies().set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export function clearSessionCookie() {
  cookies().delete(COOKIE);
}

export function getSessionToken(): string | null {
  return cookies().get(COOKIE)?.value ?? null;
}
