"use client"

import { useState } from "react"
// import { signUp } from "@/lib/auth-client";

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
import { Loader2 } from "lucide-react"
import { signUp } from "@/lib/auth-client"
import toast from "react-hot-toast"
import { useRouter } from "next/navigation"
import GoBackHomeBtn from "@/components/goBackhomeBtn"

export default function SignUpPage() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter();

  const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      // 1. Collect form data
      const formData = new FormData(e.currentTarget)

      const data = Object.fromEntries(formData.entries()) as {
        name: string
        email: string
        password: string
        role: "customer" | "vendor"
        image: File
      }

      
      // 2. Validate password
      const strongPassword =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,}$/
      
      if (!strongPassword.test(data.password)) {
        throw new Error(
          "Password must contain uppercase, lowercase, number and special character (minimum 6 characters)."
        )
      }
      
      // 3. Validate image
      if (!data.image || data.image.size === 0) {
        throw new Error("Please upload your profile image.")
      }
      
      
      if (!data.image.type.startsWith("image/")) {
        throw new Error("Please upload a valid image.")
      }
      
      if (data.image.size > 5 * 1024 * 1024) {
        throw new Error("Image size must be less than 5MB.")
      }
      
      // 4. Upload image to ImgBB
      const imageFormData = new FormData()
      imageFormData.append("image", data.image)
      
      const imageResponse = await fetch(
        `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`,
        {
          method: "POST",
          body: imageFormData,
        }
      )
      
      const imageResult = await imageResponse.json()
      
      console.log(imageResult)

      if (!imageResponse.ok || !imageResult.success) {
        throw new Error("Image upload failed. Please try again.")
      }

      const imageUrl = imageResult.data.url

      // 5. Sign up with Better Auth
      const result = await signUp.email({
        name: data.name,
        email: data.email,
        password: data.password,
        image: imageUrl,
        role: data.role,
      })

      if (result.error) {
        throw new Error(result.error.message)
      }

      toast.success("Account created successfully!")

      router.push('/dashboard')
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.")
      toast.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--color-background)] px-4 py-10">
      <Card className="w-full max-w-lg border-[var(--color-divider)] bg-[var(--color-card)] shadow-xl">
        <CardHeader className="space-y-3 text-center">
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[var(--color-primary)] text-white">
            <GoBackHomeBtn />
          </div>

          <CardTitle className="text-2xl font-bold text-[var(--color-foreground)] sm:text-3xl">
            Join PizzaHub
          </CardTitle>

          <CardDescription className="text-[var(--color-muted-foreground)]">
            Create your account and discover delicious food around you.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSignUp} className="space-y-5">
            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                required
                autoComplete="name"
              />
            </div>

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
                placeholder="Create a strong password"
                minLength={6}
                required
                autoComplete="new-password"
              />
              <p className="text-xs text-[var(--color-muted-foreground)]">
                Minimum 6 characters with uppercase, lowercase, number and
                special character.
              </p>
            </div>

            {/* Role */}
            <div className="space-y-2">
              <Label htmlFor="role">Account Type</Label>
              <select
                id="role"
                name="role"
                required
                defaultValue="customer"
                className="h-10 w-full rounded-md border border-[var(--color-divider)] bg-[var(--color-background)] px-3 text-sm text-[var(--color-foreground)] outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
              >
                <option value="" disabled>
                  Select your account type
                </option>
                <option value="customer">Customer</option>
                <option value="vendor">Vendor</option>
              </select>
            </div>

            {/* Profile Image */}
            <div className="space-y-2">
              <Label htmlFor="image">Profile Image</Label>
              <Input
                id="image"
                name="image"
                type="file"
                accept="image/*"
                required
                className="cursor-pointer file:mr-3 file:rounded-md file:border-0 file:bg-[var(--color-primary)] file:px-3 file:py-1 file:text-white"
              />
              <p className="text-xs text-[var(--color-muted-foreground)]">
                JPG, PNG or WEBP. Maximum size 5MB.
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
                  Creating Account...
                </>
              ) : (
                "Create Account"
              )}
            </Button>

            <p className="text-center text-sm text-[var(--color-muted-foreground)]">
              Already have an account?{" "}
              <a
                href="/login"
                className="cursor-pointer font-semibold text-[var(--color-primary)] hover:underline"
              >
                Sign in
              </a>
            </p>
          </form>
        </CardContent>
      </Card>
    </main>
  )
}
