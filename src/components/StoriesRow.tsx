import Link from "next/link";
import Avatar from "./Avatar";

export type StoriesPerson = {
  username: string;
  display_name: string | null;
};

type Props = {
  me: StoriesPerson;
  following: StoriesPerson[];
};

export default function StoriesRow({ me, following }: Props) {
  if (following.length === 0) return null;
  return (
    <div className="no-scrollbar -mx-4 overflow-x-auto px-4">
      <div className="flex gap-4">
        {following.map((u) => (
          <Link
            key={u.username}
            href={`/b/${u.username}`}
            className="flex w-16 shrink-0 flex-col items-center gap-1.5"
          >
            <Avatar
              username={u.username}
              name={u.display_name}
              size="lg"
            />
            <span className="w-full truncate text-center text-xs text-zinc-700">
              {u.display_name || u.username}
            </span>
          </Link>
        ))}
        <Link
          href={`/b/${me.username}`}
          className="flex w-16 shrink-0 flex-col items-center gap-1.5"
        >
          <Avatar username={me.username} name={me.display_name} size="lg" ring />
          <span className="text-xs font-medium text-zinc-900">You</span>
        </Link>
      </div>
    </div>
  );
}
