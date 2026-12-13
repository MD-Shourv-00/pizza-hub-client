import GoBackHomeBtn from "@/components/goBackhomeBtn"
import { Mail, LockKeyhole } from "lucide-react"

export default function BlockedPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-5 py-12 dark:bg-black">
      <div className="w-full max-w-lg text-center">
        {/* Icon */}
        <GoBackHomeBtn/>

        {/* Status */}
        <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/10 px-4 py-2 text-xs font-bold tracking-widest text-red-500 uppercase">
          <LockKeyhole size={14} />
          Account Restricted
        </span>

        {/* Heading */}
        <h1 className="mb-5 text-4xl font-black tracking-tight text-black sm:text-5xl dark:text-white">
          You&apos;re Blocked
        </h1>

        <p className="mb-8 text-base leading-7 text-black/60 dark:text-white/60">
          Your account has been temporarily restricted by our administration
          team. You currently don&apos;t have permission to access this platform.
        </p>

        {/* Information */}
        <div className="mb-6 rounded-2xl border border-black/10 bg-black/[0.03] p-6 text-left dark:border-white/10 dark:bg-white/[0.04]">
          <h3 className="mb-2 font-bold text-black dark:text-white">
            What can you do?
          </h3>

          <p className="mb-5 text-sm leading-6 text-black/60 dark:text-white/60">
            If you believe this restriction was made by mistake, please contact
            our support team to request a review of your account.
          </p>

          <div className="flex items-center gap-3 rounded-xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-black">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--color-primary)]/10">
              <Mail className="text-[var(--color-primary)]" size={20} />
            </div>

            <div className="min-w-0">
              <p className="mb-1 text-xs text-black/40 dark:text-white/40">
                Contact Support
              </p>
              <a
                href="mailto:support@example.com"
                className="text-sm font-semibold break-all text-black transition-colors hover:text-[var(--color-primary)] dark:text-white"
              >
                support@example.com
              </a>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <p className="mb-8 text-xs leading-5 text-black/40 dark:text-white/40">
          Please include your registered email address and a brief explanation
          of why you believe your account should be restored.
        </p>

        {/* Footer */}
        <div className="border-t border-black/10 pt-6 dark:border-white/10">
          <p className="text-xs text-black/40 dark:text-white/40">
            Need help? Contact our support team.
          </p>
          <p className="mt-2 text-xs font-medium text-black/50 dark:text-white/50">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </div>
    </main>
  )
}
