"use client"

import { Dispatch, SetStateAction, useState } from "react"
import Image from "next/image"
import {
  Banknote,
  ImagePlus,
  MapPin,
  Pencil,
  LoaderCircle,
  Save,
} from "lucide-react"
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"

import toast from "react-hot-toast"
import { getErrorMessage } from "@/lib/dashboard-utils"
import type { MenuItem } from "@/types/dashboard"
import { updateMenuItem } from "@/lib/apiAction/vendor"

const categories = ["Pizza", "Burger", "Pasta", "Sides", "Dessert", "Drinks"]

interface Props {
  item: MenuItem
  setItems: Dispatch<SetStateAction<MenuItem[]>>
}

export default function EditMenuItemDialog({ item, setItems }: Props) {
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const [category, setCategory] = useState(item.category || null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setBusy(true)

    try {
      const fd = new FormData(e.currentTarget)
      const updatedDataItems = Object.fromEntries(fd.entries())
      console.log(updatedDataItems, "form 57")

      const file = updatedDataItems.image

      let imageUrl = item.image

      // Upload new image only if selected
      if (file instanceof File && file.size > 0) {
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

        if (!imageResponse.ok || !imageResult.success) {
          throw new Error("Image upload failed.")
        }

        imageUrl = imageResult.data.url
      }

      const updatedData = {
        ...updatedDataItems,
        image: imageUrl,
      }

      const result = await updateMenuItem(item._id, updatedData)
      console.log(result)

      if (result.modifiedCount > 0) {
        setItems((prev) => {
          return prev.map((el) =>
            el._id === item._id ? { ...item, ...updatedData } : el
          )
        })
        toast.success("Menu item updated successfully!")
      }

      setOpen(false)
    } catch (error: unknown) {
      toast.error(getErrorMessage(error))
    } finally {
      setBusy(false)
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        if (!busy) setOpen(value)
      }}
    >
      <DialogTrigger
        aria-label={`Edit ${item.itemName}`}
        className="cursor-pointer"
      >
        <Pencil size={15} />
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-2xl border-[var(--color-divider)] bg-[var(--color-card)] text-[var(--color-text)] sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">
            Edit menu item
          </DialogTitle>
          <DialogDescription className="text-[var(--color-text-muted)]">
            Update your menu item information.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <section className="space-y-4">
            <h3 className="font-semibold">Basic information</h3>

            <div className="space-y-2">
              <Label>Item name *</Label>
              <Input name="itemName" defaultValue={item.itemName} required />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {/* Image */}
              <div className="space-y-3">
                <Label>Pizza image *</Label>

                <div className="relative h-36 w-full overflow-hidden rounded-xl border border-[var(--color-divider)]">
                  <Image
                    src={item.image}
                    alt={item.itemName}
                    fill
                    className="object-cover"
                  />
                </div>

                <Input
                  name="image"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="cursor-pointer text-xs"
                />
              </div>

              {/* Category */}
              <div className="space-y-2">
                <Label>Category *</Label>

                <Select
                  name="category"
                  value={category}
                  onValueChange={setCategory}
                  required
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>

                  <SelectContent>
                    {categories.map((x) => (
                      <SelectItem key={x} value={x}>
                        {x}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </section>

          <div className="h-px bg-[var(--color-divider)]" />

          {/* Pricing & Location */}
          <section className="space-y-4">
            <h3 className="font-semibold">Pricing & location</h3>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Price (BDT) *</Label>
                <div className="relative">
                  <Banknote className="absolute top-3 left-3 size-4 text-[var(--color-text-muted)]" />
                  <Input
                    name="price"
                    type="number"
                    min="1"
                    defaultValue={item.price}
                    required
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Area *</Label>
                <div className="relative">
                  <MapPin className="absolute top-3 left-3 size-4 text-[var(--color-text-muted)]" />
                  <Input
                    name="area"
                    defaultValue={item.area}
                    required
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2 sm:col-span-2">
                <Label>City *</Label>
                <div className="relative">
                  <MapPin className="absolute top-3 left-3 size-4 text-[var(--color-text-muted)]" />
                  <Input
                    name="city"
                    defaultValue={item.city}
                    required
                    className="pl-10"
                  />
                </div>
              </div>
            </div>
          </section>

          <div className="h-px bg-[var(--color-divider)]" />

          {/* Description */}
          <section className="space-y-3">
            <Label>Description *</Label>
            <Textarea
              name="description"
              defaultValue={item.description}
              required
              rows={4}
              className="resize-none"
            />
          </section>

          {/* Actions */}
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={busy}
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={busy}
              className="bg-[var(--color-primary)] text-[var(--color-text-on-primary)]"
            >
              {busy ? (
                <>
                  <LoaderCircle className="mr-2 size-4 animate-spin" />
                  Updating...
                </>
              ) : (
                <>
                  <Save className="mr-2 size-4" />
                  Save changes
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
