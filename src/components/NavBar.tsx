import Link from "next/link";
import { logoutAction } from "@/lib/actions";

type Props = {
  me: { username: string; display_name: string | null } | null;
};

export default function NavBar({ me }: Props) {
  return (
    <header className="sticky top-0 z-20 border-b border-zinc-200 bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-block h-7 w-7 rounded-md bg-zinc-900" />
          <span className="text-base font-semibold tracking-tight">Builders</span>
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          {me ? (
            <>
              <Link href="/" className="btn-ghost hidden md:inline-flex">
                Feed
              </Link>
              <Link
                href="/builders"
                className="btn-ghost hidden md:inline-flex"
              >
                Discover
              </Link>
              <Link
                href={`/b/${me.username}`}
                className="btn-ghost hidden md:inline-flex"
              >
                Profile
              </Link>
              <form action={logoutAction}>
                <button type="submit" className="btn-ghost">
                  Log out
                </button>
              </form>
            </>
          ) : (
            <>
              <Link
                href="/builders"
                className="btn-ghost hidden sm:inline-flex"
              >
                Discover
              </Link>
              <Link href="/login" className="btn-ghost">
                Log in
              </Link>
              <Link href="/signup" className="btn-primary-sm">
                Sign up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
