import Link from "next/link";
import PostForm from "@/components/PostForm";
import PostCard from "@/components/PostCard";
import StoriesRow from "@/components/StoriesRow";
import { LightbulbIcon, PeopleIcon, RocketIcon } from "@/components/icons";
import { getCurrentUser } from "@/lib/session";
import { feedFor, globalFeed, getUser } from "@/lib/queries";
import { getState } from "@/lib/state";

type SearchParams = { error?: string };

export default function HomePage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const me = getCurrentUser();

  if (!me) {
    const recent = globalFeed(6);
    return (
      <div className="space-y-10">
        <section className="pt-6 text-center">
          <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Share what
            <br />
            you&apos;re building.
          </h1>
          <p className="mx-auto mt-3 max-w-md text-zinc-600">
            Builders is a quiet social feed for the makers among us.
          </p>

          <ul className="mx-auto mt-7 max-w-sm space-y-3 text-left">
            <li className="flex items-center gap-3 text-sm text-zinc-800">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                <LightbulbIcon />
              </span>
              Post ideas as they spark
            </li>
            <li className="flex items-center gap-3 text-sm text-zinc-800">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <RocketIcon />
              </span>
              Drop updates as you ship
            </li>
            <li className="flex items-center gap-3 text-sm text-zinc-800">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-sky-100 text-sky-700">
                <PeopleIcon />
              </span>
              Follow the minds whose work
              <br className="hidden sm:block" />
              you find interesting
            </li>
          </ul>

          <div className="mx-auto mt-7 flex max-w-xs flex-col gap-2">
            <Link href="/signup" className="btn-primary w-full">
              Create an account
            </Link>
            <Link href="/login" className="btn-secondary w-full">
              Log in
            </Link>
            <Link
              href="/builders"
              className="mt-1 inline-flex items-center justify-center gap-1 text-sm font-medium text-zinc-700 hover:text-zinc-900"
            >
              Browse builders <span aria-hidden>→</span>
            </Link>
          </div>
        </section>

        <section>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-zinc-500">
            Recent activity
          </h2>
          <div className="space-y-3">
            {recent.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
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
