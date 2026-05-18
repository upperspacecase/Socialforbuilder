import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { logoutAction, updateProfileAction } from "@/lib/actions";

type SearchParams = { error?: string };

export default function SettingsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const me = getCurrentUser();
  if (!me) redirect("/login");

  return (
    <div className="mx-auto max-w-md space-y-5">
      <h1 className="text-2xl font-semibold tracking-tight">Edit profile</h1>
      <p className="-mt-3 text-sm text-zinc-600">
        How other builders see you on Builders.
      </p>

      <form action={updateProfileAction} className="card space-y-4">
        {searchParams?.error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
            {searchParams.error}
          </div>
        )}

        <div>
          <label className="label" htmlFor="display_name">
            Display name
          </label>
          <input
            id="display_name"
            name="display_name"
            defaultValue={me.display_name ?? ""}
            maxLength={60}
            placeholder={me.username}
            className="input"
          />
        </div>

        <div>
          <label className="label" htmlFor="bio">
            Bio
          </label>
          <textarea
            id="bio"
            name="bio"
            defaultValue={me.bio ?? ""}
            maxLength={280}
            rows={4}
            placeholder="What are you building? What do you care about?"
            className="input resize-y"
          />
        </div>

        <div>
          <label className="label" htmlFor="website">
            Website
          </label>
          <input
            id="website"
            name="website"
            type="url"
            defaultValue={me.website ?? ""}
            maxLength={200}
            placeholder="https://"
            className="input"
          />
        </div>

        <div className="flex justify-end">
          <button type="submit" className="btn-primary">
            Save
          </button>
        </div>
      </form>

      <div className="card flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-sm font-semibold text-zinc-900">Log out</div>
          <div className="text-xs text-zinc-500">
            Signed in as @{me.username}.
          </div>
        </div>
        <form action={logoutAction}>
          <button type="submit" className="btn-secondary-sm">
            Log out
          </button>
        </form>
      </div>
    </div>
  );
}
