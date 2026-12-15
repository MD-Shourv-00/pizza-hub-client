"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { KeyRound, Loader2 } from "lucide-react"
import Link from "next/link"
import { signIn } from "@/lib/auth-client"
import toast from "react-hot-toast"
import { useRouter } from "next/navigation"
import GoBackHomeBtn from "@/components/goBackhomeBtn"

/** Demo accounts shown on the login screen so testers don't have to remember them. */
const TEST_ACCOUNTS = [
  { role: "Admin", email: "admin@gmail.com", password: "1q2w3e4r5t@Rabbi" },
]

export default function SignInPage() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const router = useRouter()

  const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      // 1. Collect form data
      const formData = new FormData(e.currentTarget)

      const data = Object.fromEntries(formData.entries()) as {
        email: string
        password: string
      }

      // 2. Validate password
      const strongPassword =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,}$/

      if (!strongPassword.test(data.password)) {
        throw new Error(
          "Please enter a valid password (minimum 6 characters with uppercase, lowercase, number and special character)."
        )
      }

      // 3. Sign in with Better Auth
      const result = await signIn.email({
        email: data.email,
        password: data.password,
      })

      if (result.error) {
        throw new Error(result.error.message || "Invalid email or password.")
      }

      toast.success("Login successfully!")

      // Redirect after successful sign-in
      router.push("/")
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."

      setError(message)
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--color-background)] px-4 py-10">
      <Card className="w-full max-w-md border-[var(--color-divider)] bg-[var(--color-card)] shadow-xl">
        <CardHeader className="space-y-3 text-center">
            <GoBackHomeBtn />

          <CardTitle className="text-2xl font-bold text-[var(--color-foreground)] sm:text-3xl">
            Welcome Back!
          </CardTitle>

          <CardDescription className="text-[var(--color-muted-foreground)]">
            Sign in to your PizzaHub account and enjoy delicious food.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSignIn} className="space-y-5">
            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="Enter your password"
                minLength={6}
                required
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />

              <p className="text-xs text-[var(--color-muted-foreground)]">
                Minimum 6 characters with uppercase, lowercase, number and
                special character.
              </p>
            </div>

            {/* Error */}
            {error && (
              <p className="rounded-md border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-500">
                {error}
              </p>
            )}

            {/* Submit */}
            <Button
              type="submit"
              disabled={loading}
              className="h-11 w-full cursor-pointer bg-[var(--color-primary)] font-semibold text-white hover:opacity-90"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Signing In...
                </>
              ) : (
                "Sign In"
              )}
            </Button>

            {/* Sign Up */}
            <p className="text-center text-sm text-[var(--color-muted-foreground)]">
              Don&apos;t have an account?{" "}
              <Link
                href="/sign-up"
                className="cursor-pointer font-semibold text-[var(--color-primary)] hover:underline"
              >
                Create Account
              </Link>
            </p>
          </form>

          {/* Test credentials — development helper */}
          <div className="mt-5 rounded-2xl border border-dashed border-[var(--color-divider)] bg-[var(--color-surface-elevated)] p-4">
            <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
              <KeyRound className="size-3.5" />
              Test credentials
            </p>

            <div className="space-y-2">
              {TEST_ACCOUNTS.map((account) => (
                <div
                  key={account.email}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--color-divider)] bg-[var(--color-card)] px-3 py-2.5"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wide text-[var(--color-primary)]">
                      {account.role}
                    </p>
                    <p className="truncate font-mono text-xs text-[var(--color-ink)]">
                      {account.email}
                    </p>
                    <p className="truncate font-mono text-xs text-[var(--color-text-muted)]">
                      {account.password}
                    </p>
                  </div>

                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="cursor-pointer"
                    onClick={() => {
                      setEmail(account.email)
                      setPassword(account.password)
                    }}
                  >
                    Use
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </main>
  )
}
