import Link from "next/link";
import { redirect } from "next/navigation";
import Avatar from "@/components/Avatar";
import { loginAction, quickLoginAction } from "@/lib/actions";
import { getCurrentUser } from "@/lib/session";
import { MOCK_USERS } from "@/lib/mock";

type SearchParams = { error?: string; u?: string };

export default function LoginPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  if (getCurrentUser()) redirect("/");
  return (
    <div className="mx-auto max-w-md space-y-5">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
        <p className="mt-1 text-sm text-zinc-600">
          Log in to share updates and check your feed.
        </p>
      </div>

      <form action={loginAction} className="card space-y-4">
        {searchParams?.error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
            {searchParams.error}
          </div>
        )}

        <div>
          <label className="label" htmlFor="username">
            Username
          </label>
          <input
            id="username"
            name="username"
            required
            defaultValue={searchParams?.u ?? ""}
            placeholder="ada"
            className="input"
            autoComplete="username"
          />
          <p className="mt-1 text-xs text-zinc-500">
            Mockup mode — any username works. No password.
          </p>
        </div>

        <button type="submit" className="btn-primary w-full">
          Log in
        </button>

        <p className="text-center text-sm text-zinc-600">
          New here?{" "}
          <Link href="/signup" className="font-medium underline">
            Create an account
          </Link>
        </p>
      </form>

      <div className="card">
        <h2 className="text-sm font-semibold text-zinc-800">
          Or log in as a sample builder
        </h2>
        <ul className="mt-3 divide-y divide-zinc-100">
          {MOCK_USERS.map((u) => (
            <li key={u.username} className="py-2 first:pt-0 last:pb-0">
              <form
                action={quickLoginAction}
                className="flex items-center gap-3"
              >
                <input type="hidden" name="username" value={u.username} />
                <Avatar username={u.username} name={u.display_name} size="md" />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm">
                    <span className="font-semibold text-zinc-900">
                      {u.display_name}
                    </span>{" "}
                    <span className="text-zinc-500">@{u.username}</span>
                  </div>
                  <p className="truncate text-xs text-zinc-600">{u.bio}</p>
                </div>
                <button type="submit" className="btn-secondary-sm shrink-0">
                  Log in
                </button>
              </form>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
