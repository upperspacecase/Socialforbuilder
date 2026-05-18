import { createPostAction } from "@/lib/actions";

export default function PostForm() {
  return (
    <form action={createPostAction} className="card space-y-3">
      <div className="flex items-center gap-3 text-sm">
        <label className="inline-flex items-center gap-1.5">
          <input
            type="radio"
            name="kind"
            value="update"
            defaultChecked
            className="accent-emerald-600"
          />
          <span>Project update</span>
        </label>
        <label className="inline-flex items-center gap-1.5">
          <input type="radio" name="kind" value="idea" className="accent-amber-600" />
          <span>Idea</span>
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
        maxLength={2000}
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
          Share
        </button>
      </div>
    </form>
  );
}
