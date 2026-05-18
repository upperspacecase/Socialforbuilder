import Link from "next/link";
import Avatar from "@/components/Avatar";
import FollowButton from "@/components/FollowButton";
import { getCurrentUser } from "@/lib/session";
import { listBuilders } from "@/lib/queries";
import { getState } from "@/lib/state";

function fmtCount(n: number): string {
  if (n < 1000) return String(n);
  if (n < 10_000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "k";
  return Math.round(n / 1000) + "k";
}

export default function BuildersPage() {
  const me = getCurrentUser();
  const builders = listBuilders(me?.username);
  const followsSet = new Set(getState().follows);

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">
          Discover builders
        </h1>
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
            <li
              key={b.username}
              className="card flex items-start gap-3"
            >
              <Link
                href={`/b/${b.username}`}
                aria-label={b.username}
                className="shrink-0"
              >
                <Avatar
                  username={b.username}
                  name={b.display_name}
                  size="md"
                />
              </Link>
              <div className="min-w-0 flex-1">
                <Link
                  href={`/b/${b.username}`}
                  className="block font-semibold text-zinc-900 hover:underline"
                >
                  {b.display_name || b.username}
                </Link>
                <div className="text-sm text-zinc-500">@{b.username}</div>
                {b.bio && (
                  <p className="mt-1.5 text-sm leading-snug text-zinc-700">
                    {b.bio}
                  </p>
                )}
                <div className="mt-2 text-xs text-zinc-500">
                  {b.post_count} {b.post_count === 1 ? "post" : "posts"}
                  {" · "}
                  {fmtCount(b.follower_count)}{" "}
                  {b.follower_count === 1 ? "follower" : "followers"}
                </div>
              </div>
              {me && (
                <div className="shrink-0 self-center">
                  <FollowButton
                    username={b.username}
                    isFollowing={followsSet.has(b.username)}
                  />
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
