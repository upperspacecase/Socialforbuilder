import Link from "next/link";
import PostForm from "@/components/PostForm";
import PostCard from "@/components/PostCard";
import StoriesRow from "@/components/StoriesRow";
import { LightbulbIcon, PeopleIcon, RocketIcon } from "@/components/icons";
import { getCurrentUser } from "@/lib/session";
import { feedFor, getUser } from "@/lib/queries";
import { getState } from "@/lib/state";

type SearchParams = { error?: string };

export default function HomePage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const me = getCurrentUser();

  if (!me) {
    return (
      <div className="mx-auto max-w-md">
        <section className="pt-10 text-center sm:pt-16">
          <div className="mb-10 inline-flex items-center gap-2">
            <span className="inline-block h-7 w-7 rounded-md bg-zinc-900" />
            <span className="text-base font-semibold tracking-tight">
              Builders
            </span>
          </div>

          <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Share what
            <br />
            you&apos;re building.
          </h1>
          <p className="mx-auto mt-4 max-w-sm text-base text-zinc-600">
            A quiet social feed for the makers among us.
          </p>

          <ul className="mx-auto mt-10 max-w-xs space-y-4 text-left">
            <li className="flex items-center gap-3 text-sm text-zinc-800">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                <LightbulbIcon />
              </span>
              Post ideas as they spark
            </li>
            <li className="flex items-center gap-3 text-sm text-zinc-800">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <RocketIcon />
              </span>
              Drop updates as you ship
            </li>
            <li className="flex items-center gap-3 text-sm text-zinc-800">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sky-700">
                <PeopleIcon />
              </span>
              Follow the minds whose work you find interesting
            </li>
          </ul>

          <div className="mt-10">
            <Link href="/signup" className="btn-primary w-full">
              Get started
            </Link>
            <p className="mt-4 text-sm text-zinc-600">
              Already a builder?{" "}
              <Link
                href="/login"
                className="font-medium text-zinc-900 hover:underline"
              >
                Log in
              </Link>
            </p>
          </div>
        </section>
      </div>
    );
  }

  const state = getState();
  const feed = feedFor(me.username, state.follows);
  const followingN = state.follows.length;
  const followingPeople = state.follows
    .map((u) => getUser(u))
    .filter(
      (u): u is NonNullable<ReturnType<typeof getUser>> => u !== null,
    )
    .map((u) => ({ username: u.username, display_name: u.display_name }));

  return (
    <div className="space-y-5">
      {searchParams?.error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
          {searchParams.error}
        </div>
      )}

      <StoriesRow
        me={{ username: me.username, display_name: me.display_name }}
        following={followingPeople}
      />

      <PostForm />

      {feed.length === 0 ? (
        <div className="card text-sm text-zinc-600">
          <p>Your feed is empty.</p>
          <p className="mt-1">
            {followingN === 0 ? (
              <>
                <Link href="/builders" className="font-medium underline">
                  Find builders to follow
                </Link>{" "}
                or share your first post above.
              </>
            ) : (
              <>Share an update above to get things started.</>
            )}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {feed.map((p) => (
            <PostCard
              key={p.id}
              post={p}
              canDelete={p.is_session_post && p.author_username === me.username}
            />
          ))}
        </div>
      )}
    </div>
  );
}
