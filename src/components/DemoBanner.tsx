import { resetSessionAction } from "@/lib/actions";

export default function DemoBanner() {
  return (
    <div className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-center text-xs text-amber-900">
      <span className="mx-auto inline-flex max-w-2xl items-center justify-center gap-2">
        <span>
          <strong>Mockup mode.</strong> Posts, follows, and profile edits live
          only in your browser session.
        </span>
        <form action={resetSessionAction} className="inline">
          <button
            type="submit"
            className="rounded border border-amber-300 bg-white px-2 py-0.5 font-medium hover:bg-amber-100"
          >
            Reset
          </button>
        </form>
      </span>
    </div>
  );
}
