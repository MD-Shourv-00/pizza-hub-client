import Image from "next/image"
import { notFound, redirect } from "next/navigation"
import { Map, MapPin, Star } from "lucide-react"
import { formatCurrency } from "@/lib/utils"
import { menuItemForDetails } from "@/lib/apiAction/vendor"
import BackBtn from "./BackBtn"
import OrderFormDialog from "./OrderFormDialog"
import { getSessionServer } from "@/lib/currentUserSession/getSessionServer"

const CommonMenuDetails = async ({
  id,
  orderBtn,
}: {
  id: string
  orderBtn?: boolean
}) => {
  const item = await menuItemForDetails(id)
  if (!item) notFound()

  //get session
  const { user } = await getSessionServer()

  if (!user) redirect("/login");

  console.log(orderBtn)

  return (
    <main className="min-h-screen bg-[var(--color-bg)] px-6 pt-28 pb-20 max-sm:px-4">
      <div className="container mx-auto max-w-4xl">
        <BackBtn />
        <article className="rounded-card overflow-hidden border border-[var(--color-divider)] bg-[var(--color-card)] md:grid md:grid-cols-2">
          <div className="relative min-h-[320px]">
            <Image
              src={item.image}
              alt={item.itemName}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="p-8 max-sm:p-5">
            <p className="font-label text-[10px] tracking-[0.18em] text-[var(--color-primary)]">
              {item.category}
            </p>
            <h1 className="font-heading mt-3 text-3xl font-bold text-[var(--color-ink)]">
              {item.itemName}
            </h1>
            <p className="mt-4 text-sm leading-7 text-[var(--color-text-muted)]">
              {item.description}
            </p>
            <p className="font-heading mt-6 text-2xl font-bold text-[var(--color-primary)]">
              {formatCurrency(item.price)}
            </p>
            <div className="mt-6 space-y-3 border-t border-[var(--color-divider)] pt-5 text-sm text-[var(--color-text-muted)]">
              <p className="flex items-center gap-2">
                <MapPin size={16} /> {item.area}
              </p>
              <p className="flex items-center gap-2">
                <Map size={16} /> {item.city}
              </p>
              <p className="flex items-center gap-2">
                <Star size={16} /> 4.33 vendor rating
              </p>
            </div>
            <p className="mt-7 text-xs leading-6 text-[var(--color-text-muted)]">
              Demo detail page. Connect your order flow or vendor contact action
              here.
            </p>
          </div>
        </article>
      </div>
      {orderBtn && !(user?.role === "vendor" || user?.role === "admin") && (
        <div className="mt-5 flex justify-center">
          {" "}
          <OrderFormDialog
            productPrice={Number(item.price)}
            productName={item.itemName}
            productId={item._id}
            vendorId={item.vendorId}
          />
        </div>
      )}
    </main>
  )
}

export default CommonMenuDetails
