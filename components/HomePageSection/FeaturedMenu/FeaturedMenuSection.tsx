"use client"

import { motion } from "framer-motion"
import { featuredMenuItems } from "@/StaticsData/HomePageData/featured-menu"
import { SectionHeading } from "../SectionHeading"
import { PizzaCard } from "./PizzaCard"
import { useEffect, useState } from "react"
import { MenuItem } from "@/types/dashboard"
import toast from "react-hot-toast"
import { getErrorMessage } from "@/lib/dashboard-utils"
import { getPublicMenuItems } from "@/lib/apiAction/public"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function FeaturedMenuSection() {
  const [items, setItems] = useState<MenuItem[]>([])

  useEffect(() => {
    async function loadData() {
      try {
        const result = await getPublicMenuItems(null, 6)
        setItems(result)
      } catch (error: unknown) {
        toast.error(getErrorMessage(error))
      }
    }

    loadData()
  }, [])
  
  return (
    <section className="bg-[var(--color-bg)] py-24 max-md:py-16">
      <div className="max-w-container mx-auto container px-6 max-sm:px-4">
        <SectionHeading
          eyebrow="THE CROWD PLEASERS"
          title="A Few Favourites to Get You Started"
          description="Handpicked slices and bites from local kitchens. Find something you love, then make it your own."
        />
        <div className="grid grid-cols-3 gap-6 max-lg:grid-cols-2 max-md:gap-4 max-sm:grid-cols-1">
          {items.map((item, index) => (
            <motion.div
              key={item._id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
            >
              <PizzaCard item={item} />
            </motion.div>
          ))}
        </div>
      </div>

      <Link href={"/menu"}>
        <div className="mt-10 flex justify-center">
          <Button className="w-10/20 tracking-[0.7rem] font-bold">EXPLORE OUR MENU</Button>
        </div>
      </Link>
    </section>
  )
}
