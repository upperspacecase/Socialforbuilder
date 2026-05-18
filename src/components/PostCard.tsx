import Link from "next/link";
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
      <header className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm">
          <Link
            href={`/b/${post.author_username}`}
            className="font-medium text-zinc-900 hover:underline"
          >
            {post.author_display_name || post.author_username}
          </Link>
          <span className="text-zinc-500">@{post.author_username}</span>
          <span className="text-zinc-300">·</span>
          <span className="text-zinc-500">{timeAgo(post.created_at)}</span>
        </div>
        <span
          className={
            "badge " +
            (isIdea
              ? "bg-amber-100 text-amber-800"
              : "bg-emerald-100 text-emerald-800")
          }
        >
          {isIdea ? "idea" : "update"}
        </span>
      </header>

      {post.project && (
        <div className="mt-2 text-xs uppercase tracking-wide text-zinc-500">
          {post.project}
        </div>
      )}

      <p className="mt-2 whitespace-pre-wrap text-[15px] leading-relaxed text-zinc-800">
        {post.body}
      </p>

      {post.link && (
        <a
          href={post.link}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="mt-3 inline-block break-all text-sm text-blue-700 hover:underline"
        >
          {post.link}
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
