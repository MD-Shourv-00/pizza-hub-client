// "use client"
// import { useEffect, useState } from "react"
// import { useParams, useRouter } from "next/navigation"
// import PageHeader from "@/components/dashboard/PageHeader"
// import { Card, CardContent } from "@/components/ui/card"
// import { Input } from "@/components/ui/input"
// import { Textarea } from "@/components/ui/textarea"
// import { Label } from "@/components/ui/label"
// import { Button } from "@/components/ui/button"
// import { getVendorMenuItem, updateMenuItem } from "@/lib/apiAction/vendor"
// import toast from "react-hot-toast"
// import { getErrorMessage } from "@/lib/dashboard-utils"
// import type { MenuItem } from "@/types/dashboard"
// export default function EditMenuItem() {
//   const { id } = useParams<{ id: string }>(),
//     router = useRouter()
//   const [item, setItem] = useState<MenuItem | null>(null),
//     [busy, setBusy] = useState(false)
//   useEffect(() => {
//     getVendorMenuItem(id)
//       .then((x) => setItem(x.item))
//       .catch((error: unknown) => toast.error(getErrorMessage(error)))
//   }, [id])
//   async function submit(e: React.FormEvent<HTMLFormElement>) {
//     e.preventDefault()
//     setBusy(true)
//     const fd = new FormData(e.currentTarget)
//     try {
//       await updateMenuItem(id, {
//         itemName: fd.get("itemName"),
//         description: fd.get("description"),
//         price: Number(fd.get("price")),
//       })
//       toast.success("Menu item updated")
//       router.push("/dashboard/vendor/menu-items")
//     } catch (e: unknown) {
//       toast.error(getErrorMessage(e))
//     } finally {
//       setBusy(false)
//     }
//   }
//   if (!item)
//     return (
//       <div className="p-8 text-sm text-[var(--color-text-muted)]">
//         Loading menu item...
//       </div>
//     )
//   return (
//     <div>
//       <PageHeader
//         title="Edit menu item"
//         description="Update item details. Approval status is controlled by admins."
//       />
//       <Card className="max-w-2xl rounded-2xl border-[var(--color-divider)] bg-[var(--color-card)]">
//         <CardContent className="p-6">
//           <form onSubmit={submit} className="space-y-4">
//             <div className="space-y-2">
//               <Label>Item name</Label>
//               <Input name="itemName" required defaultValue={item.itemName} />
//             </div>
//             <div className="space-y-2">
//               <Label>Price (BDT)</Label>
//               <Input
//                 name="price"
//                 type="number"
//                 min="1"
//                 required
//                 defaultValue={item.price}
//               />
//             </div>
//             <div className="space-y-2">
//               <Label>Description</Label>
//               <Textarea
//                 name="description"
//                 required
//                 defaultValue={item.description}
//               />
//             </div>
//             <p className="text-xs text-[var(--color-text-muted)]">
//               Current status: {item.status}. This cannot be changed here.
//             </p>
//             <Button
//               disabled={busy}
//               className="cursor-pointer bg-[var(--color-primary)] text-[var(--color-text-on-primary)]"
//             >
//               {busy ? "Saving..." : "Save changes"}
//             </Button>
//           </form>
//         </CardContent>
//       </Card>
//     </div>
//   )
// }
