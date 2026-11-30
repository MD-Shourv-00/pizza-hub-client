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

import { UtensilsCrossed, Loader2, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { signIn } from "@/lib/auth-client"
import toast from "react-hot-toast"
import { useRouter } from "next/navigation"
import GoBackHomeBtn from "@/components/goBackhomeBtn"

export default function SignInPage() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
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
      router.push("/dashboard")
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      )

      toast.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--color-background)] px-4 py-10">
      <Card className="w-full max-w-md border-[var(--color-divider)] bg-[var(--color-card)] shadow-xl">
        <CardHeader className="space-y-3 text-center">
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[var(--color-primary)] text-white">
            <GoBackHomeBtn />
          </div>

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
        </CardContent>
      </Card>
    </main>
  )
}
