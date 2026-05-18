import Link from "next/link";
import { notFound } from "next/navigation";
import Avatar from "@/components/Avatar";
import PostCard from "@/components/PostCard";
import FollowButton from "@/components/FollowButton";
import { getCurrentUser } from "@/lib/session";
import {
  followerCount,
  followingCount,
  getUser,
  isFollowing,
  postsByUsername,
} from "@/lib/queries";

type Props = {
  params: { username: string };
  searchParams: { tab?: string };
};

type Tab = "all" | "ideas" | "updates";

function fmtCount(n: number): string {
  if (n < 1000) return String(n);
  if (n < 10_000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "k";
  return Math.round(n / 1000) + "k";
}

export default function ProfilePage({ params, searchParams }: Props) {
  const username = params.username.toLowerCase();
  const user = getUser(username);
  if (!user) notFound();

  const me = getCurrentUser();
  const isMe = me?.username === user.username;
  const posts = postsByUsername(user.username);
  const followers = followerCount(user.username);
  const following = followingCount(user.username);
  const youFollow = !!me && !isMe && isFollowing(user.username);

  const tabRaw = searchParams?.tab;
  const tab: Tab =
    tabRaw === "ideas" || tabRaw === "updates" ? tabRaw : "all";
  const visiblePosts =
    tab === "ideas"
      ? posts.filter((p) => p.kind === "idea")
      : tab === "updates"
        ? posts.filter((p) => p.kind === "update")
        : posts;

  return (
    <div className="space-y-5">
      <section className="card">
        <div className="flex items-start gap-4">
          <Avatar
            username={user.username}
            name={user.display_name}
            size="xl"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h1 className="text-lg font-semibold leading-tight tracking-tight">
                  {user.display_name || user.username}
                </h1>
                <div className="text-sm text-zinc-500">@{user.username}</div>
              </div>
              <div className="shrink-0">
                {isMe ? (
                  <Link href="/settings" className="btn-secondary-sm">
                    Edit profile
                  </Link>
                ) : me ? (
                  <FollowButton
                    username={user.username}
                    isFollowing={youFollow}
                  />
                ) : (
                  <Link href="/login" className="btn-primary-sm">
                    Log in to follow
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>

        {user.bio && (
          <p className="mt-3 whitespace-pre-wrap text-sm leading-snug text-zinc-800">
            {user.bio}
          </p>
        )}
        {user.website && (
          <a
            href={user.website}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="mt-2 inline-block break-all text-sm text-blue-700 hover:underline"
          >
            {user.website}
          </a>
        )}

        <dl className="mt-4 flex items-center gap-6 text-sm">
          <div>
            <dt className="text-xs text-zinc-500">Followers</dt>
            <dd className="text-base font-semibold text-zinc-900">
              {fmtCount(followers)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-zinc-500">Following</dt>
            <dd className="text-base font-semibold text-zinc-900">
              {fmtCount(following)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-zinc-500">Posts</dt>
            <dd className="text-base font-semibold text-zinc-900">
              {posts.length}
            </dd>
          </div>
        </dl>
      </section>

      <nav className="-mx-4 flex gap-1 border-b border-zinc-200 px-4">
        <Link
          href={`/b/${user.username}`}
          className={"tab " + (tab === "all" ? "tab-active" : "")}
        >
          Posts
        </Link>
        <Link
          href={`/b/${user.username}?tab=ideas`}
          className={"tab " + (tab === "ideas" ? "tab-active" : "")}
        >
          Ideas
        </Link>
        <Link
          href={`/b/${user.username}?tab=updates`}
          className={"tab " + (tab === "updates" ? "tab-active" : "")}
        >
          Updates
        </Link>
      </nav>

      <section>
        {visiblePosts.length === 0 ? (
          <div className="card text-sm text-zinc-600">
            {isMe
              ? tab === "all"
                ? "You haven't posted anything yet."
                : `No ${tab} yet.`
              : `${user.display_name || user.username} hasn't posted ${
                  tab === "all" ? "anything" : tab
                } yet.`}
          </div>
        ) : (
          <div className="space-y-3">
            {visiblePosts.map((p) => (
              <PostCard
                key={p.id}
                post={p}
                canDelete={isMe && p.is_session_post}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
