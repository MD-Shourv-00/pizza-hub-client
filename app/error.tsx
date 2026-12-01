"use client";
export default function DashboardError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="grid min-h-[50vh] place-items-center rounded-2xl border border-[var(--color-divider)] bg-[var(--color-card)] p-8 text-center">
      <div>
        <h2 className="font-[var(--font-heading)] text-2xl font-bold">
          Dashboard could not load
        </h2>
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">
          Check your connection and try again.
        </p>
        <button
          onClick={reset}
          className="mt-4 cursor-pointer rounded-xl bg-[var(--color-primary)] px-5 py-2.5 font-semibold text-[var(--color-text-on-primary)]">
          Retry
        </button>
      </div>
    </div>
  );
}
