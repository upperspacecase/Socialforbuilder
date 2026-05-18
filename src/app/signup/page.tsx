import Link from "next/link";
import { redirect } from "next/navigation";
import { signupAction } from "@/lib/actions";
import { getCurrentUser } from "@/lib/session";

type SearchParams = { error?: string; u?: string };

export default function SignupPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  if (getCurrentUser()) redirect("/");
  return (
    <div className="mx-auto max-w-md">
      <h1 className="text-2xl font-semibold tracking-tight">
        Create your builder account
      </h1>
      <p className="mt-1 text-sm text-zinc-600">
        Free, no email required. Just a username.
      </p>

      <form action={signupAction} className="card mt-6 space-y-4">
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
            placeholder="ada"
            className="input"
            autoComplete="username"
          />
          <p className="mt-1 text-xs text-zinc-500">
            3-24 chars · lowercase letters, numbers, underscores
          </p>
        </div>

        <div>
          <label className="label" htmlFor="display_name">
            Display name (optional)
          </label>
          <input
            id="display_name"
            name="display_name"
            placeholder="Ada Lovelace"
            maxLength={60}
            className="input"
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
            minLength={8}
            className="input"
            autoComplete="new-password"
          />
          <p className="mt-1 text-xs text-zinc-500">At least 8 characters.</p>
        </div>

        <button type="submit" className="btn-primary w-full">
          Create account
        </button>

        <p className="text-center text-sm text-zinc-600">
          Already have an account?{" "}
          <Link href="/login" className="font-medium underline">
            Log in
          </Link>
        </p>
      </form>
    </div>
  );
}
