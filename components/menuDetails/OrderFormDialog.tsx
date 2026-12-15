"use client"

import { useState } from "react"
import { redirect, useRouter } from "next/navigation"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import {
  ShoppingBag,
  Truck,
  ArrowRight,
  MapPin,
  CheckCircle2,
} from "lucide-react"
import { useSessionClient } from "@/lib/currentUserSession/useSessionClient"
import { createOrder } from "@/lib/apiAction/customer"
import { CustomerOrder } from "@/types/dashboard"
import toast from "react-hot-toast"

type OrderFormData = {
  name: string
  mobile: string
  address: string
  message: string
}

type FormDialogProps = {
  productName: string
  productPrice: number
  productId: string
  vendorId: string
}

const DELIVERY_CHARGE = 70

const OrderFormDialog = ({
  productName,
  productPrice,
  productId,
  vendorId,
}: FormDialogProps) => {
  const router = useRouter()

  const [formData, setFormData] = useState<OrderFormData>({
    name: "",
    mobile: "",
    address: "",
    message: "",
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  //use session
  const { user, isLoading } = useSessionClient()
  if (isLoading || !user) return null

  if(user.role !== "customer"){
  router.push("/");
  toast.error("You are not customer.");
  return null;
  }


  // Calculate total price
  const calculateTotalPrice = (price: number) => {
    return price + DELIVERY_CHARGE
  }

  const totalPrice = calculateTotalPrice(productPrice)

  // Format price
  const formatPrice = (price: number) => {
    return `৳${price.toLocaleString("en-BD")}`
  }

  //calculate delivery date
  const deliveryTime = new Date()
  deliveryTime.setHours(deliveryTime.getHours() + 3).toLocaleString()

  // Handle input changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  // Handle order submission
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError("")

    try {
      setLoading(true)

      const orderData: Omit<CustomerOrder, "_id"> = {
        ...formData,
        deliveryCharge: DELIVERY_CHARGE,
        customerId: user?.id,
        vendorId,
        productId,
        createdAt: new Date(),
        deliveryDate: deliveryTime,
        status: "pending",
      }

      // Send order data to backend
      await createOrder(orderData)
      toast.success("You Placed a new order!")
      router.push("/success/order-success")
    } catch (error) {
      setError(error instanceof Error ? error.message : "Something went wrong!")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog>
      <DialogTrigger className="flex items-center gap-3 rounded-2xl bg-[var(--color-primary)] px-7 py-5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-btn-hover)]">
        <ShoppingBag className="size-5" />
        Order and Pay Now
      </DialogTrigger>

      <DialogContent className="fixed top-1/2 left-1/2 flex max-h-[90dvh] w-[calc(100%-24px)] max-w-4xl -translate-x-1/2 -translate-y-1/2 flex-col gap-0 overflow-y-auto border border-[var(--color-divider)] bg-[var(--color-card)] p-0 text-[var(--color-ink)] sm:w-[calc(100%-40px)] sm:rounded-2xl">
        {/* HEADER */}
        <DialogHeader className="border-b border-[var(--color-divider)] px-5 py-4 sm:px-6">
          <DialogTitle className="text-xl font-bold text-[var(--color-ink)] sm:text-2xl">
            Complete Your Order
          </DialogTitle>

          <DialogDescription className="text-sm text-[var(--color-text-muted)]">
            Fill in your delivery information to place your order.
          </DialogDescription>
        </DialogHeader>

        {/* TWO COLUMN LAYOUT */}
        <div className="grid grid-cols-1 md:grid-cols-[1.3fr_0.9fr]">
          {/* LEFT SECTION - FORM */}
          <form onSubmit={handleSubmit} className="space-y-4 p-4 sm:p-6">
            <div>
              <h3 className="mb-4 text-base font-bold text-[var(--color-ink)]">
                Delivery Information
              </h3>

              <div className="space-y-3">
                {/* NAME */}
                <div className="space-y-1.5">
                  <Label htmlFor="name">Full Name *</Label>

                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="h-10 border-[var(--color-divider)] bg-[var(--color-bg)] pl-9 text-[var(--color-ink)] focus-visible:ring-[var(--color-primary)]"
                  />
                </div>

                {/* MOBILE */}
                <div className="space-y-1.5">
                  <Label htmlFor="mobile">Mobile Number *</Label>

                  <Input
                    id="mobile"
                    name="mobile"
                    type="tel"
                    value={formData.mobile}
                    onChange={handleChange}
                    placeholder="01XXXXXXXXX"
                    required
                    pattern="01[0-9]{9}"
                    title="Enter a valid Bangladeshi mobile number"
                    className="h-10 border-[var(--color-divider)] bg-[var(--color-bg)] pl-9 text-[var(--color-ink)] focus-visible:ring-[var(--color-primary)]"
                  />
                </div>

                {/* ADDRESS */}
                <div className="space-y-1.5">
                  <Label htmlFor="address">Delivery Address *</Label>

                  <Textarea
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="House, road, area, city..."
                    required
                    rows={2}
                    className="min-h-16 resize-none border-[var(--color-divider)] bg-[var(--color-bg)] text-[var(--color-ink)] focus-visible:ring-[var(--color-primary)]"
                  />
                </div>

                {/* MESSAGE */}
                <div className="space-y-1.5">
                  <Label htmlFor="message">
                    Additional Message
                    <span className="ml-1 text-xs text-[var(--color-text-muted)]">
                      (Optional)
                    </span>
                  </Label>

                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Any special instructions?"
                    rows={2}
                    className="min-h-16 resize-none border-[var(--color-divider)] bg-[var(--color-bg)] text-[var(--color-ink)] focus-visible:ring-[var(--color-primary)]"
                  />
                </div>
              </div>
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            {/* SUBMIT BUTTON */}
            <Button
              type="submit"
              disabled={loading}
              className="h-11 w-full bg-[var(--color-primary)] font-semibold text-white hover:bg-[var(--color-btn-hover)]"
            >
              {loading ? "Placing Order..." : "Confirm and Pay"}
              {!loading && <ArrowRight className="ml-2 size-4" />}
            </Button>

            <p className="text-center text-xs text-[var(--color-text-muted)]">
              Please verify your delivery information before confirming.
            </p>
          </form>

          {/* RIGHT SECTION - PRICE SUMMARY */}
          <div className="flex flex-col justify-between border-t border-[var(--color-divider)] bg-[var(--color-surface)] p-5 sm:p-6 md:border-t-0 md:border-l">
            <div>
              <h3 className="mb-4 text-base font-bold text-[var(--color-ink)]">
                Order Summary
              </h3>

              {/* PRODUCT CARD */}
              <div className="mb-5 rounded-xl border border-[var(--color-divider)] bg-[var(--color-card)] p-4">
                <div className="flex items-center gap-3">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary)]/10">
                    <ShoppingBag className="size-5 text-[var(--color-primary)]" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate font-bold text-[var(--color-ink)]">
                      {productName}
                    </p>

                    <p className="text-xs text-[var(--color-text-muted)]">
                      1 Item
                    </p>
                  </div>
                </div>

                <Separator className="my-3 bg-[var(--color-divider)]" />

                <div className="flex justify-between text-sm">
                  <span className="text-[var(--color-text-muted)]">
                    Product Price
                  </span>

                  <span className="font-semibold text-[var(--color-ink)]">
                    {formatPrice(productPrice)}
                  </span>
                </div>
              </div>

              {/* PRICE BREAKDOWN */}
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-[var(--color-text-muted)]">
                    <Truck className="size-4 text-[var(--color-primary)]" />
                    Delivery Charge
                  </div>

                  <span className="font-semibold text-[var(--color-ink)]">
                    {formatPrice(DELIVERY_CHARGE)}
                  </span>
                </div>

                <Separator className="bg-[var(--color-divider)]" />

                <div className="flex items-center justify-between">
                  <span className="font-bold text-[var(--color-ink)]">
                    Total Amount
                  </span>

                  <span className="text-2xl font-black text-[var(--color-primary)]">
                    {formatPrice(totalPrice)}
                  </span>
                </div>
              </div>

              {/* DELIVERY INFO */}
              <div className="mt-6 flex gap-3 rounded-xl bg-[var(--color-card)] p-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-[var(--color-primary)]" />

                <div>
                  <p className="text-sm font-bold text-[var(--color-ink)]">
                    Doorstep Delivery
                  </p>

                  <p className="mt-0.5 text-xs leading-relaxed text-[var(--color-text-muted)]">
                    Your freshly prepared pizza will be delivered directly to
                    your address.
                  </p>
                </div>
              </div>
            </div>

            {/* BOTTOM MESSAGE */}
            <div className="mt-5 rounded-xl bg-[var(--color-dark)] p-4 text-[var(--color-cream)]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-[var(--color-primary)]" />

                <p className="text-sm font-semibold">
                  Freshly Made, Happiness Delivered!
                </p>
              </div>

              <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-on-dark)]">
                Thank you for choosing PizzaHub. We are excited to serve you!
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default OrderFormDialog
