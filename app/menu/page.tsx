"use client";

import { motion } from "framer-motion"
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSelectedCategory } from "@/components/providers/CategoryProvider";
import { pizzaCategories } from "@/StaticsData/HomePageData/categories";
import { featuredMenuItems } from "@/StaticsData/HomePageData/featured-menu";
import { PizzaCard } from "@/components/HomePageSection/FeaturedMenu/PizzaCard";

const visibleItems = featuredMenuItems.filter((item) => item.approved && item.active).slice(0, 6);


export default function MenuPage() {
  const { selectedCategory, setSelectedCategory } = useSelectedCategory();

  return (
    <main className="min-h-screen bg-[var(--color-bg)] px-6 pt-15 pb-20 max-sm:px-4">
      <div className="max-w-container container mx-auto">
        <Button asChild variant="ghost" className="mb-8">
          <Link href="/">
            <ArrowLeft size={16} /> Back to home
          </Link>
        </Button>
        <p className="font-label text-[10px] tracking-[0.2em] text-[var(--color-primary)]">
          PIZZAHUB MENU
        </p>
        <h1 className="font-heading mt-3 text-4xl font-bold text-[var(--color-ink)]">
          Explore the menu
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--color-text-muted)]">
          {selectedCategory
            ? `You selected ${selectedCategory}. Your selection is shared through CategoryProvider and is ready for menu filtering.`
            : "Choose a category to start exploring. Connect this page to your menu API when it is ready."}
        </p>
        <div className="mt-10 grid grid-cols-3 gap-4 max-md:grid-cols-2 max-sm:grid-cols-1">
          {pizzaCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.name)}
              className={`rounded-card border p-5 text-left transition ${
                selectedCategory === category.name
                  ? "border-[var(--color-primary)] bg-[var(--color-surface-elevated)]"
                  : "border-[var(--color-divider)] bg-[var(--color-card)] hover:border-[var(--color-primary)]"
              }`}
            >
              <span className="font-heading text-lg font-bold text-[var(--color-ink)]">
                {category.name}
              </span>
              <span className="mt-2 block text-xs text-[var(--color-text-muted)]">
                {category.description}
              </span>
            </button>
          ))}
        </div>

        {/* show pizza items */}
        <div className="grid grid-cols-3 mt-12 gap-6 max-lg:grid-cols-2 max-md:gap-4 max-sm:grid-cols-1">
          {visibleItems.map((item, index) => (
            <motion.div
              key={item.id}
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
    </main>
  )
}
