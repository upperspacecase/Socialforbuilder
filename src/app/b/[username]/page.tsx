import Link from "next/link";
import { notFound } from "next/navigation";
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

type Props = { params: { username: string } };

export default function ProfilePage({ params }: Props) {
  const username = params.username.toLowerCase();
  const user = getUser(username);
  if (!user) notFound();

  const me = getCurrentUser();
  const isMe = me?.username === user.username;
  const posts = postsByUsername(user.username);
  const followers = followerCount(user.username);
  const following = followingCount(user.username);
  const youFollow = !!me && !isMe && isFollowing(user.username);

  return (
    <div className="space-y-6">
      <section className="card">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h1 className="text-xl font-semibold tracking-tight">
              {user.display_name || user.username}
            </h1>
            <div className="text-sm text-zinc-500">@{user.username}</div>
            {user.bio && (
              <p className="mt-3 whitespace-pre-wrap text-sm text-zinc-800">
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
            <div className="mt-3 flex gap-4 text-sm text-zinc-600">
              <span>
                <strong className="text-zinc-900">{followers}</strong>{" "}
                {followers === 1 ? "follower" : "followers"}
              </span>
              <span>
                <strong className="text-zinc-900">{following}</strong> following
              </span>
              <span>
                <strong className="text-zinc-900">{posts.length}</strong>{" "}
                {posts.length === 1 ? "post" : "posts"}
              </span>
            </div>
          </div>

          <div className="shrink-0">
            {isMe ? (
              <Link href="/settings" className="btn-secondary">
                Edit profile
              </Link>
            ) : me ? (
              <FollowButton
                username={user.username}
                isFollowing={youFollow}
              />
            ) : (
              <Link href="/login" className="btn-primary">
                Log in to follow
              </Link>
            )}
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-zinc-500">
          Posts
        </h2>
        {posts.length === 0 ? (
          <div className="card text-sm text-zinc-600">
            {isMe
              ? "You haven't posted anything yet."
              : `${user.display_name || user.username} hasn't posted yet.`}
          </div>
        ) : (
          <div className="space-y-3">
            {posts.map((p) => (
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
