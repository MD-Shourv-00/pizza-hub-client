"use client"

import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import PageHeader from "@/components/dashboard/PageHeader"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import toast from "react-hot-toast"
import { getErrorMessage } from "@/lib/dashboard-utils"
import {
  ArrowRight,
  Banknote,
  ImagePlus,
  Info,
  LoaderCircle,
  MapPin,
  Pizza,
} from "lucide-react"
import { Separator } from "@base-ui/react"
import {
  countVendorMenuItem,
  createMenuItem,
  getVendorSubscription,
} from "@/lib/apiAction/vendor"
import { useSessionClient } from "@/lib/currentUserSession/useSessionClient"

const categories = ["Pizza", "Burger", "Pasta", "Sides", "Dessert", "Drinks"]

export default function AddMenuItem() {
  const router = useRouter(),
    [busy, setBusy] = useState(false),
    [isPro, setIsPro] = useState(false)

  // session
  const { user } = useSessionClient()

  useEffect(() => {
    async function LoadUser() {
      const res = await getVendorSubscription(user?.id)
      if (res.subscription === "premium") {
        setIsPro(true)
      }
    }
    LoadUser()
  }, [user])

  const categoryRef = useRef<HTMLInputElement>(null)

  // verify how many item

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setBusy(true)

    try {
      const fd = new FormData(e.currentTarget)
      const data = Object.fromEntries(fd.entries())

      const file = data.image as File

      //filter premium user
         const counter = await countVendorMenuItem(user?.id)
         console.log("total menuItem", counter)

         if (counter > 3) {
           if (!isPro) {
             router.push("/dashboard/vendor/subscription")
           }
         }

      //check file and file size
      if (!file || !file.size) throw new Error("Please select an image file.")

      const imageFormData = new FormData()
      imageFormData.append("image", file)

      const imageResponse = await fetch(
        `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`,
        {
          method: "POST",
          body: imageFormData,
        }
      )

      const imageResult = await imageResponse.json()

      if (!imageResponse.ok || !imageResult.success)
        throw new Error("Image upload failed. Please try again.")

      const itemsData = {
        ...data,
        image: imageResult.data.url,
        price: Number(data.price),
        status: "pending",
        vendorId: user?.id,
        vendorEmail: user?.email,
        active: true,
        createdAt: new Date(),
      }

      console.log(itemsData)

      await createMenuItem(itemsData)

      toast.success("Menu item created successfully!")

      router.push("/dashboard/vendor/menu-items")
    } catch (err: unknown) {
      toast.error(getErrorMessage(err))
    } finally {
      setBusy(false)
    }
  }
  return (
    <div className="w-full space-y-6">
      <PageHeader
        title="Add menu item"
        description="Bring something delicious to PizzaHub. Submit your item for review and get it ready for customers."
      />

      <Card className="max-w-5xl overflow-hidden rounded-2xl border border-[var(--color-divider)] bg-[var(--color-card)] shadow-sm">
        <CardContent className="p-5 sm:p-7 lg:p-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Form Header */}
            <div className="flex items-center gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
                <Pizza size={25} strokeWidth={1.8} />
              </div>

              <div className="space-y-1">
                <h2 className="text-lg font-bold text-[var(--color-text)]">
                  Create a menu item
                </h2>
                <p className="text-sm text-[var(--color-text-muted)]">
                  Add your pizza details and make it available for customers.
                </p>
              </div>
            </div>

            <Separator className="bg-[var(--color-divider)]" />

            {/* Basic Information */}
            <section className="space-y-5">
              <div>
                <h3 className="text-base font-semibold text-[var(--color-text)]">
                  Basic information
                </h3>
                <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                  Give your menu item a name and choose its category.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {/* Item Name */}
                <div className="space-y-2 sm:col-span-2">
                  <Label className="text-[var(--color-text)]">
                    Item name <span className="text-red-500">*</span>
                  </Label>

                  <Input
                    name="itemName"
                    required
                    placeholder="e.g. Spicy chicken pizza"
                    className="h-12 rounded-xl border-[var(--color-divider)] bg-[var(--color-background)] text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus-visible:ring-[var(--color-primary)]"
                  />
                </div>

                {/* Image Upload */}
                <div className="space-y-2">
                  <Label className="text-[var(--color-text)]">
                    Pizza image <span className="text-red-500">*</span>
                  </Label>

                  <label className="group flex min-h-[190px] cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-[var(--color-divider)] bg-[var(--color-background)] p-5 text-center transition hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)]/5">
                    <div className="flex size-12 items-center justify-center rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)] transition group-hover:scale-105">
                      <ImagePlus size={24} strokeWidth={1.8} />
                    </div>

                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-[var(--color-text)]">
                        Click to upload image
                      </p>
                      <p className="text-xs text-[var(--color-text-muted)]">
                        JPG, PNG or WEBP
                      </p>
                    </div>

                    <Input
                      name="image"
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      required
                      className="h-auto max-w-[230px] cursor-pointer border-0 bg-transparent text-xs text-[var(--color-text-muted)] file:mr-3 file:rounded-full file:border-0 file:bg-[var(--color-primary)]/10 file:px-3 file:font-medium file:text-[var(--color-primary)] hover:file:bg-[var(--color-primary)]/20"
                    />
                  </label>
                </div>

                {/* Category */}
                <div className="space-y-2">
                  <Label className="text-[var(--color-text)]">
                    Category <span className="text-red-500">*</span>
                  </Label>

                  <Select
                    name="category"
                    onValueChange={(value) => {
                      if (typeof value === "string" && categoryRef.current) {
                        categoryRef.current.value = value
                      }
                    }}
                    required
                  >
                    <SelectTrigger className="h-12 w-full rounded-xl border-[var(--color-divider)] bg-[var(--color-background)] text-[var(--color-text)] shadow-none focus:ring-[var(--color-primary)] data-[placeholder]:text-[var(--color-text-muted)]">
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>

                    <SelectContent
                      sideOffset={6}
                      className="max-h-64 rounded-xl border-[var(--color-divider)] bg-[var(--color-card)] p-1.5 text-[var(--color-text)] shadow-xl"
                    >
                      {categories.map((x) => (
                        <SelectItem
                          key={x}
                          value={x}
                          className="cursor-pointer rounded-lg py-2.5 text-sm focus:bg-[var(--color-primary)]/10 focus:text-[var(--color-text)]"
                        >
                          {x}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <input
                    name="category"
                    type="hidden"
                    ref={categoryRef}
                    required
                  />

                  <p className="text-xs text-[var(--color-text-muted)]">
                    Choose the category that best describes your item.
                  </p>
                </div>
              </div>
            </section>

            <Separator className="bg-[var(--color-divider)]" />

            {/* Pricing & Location */}
            <section className="space-y-5">
              <div>
                <h3 className="text-base font-semibold text-[var(--color-text)]">
                  Pricing & location
                </h3>
                <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                  Set your price and specify where your item is available.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {/* Price */}
                <div className="space-y-2">
                  <Label className="text-[var(--color-text)]">
                    Price (BDT) <span className="text-red-500">*</span>
                  </Label>

                  <div className="relative">
                    <Banknote
                      size={17}
                      strokeWidth={1.8}
                      className="absolute top-1/2 left-3 -translate-y-1/2 text-[var(--color-text-muted)]"
                    />

                    <Input
                      name="price"
                      type="number"
                      min="1"
                      required
                      placeholder="450"
                      className="h-12 rounded-xl border-[var(--color-divider)] bg-[var(--color-background)] pl-10 text-[var(--color-text)] focus-visible:ring-[var(--color-primary)]"
                    />
                  </div>
                </div>

                {/* Area */}
                <div className="space-y-2">
                  <Label className="text-[var(--color-text)]">
                    Area <span className="text-red-500">*</span>
                  </Label>

                  <div className="relative">
                    <MapPin
                      size={17}
                      strokeWidth={1.8}
                      className="absolute top-1/2 left-3 -translate-y-1/2 text-[var(--color-text-muted)]"
                    />

                    <Input
                      name="area"
                      required
                      placeholder="e.g. Dhanmondi"
                      className="h-12 rounded-xl border-[var(--color-divider)] bg-[var(--color-background)] pl-10 text-[var(--color-text)] focus-visible:ring-[var(--color-primary)]"
                    />
                  </div>
                </div>

                {/* City */}
                <div className="space-y-2">
                  <Label className="text-[var(--color-text)]">
                    City <span className="text-red-500">*</span>
                  </Label>

                  <div className="relative">
                    <MapPin
                      size={17}
                      strokeWidth={1.8}
                      className="absolute top-1/2 left-3 -translate-y-1/2 text-[var(--color-text-muted)]"
                    />

                    <Input
                      name="city"
                      required
                      placeholder="e.g. Dhaka"
                      className="h-12 rounded-xl border-[var(--color-divider)] bg-[var(--color-background)] pl-10 text-[var(--color-text)] focus-visible:ring-[var(--color-primary)]"
                    />
                  </div>
                </div>
              </div>
            </section>

            <Separator className="bg-[var(--color-divider)]" />

            {/* Description */}
            <section className="space-y-5">
              <div>
                <h3 className="text-base font-semibold text-[var(--color-text)]">
                  About this item
                </h3>
                <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                  Tell customers what makes your pizza special.
                </p>
              </div>

              <div className="space-y-2">
                <Label className="text-[var(--color-text)]">
                  Description <span className="text-red-500">*</span>
                </Label>

                <Textarea
                  name="description"
                  required
                  rows={5}
                  placeholder="Describe the ingredients, flavors, toppings and what makes your pizza special..."
                  className="min-h-36 resize-none rounded-xl border-[var(--color-divider)] bg-[var(--color-background)] text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus-visible:ring-[var(--color-primary)]"
                />
              </div>
            </section>

            {/* Approval Notice */}
            <div className="flex items-start gap-3 rounded-xl border border-[var(--color-primary)]/20 bg-[var(--color-primary)]/5 p-4">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
                <Info size={19} strokeWidth={1.8} />
              </div>

              <div className="space-y-1">
                <p className="text-sm font-semibold text-[var(--color-text)]">
                  Ready for review
                </p>
                <p className="text-xs leading-relaxed text-[var(--color-text-muted)]">
                  Your menu item will be submitted as pending. It will become
                  visible to customers only after approval by PizzaHub
                  administrators.
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col-reverse gap-4 border-t border-[var(--color-divider)] pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[var(--color-text-muted)]">
                <span className="text-red-500">*</span> Required fields
              </p>

              <Button
                type="submit"
                disabled={busy}
                className="h-12 w-full cursor-pointer gap-2 rounded-xl bg-[var(--color-primary)] px-7 font-semibold text-[var(--color-text-on-primary)] shadow-sm transition hover:opacity-90 disabled:cursor-not-allowed sm:w-auto"
              >
                {busy ? (
                  <>
                    <LoaderCircle size={18} className="animate-spin" />
                    Uploading & submitting...
                  </>
                ) : (
                  <>
                    Submit for approval
                    <ArrowRight size={18} />
                  </>
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
