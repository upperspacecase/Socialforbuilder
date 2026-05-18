import { createPostAction } from "@/lib/actions";

export default function PostForm() {
  return (
    <form
      id="compose"
      action={createPostAction}
      className="card scroll-mt-20 space-y-3"
    >
      <div className="flex rounded-full bg-zinc-100 p-1 text-sm">
        <label className="relative flex-1">
          <input
            type="radio"
            name="kind"
            value="update"
            defaultChecked
            className="peer sr-only"
          />
          <span className="block cursor-pointer rounded-full px-3 py-1.5 text-center font-medium text-zinc-600 peer-checked:bg-emerald-500 peer-checked:text-white">
            Update
          </span>
        </label>
        <label className="relative flex-1">
          <input type="radio" name="kind" value="idea" className="peer sr-only" />
          <span className="block cursor-pointer rounded-full px-3 py-1.5 text-center font-medium text-zinc-600 peer-checked:bg-amber-500 peer-checked:text-white">
            Idea
          </span>
        </label>
      </div>

      <input
        name="project"
        placeholder="Project name (optional)"
        maxLength={80}
        className="input"
      />

      <textarea
        name="body"
        required
        rows={4}
        maxLength={1000}
        placeholder="What did you ship today? What are you noodling on?"
        className="input resize-y"
      />

      <input
        name="link"
        type="url"
        placeholder="Link (optional, https://...)"
        maxLength={300}
        className="input"
      />

      <div className="flex justify-end">
        <button type="submit" className="btn-primary">
          Post
        </button>
      </div>
    </form>
  );
}
