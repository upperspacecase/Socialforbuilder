import Link from "next/link";
import FollowButton from "@/components/FollowButton";
import { getCurrentUser } from "@/lib/session";
import { listBuilders } from "@/lib/queries";
import { getState } from "@/lib/state";

export default function BuildersPage() {
  const me = getCurrentUser();
  const builders = listBuilders(me?.username);
  const followsSet = new Set(getState().follows);

  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Discover builders</h1>
        <p className="mt-1 text-sm text-zinc-600">
          People shipping things. Follow the ones whose work you&apos;re curious
          about.
        </p>
      </header>

      {builders.length === 0 ? (
        <div className="card text-sm text-zinc-600">
          No other builders yet. Be the first to{" "}
          <Link href="/signup" className="underline">
            join
          </Link>
          .
        </div>
      ) : (
        <ul className="space-y-3">
          {builders.map((b) => (
            <li key={b.username} className="card flex items-start justify-between gap-4">
              <div className="min-w-0">
                <Link
                  href={`/b/${b.username}`}
                  className="block font-medium text-zinc-900 hover:underline"
                >
                  {b.display_name || b.username}
                </Link>
                <div className="text-sm text-zinc-500">@{b.username}</div>
                {b.bio && (
                  <p className="mt-2 text-sm text-zinc-700">{b.bio}</p>
                )}
                <div className="mt-2 text-xs text-zinc-500">
                  {b.post_count} {b.post_count === 1 ? "post" : "posts"}
                  {" · "}
                  {b.follower_count}{" "}
                  {b.follower_count === 1 ? "follower" : "followers"}
                </div>
              </div>
              {me && (
                <FollowButton
                  username={b.username}
                  isFollowing={followsSet.has(b.username)}
                />
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
