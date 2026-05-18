import Link from "next/link";
import { redirect } from "next/navigation";
import { loginAction } from "@/lib/actions";
import { getCurrentUser } from "@/lib/session";

type SearchParams = { error?: string; u?: string };

export default function LoginPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  if (getCurrentUser()) redirect("/");
  return (
    <div className="mx-auto max-w-md">
      <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
      <p className="mt-1 text-sm text-zinc-600">
        Log in to share updates and check your feed.
      </p>

      <form action={loginAction} className="card mt-6 space-y-4">
        {searchParams?.error && (
          <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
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
            className="input"
            autoComplete="username"
          />
        </div>

        <div>
          <label className="label" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            className="input"
            autoComplete="current-password"
          />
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
    </div>
  );
}
