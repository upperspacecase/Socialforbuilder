"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { findMockUser } from "./mock";
import { getCurrentUser } from "./session";
import {
  clearAll,
  mutateState,
  setPersona,
  setState,
} from "./state";

const USERNAME_RE = /^[a-z0-9_]{3,24}$/;

function trimOrNull(v: unknown, max: number): string | undefined {
  const s = typeof v === "string" ? v.trim() : "";
  if (!s) return undefined;
  return s.slice(0, max);
}

export async function loginAction(formData: FormData) {
  const username = String(formData.get("username") || "")
    .trim()
    .toLowerCase();

  if (!USERNAME_RE.test(username)) {
    redirect(
      `/login?error=${encodeURIComponent("Username must be 3-24 chars: lowercase letters, numbers, underscores.")}&u=${encodeURIComponent(username)}`,
    );
  }

  setPersona(username);
  revalidatePath("/");
  redirect("/");
}

export async function quickLoginAction(formData: FormData) {
  const username = String(formData.get("username") || "")
    .trim()
    .toLowerCase();
  if (!findMockUser(username)) {
    redirect("/login");
  }
  setPersona(username);
  revalidatePath("/");
  redirect("/");
}

export async function signupAction(formData: FormData) {
  const username = String(formData.get("username") || "")
    .trim()
    .toLowerCase();
  const displayName = trimOrNull(formData.get("display_name"), 60);
  const bio = trimOrNull(formData.get("bio"), 280);

  const q = (msg: string) =>
    `/signup?error=${encodeURIComponent(msg)}&u=${encodeURIComponent(username)}`;

  if (!USERNAME_RE.test(username)) {
    redirect(q("Username must be 3-24 chars: lowercase letters, numbers, underscores."));
  }
  if (findMockUser(username)) {
    redirect(q("That username is taken by an existing builder."));
  }

  setPersona(username);
  setState({
    follows: [],
    unfollows: [],
    posts: [],
    profile: {
      display_name: displayName,
      bio,
    },
  });
  revalidatePath("/");
  redirect("/");
}

export async function logoutAction() {
  clearAll();
  redirect("/login");
}

export async function createPostAction(formData: FormData) {
  const me = getCurrentUser();
  if (!me) redirect("/login");

  const kindRaw = String(formData.get("kind") || "update");
  const kind: "idea" | "update" = kindRaw === "idea" ? "idea" : "update";
  const body = String(formData.get("body") || "").trim();
  const project = trimOrNull(formData.get("project"), 80) ?? null;
  const link = trimOrNull(formData.get("link"), 300) ?? null;

  if (!body) redirect("/");
  if (body.length > 1000) {
    redirect(
      `/?error=${encodeURIComponent("In mockup mode, posts are capped at 1000 characters to fit in the session cookie.")}`,
    );
  }
  if (link && !/^https?:\/\//i.test(link)) {
    redirect(`/?error=${encodeURIComponent("Links must start with http:// or https://")}`);
  }

  mutateState((s) => {
    const next = {
      ...s,
      posts: [
        {
          id: Date.now(),
          kind,
          body,
          project,
          link,
          created_at: Date.now(),
        },
        ...s.posts,
      ].slice(0, 8),
    };
    return next;
  });

  revalidatePath("/");
  revalidatePath(`/b/${me.username}`);
  redirect("/");
}

export async function deletePostAction(formData: FormData) {
  const me = getCurrentUser();
  if (!me) redirect("/login");
  const id = Number(formData.get("id"));
  if (!Number.isFinite(id)) return;
  mutateState((s) => ({ ...s, posts: s.posts.filter((p) => p.id !== id) }));
  revalidatePath("/");
  revalidatePath(`/b/${me.username}`);
}

export async function followAction(formData: FormData) {
  const me = getCurrentUser();
  if (!me) redirect("/login");
  const username = String(formData.get("username") || "");
  if (!username || username === me.username) return;
  mutateState((s) => ({
    ...s,
    follows: s.follows.includes(username) ? s.follows : [...s.follows, username],
    unfollows: s.unfollows.filter((u) => u !== username),
  }));
  revalidatePath(`/b/${username}`);
  revalidatePath("/builders");
  revalidatePath("/");
}

export async function unfollowAction(formData: FormData) {
  const me = getCurrentUser();
  if (!me) redirect("/login");
  const username = String(formData.get("username") || "");
  if (!username) return;
  mutateState((s) => ({
    ...s,
    follows: s.follows.filter((u) => u !== username),
  }));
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
  mutateState((s) => ({
    ...s,
    profile: { display_name: displayName, bio, website },
  }));
  revalidatePath("/settings");
  revalidatePath(`/b/${me.username}`);
  redirect(`/b/${me.username}`);
}

export async function resetSessionAction() {
  clearAll();
  redirect("/");
}
