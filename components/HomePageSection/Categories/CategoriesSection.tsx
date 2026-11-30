"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { pizzaCategories } from "@/StaticsData/HomePageData/categories";
import { useSelectedCategory } from "@/components/providers/CategoryProvider";
import { SectionHeading } from "../SectionHeading";

export function CategoriesSection() {
  const { setSelectedCategory } = useSelectedCategory();

  return (
    <section className="bg-[var(--color-surface-elevated)] py-24 max-md:py-16">
      <div className="container mx-auto max-w-container px-6 max-sm:px-4">
        <SectionHeading
          eyebrow="FIND YOUR CRAVING"
          title="Explore by Category"
          description="Whatever you're in the mood for, there's a slice with your name on it."
        />
        <div className="grid grid-cols-3 gap-5 max-lg:grid-cols-2 max-md:gap-4 max-sm:grid-cols-1">
          {pizzaCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: (index % 3) * 0.06 }}
            >
              <Link
                href="/menu"
                onClick={() => setSelectedCategory(category.name)}
                className="group relative block aspect-[1.45/1] overflow-hidden rounded-card bg-[var(--color-dark)]"
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10 transition group-hover:from-black/90" />
                <div className="absolute inset-x-0 bottom-0 p-6 max-sm:p-5">
                  <p className="mb-2 font-label text-[9px] font-semibold tracking-[0.2em] text-[var(--color-text-on-dark)]">
                    {category.eyebrow}
                  </p>
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <h3 className="font-heading text-xl font-bold text-white max-md:text-lg">{category.name}</h3>
                      <p className="mt-1 text-xs text-white/70">{category.description}</p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] text-[var(--color-text-on-primary)] transition group-hover:-rotate-45">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
