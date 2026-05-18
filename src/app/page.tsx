import Link from "next/link";
import PostForm from "@/components/PostForm";
import PostCard from "@/components/PostCard";
import { getCurrentUser } from "@/lib/session";
import { feedFor, globalFeed } from "@/lib/queries";
import { getState } from "@/lib/state";

type SearchParams = { error?: string };

export default function HomePage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const me = getCurrentUser();

  if (!me) {
    const recent = globalFeed(10);
    return (
      <div className="space-y-8">
        <section className="card">
          <h1 className="text-2xl font-semibold tracking-tight">
            Share what you&apos;re building.
          </h1>
          <p className="mt-2 text-zinc-600">
            Builders is a quiet social feed for the makers among us. Post ideas
            as they spark, drop updates as you ship, and follow the minds whose
            work you find interesting.
          </p>
          <div className="mt-4 flex gap-2">
            <Link href="/signup" className="btn-primary">
              Create an account
            </Link>
            <Link href="/login" className="btn-secondary">
              Log in as a sample builder
            </Link>
            <Link href="/builders" className="btn-ghost">
              Browse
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

  return (
    <div className="space-y-6">
      {searchParams?.error && (
        <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
          {searchParams.error}
        </div>
      )}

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
