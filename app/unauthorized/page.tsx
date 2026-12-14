import Link from "next/link"
import { ShieldAlert, ArrowLeft } from "lucide-react"

export default function UnauthorizedPage() {
  return (
    <main className="bg-background flex min-h-screen items-center justify-center px-5">
      <div className="w-full max-w-md text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
          <ShieldAlert size={40} strokeWidth={1.7} />
        </div>

        <p className="mb-2 text-sm font-semibold tracking-widest text-[var(--color-primary)] uppercase">
          Access Denied
        </p>

        <h1 className="mb-3 text-4xl font-bold tracking-tight">Unauthorized</h1>

        <p className="text-muted-foreground mb-8 leading-relaxed">
          Sorry, you don&apos;t have permission to access this page. Please contact
          the administrator if you think this is a mistake.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-primary)] px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>
      </div>
    </main>
  )
}
