import Link from "next/link"
export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-[var(--color-bg)] px-5 text-center text-[var(--color-ink)]">
      <div>
        <p className="text-sm font-[var(--font-label)] tracking-[.3em] text-[var(--color-primary)]">
          ERROR 404
        </p>
        <h1 className="mt-3 text-6xl font-[var(--font-heading)] font-bold">
          Lost your slice?
        </h1>
        <p className="mt-4 text-[var(--color-text-muted)]">
          The page you are looking for does not exist or may have moved.
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex cursor-pointer rounded-full bg-[var(--color-primary)] px-6 py-3 font-semibold text-[var(--color-text-on-primary)]"
        >
          Back to home
        </Link>
      </div>
    </main>
  )
}
