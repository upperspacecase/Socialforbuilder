"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import db from "./db";
import { hashPassword, verifyPassword, newSessionToken } from "./auth";
import {
  clearSessionCookie,
  getCurrentUser,
  getSessionToken,
  setSessionCookie,
} from "./session";

const USERNAME_RE = /^[a-z0-9_]{3,24}$/;

function trimOrNull(v: unknown, max: number): string | null {
  const s = typeof v === "string" ? v.trim() : "";
  if (!s) return null;
  return s.slice(0, max);
}

export async function signupAction(formData: FormData) {
  const username = String(formData.get("username") || "")
    .trim()
    .toLowerCase();
  const password = String(formData.get("password") || "");
  const displayName = trimOrNull(formData.get("display_name"), 60);

  const q = (k: string, v: string) =>
    `/signup?error=${encodeURIComponent(v)}&u=${encodeURIComponent(username)}`;

  if (!USERNAME_RE.test(username)) {
    redirect(q("username", "Username must be 3-24 chars: lowercase letters, numbers, underscores."));
  }
  if (password.length < 8) {
    redirect(q("password", "Password must be at least 8 characters."));
  }

  const existing = db
    .prepare("SELECT id FROM users WHERE username = ?")
    .get(username);
  if (existing) {
    redirect(q("username", "That username is taken."));
  }

  const now = Date.now();
  const info = db
    .prepare(
      "INSERT INTO users (username, password_hash, display_name, created_at) VALUES (?, ?, ?, ?)",
    )
    .run(username, hashPassword(password), displayName, now);

  const token = newSessionToken();
  db.prepare(
    "INSERT INTO sessions (token, user_id, created_at) VALUES (?, ?, ?)",
  ).run(token, info.lastInsertRowid as number, now);
  setSessionCookie(token);
  redirect("/");
}

export async function loginAction(formData: FormData) {
  const username = String(formData.get("username") || "")
    .trim()
    .toLowerCase();
  const password = String(formData.get("password") || "");

  const user = db
    .prepare("SELECT id, password_hash FROM users WHERE username = ?")
    .get(username) as { id: number; password_hash: string } | undefined;

  if (!user || !verifyPassword(password, user.password_hash)) {
    redirect(
      `/login?error=${encodeURIComponent("Invalid username or password.")}&u=${encodeURIComponent(username)}`,
    );
  }

  const token = newSessionToken();
  db.prepare(
    "INSERT INTO sessions (token, user_id, created_at) VALUES (?, ?, ?)",
  ).run(token, user.id, Date.now());
  setSessionCookie(token);
  redirect("/");
}

export async function logoutAction() {
  const token = getSessionToken();
  if (token) {
    db.prepare("DELETE FROM sessions WHERE token = ?").run(token);
  }
  clearSessionCookie();
  redirect("/login");
}

export async function createPostAction(formData: FormData) {
  const me = getCurrentUser();
  if (!me) redirect("/login");

  const kindRaw = String(formData.get("kind") || "update");
  const kind = kindRaw === "idea" ? "idea" : "update";
  const body = String(formData.get("body") || "").trim();
  const project = trimOrNull(formData.get("project"), 80);
  const link = trimOrNull(formData.get("link"), 300);

  if (!body) redirect("/");
  if (body.length > 2000) {
    redirect(`/?error=${encodeURIComponent("Posts are limited to 2000 characters.")}`);
  }
  if (link && !/^https?:\/\//i.test(link)) {
    redirect(`/?error=${encodeURIComponent("Links must start with http:// or https://")}`);
  }

  db.prepare(
    `INSERT INTO posts (user_id, kind, body, project, link, created_at)
     VALUES (?, ?, ?, ?, ?, ?)`,
  ).run(me.id, kind, body, project, link, Date.now());

  revalidatePath("/");
  revalidatePath(`/b/${me.username}`);
  redirect("/");
}

export async function deletePostAction(formData: FormData) {
  const me = getCurrentUser();
  if (!me) redirect("/login");
  const id = Number(formData.get("id"));
  if (!Number.isFinite(id)) return;
  db.prepare("DELETE FROM posts WHERE id = ? AND user_id = ?").run(id, me.id);
  revalidatePath("/");
  revalidatePath(`/b/${me.username}`);
}

export async function followAction(formData: FormData) {
  const me = getCurrentUser();
  if (!me) redirect("/login");
  const username = String(formData.get("username") || "");
  const target = db
    .prepare("SELECT id FROM users WHERE username = ?")
    .get(username) as { id: number } | undefined;
  if (!target || target.id === me.id) return;
  db.prepare(
    `INSERT OR IGNORE INTO follows (follower_id, followee_id, created_at)
     VALUES (?, ?, ?)`,
  ).run(me.id, target.id, Date.now());
  revalidatePath(`/b/${username}`);
  revalidatePath("/builders");
  revalidatePath("/");
}

export async function unfollowAction(formData: FormData) {
  const me = getCurrentUser();
  if (!me) redirect("/login");
  const username = String(formData.get("username") || "");
  const target = db
    .prepare("SELECT id FROM users WHERE username = ?")
    .get(username) as { id: number } | undefined;
  if (!target) return;
  db.prepare(
    "DELETE FROM follows WHERE follower_id = ? AND followee_id = ?",
  ).run(me.id, target.id);
  revalidatePath(`/b/${username}`);
  revalidatePath("/builders");
  revalidatePath("/");
}

export async function updateProfileAction(formData: FormData) {
  const me = getCurrentUser();
  if (!me) redirect("/login");
  const displayName = trimOrNull(formData.get("display_name"), 60);
  const bio = trimOrNull(formData.get("bio"), 280);
  const website = trimOrNull(formData.get("website"), 200);
  if (website && !/^https?:\/\//i.test(website)) {
    redirect(
      `/settings?error=${encodeURIComponent("Website must start with http:// or https://")}`,
    );
  }
  db.prepare(
    "UPDATE users SET display_name = ?, bio = ?, website = ? WHERE id = ?",
  ).run(displayName, bio, website, me.id);
  revalidatePath("/settings");
  revalidatePath(`/b/${me.username}`);
  redirect(`/b/${me.username}`);
}
