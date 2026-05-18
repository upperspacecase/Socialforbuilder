import { resetSessionAction } from "@/lib/actions";

export default function DemoBanner() {
  return (
    <div className="border-b border-amber-200 bg-amber-50 text-xs text-amber-900">
      <div className="mx-auto flex max-w-2xl items-center justify-between gap-3 px-4 py-2">
        <span className="leading-snug">
          <strong>Mockup mode.</strong> Posts, follows, and edits live only in
          your browser session.
        </span>
        <form action={resetSessionAction}>
          <button
            type="submit"
            className="shrink-0 rounded-full border border-amber-300 bg-white px-2.5 py-1 font-medium hover:bg-amber-100"
          >
            Reset
          </button>
        </form>
      </div>
    </div>
  );
}
