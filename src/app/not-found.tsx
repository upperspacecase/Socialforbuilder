import Link from "next/link";

export default function NotFound() {
  return (
    <div className="card text-center">
      <h1 className="text-xl font-semibold">Not found</h1>
      <p className="mt-1 text-sm text-zinc-600">
        That page or builder doesn&apos;t exist.
      </p>
      <Link href="/" className="btn-secondary mt-4">
        Back to feed
      </Link>
    </div>
  );
}
