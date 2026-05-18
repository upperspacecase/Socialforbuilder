import Link from "next/link";
import Avatar from "./Avatar";
import { LinkIcon } from "./icons";
import { FeedPost } from "@/lib/queries";
import { timeAgo } from "@/lib/time";
import { deletePostAction } from "@/lib/actions";

type Props = {
  post: FeedPost;
  canDelete?: boolean;
};

export default function PostCard({ post, canDelete }: Props) {
  const isIdea = post.kind === "idea";
  return (
    <article className="card">
      <header className="flex items-start gap-3">
        <Link
          href={`/b/${post.author_username}`}
          aria-label={post.author_username}
        >
          <Avatar
            username={post.author_username}
            name={post.author_display_name}
            size="sm"
          />
        </Link>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-sm leading-tight">
            <Link
              href={`/b/${post.author_username}`}
              className="font-semibold text-zinc-900 hover:underline"
            >
              {post.author_display_name || post.author_username}
            </Link>
            <span className="text-zinc-500">@{post.author_username}</span>
            <span className="text-zinc-300">·</span>
            <span className="text-zinc-500">{timeAgo(post.created_at)}</span>
          </div>
          {post.project && (
            <div className="mt-0.5 text-xs uppercase tracking-wide text-zinc-500">
              {post.project}
            </div>
          )}
        </div>
        <span className={isIdea ? "badge-idea" : "badge-update"}>
          {isIdea ? "idea" : "update"}
        </span>
      </header>

      <p className="mt-3 whitespace-pre-wrap text-[15px] leading-relaxed text-zinc-800">
        {post.body}
      </p>

      {post.link && (
        <a
          href={post.link}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="mt-3 inline-flex items-center gap-1.5 break-all text-sm text-blue-700 hover:underline"
        >
          <LinkIcon />
          <span className="truncate">{post.link}</span>
        </a>
      )}

      {canDelete && (
        <form action={deletePostAction} className="mt-3 flex justify-end">
          <input type="hidden" name="id" value={post.id} />
          <button type="submit" className="btn-danger">
            Delete
          </button>
        </form>
      )}
    </article>
  );
}
