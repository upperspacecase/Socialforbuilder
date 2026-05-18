import Link from "next/link";
import Avatar from "./Avatar";
import { CompassIcon, HomeIcon, PlusIcon } from "./icons";

type Props = {
  username: string;
  displayName: string | null;
};

export default function BottomTabBar({ username, displayName }: Props) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-zinc-200 bg-white/95 backdrop-blur md:hidden">
      <div className="mx-auto flex max-w-2xl items-center justify-around px-6 py-2.5">
        <Link
          href="/"
          aria-label="Feed"
          className="rounded-full p-2 text-zinc-700 hover:bg-zinc-100"
        >
          <HomeIcon />
        </Link>
        <Link
          href="/builders"
          aria-label="Discover"
          className="rounded-full p-2 text-zinc-700 hover:bg-zinc-100"
        >
          <CompassIcon />
        </Link>
        <Link
          href="/#compose"
          aria-label="New post"
          className="-mt-6 inline-flex h-12 w-12 items-center justify-center rounded-full bg-zinc-900 text-white shadow-md hover:bg-zinc-800"
        >
          <PlusIcon />
        </Link>
        <Link href={`/b/${username}`} aria-label="Your profile">
          <Avatar username={username} name={displayName} size="sm" />
        </Link>
      </div>
    </nav>
  );
}
