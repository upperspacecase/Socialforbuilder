import { cookies } from "next/headers";

const PERSONA = "mb_persona";
const STATE = "mb_state";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days

export type SessionPost = {
  id: number;
  kind: "idea" | "update";
  body: string;
  project: string | null;
  link: string | null;
  created_at: number;
};

export type SessionState = {
  follows: string[];
  unfollows: string[];
  posts: SessionPost[];
  profile?: {
    display_name?: string;
    bio?: string;
    website?: string;
  };
};

const EMPTY: SessionState = { follows: [], unfollows: [], posts: [] };

function cookieOpts() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
    maxAge: MAX_AGE,
    secure: process.env.NODE_ENV === "production",
  };
}

export function getPersona(): string | null {
  return cookies().get(PERSONA)?.value ?? null;
}

export function setPersona(username: string) {
  cookies().set(PERSONA, username, cookieOpts());
}

export function clearAll() {
  cookies().delete(PERSONA);
  cookies().delete(STATE);
}

export function getState(): SessionState {
  const raw = cookies().get(STATE)?.value;
  if (!raw) return { ...EMPTY, follows: [], unfollows: [], posts: [] };
  try {
    const json = Buffer.from(raw, "base64").toString("utf-8");
    const decoded = JSON.parse(json) as Partial<SessionState>;
    return {
      follows: Array.isArray(decoded.follows) ? decoded.follows : [],
      unfollows: Array.isArray(decoded.unfollows) ? decoded.unfollows : [],
      posts: Array.isArray(decoded.posts) ? decoded.posts : [],
      profile: decoded.profile,
    };
  } catch {
    return { follows: [], unfollows: [], posts: [] };
  }
}

export function setState(state: SessionState) {
  const json = JSON.stringify(state);
  const b64 = Buffer.from(json, "utf-8").toString("base64");
  cookies().set(STATE, b64, cookieOpts());
}

export function mutateState(fn: (s: SessionState) => SessionState) {
  setState(fn(getState()));
}
