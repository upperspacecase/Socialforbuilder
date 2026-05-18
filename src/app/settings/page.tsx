import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { updateProfileAction } from "@/lib/actions";

type SearchParams = { error?: string };

export default function SettingsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const me = getCurrentUser();
  if (!me) redirect("/login");

  return (
    <div className="mx-auto max-w-md">
      <h1 className="text-2xl font-semibold tracking-tight">Edit profile</h1>
      <p className="mt-1 text-sm text-zinc-600">
        How other builders see you on Builders.
      </p>

      <form action={updateProfileAction} className="card mt-6 space-y-4">
        {searchParams?.error && (
          <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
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
    </div>
  );
}
