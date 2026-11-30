"use client";

import { motion } from "framer-motion";
import { featuredMenuItems } from "@/StaticsData/HomePageData/featured-menu";
import { SectionHeading } from "../SectionHeading";
import { PizzaCard } from "./PizzaCard";

const visibleItems = featuredMenuItems.filter((item) => item.approved && item.active).slice(0, 6);

export function FeaturedMenuSection() {
  return (
    <section className="bg-[var(--color-bg)] py-24 max-md:py-16">
      <div className="container mx-auto max-w-container px-6 max-sm:px-4">
        <SectionHeading
          eyebrow="THE CROWD PLEASERS"
          title="A Few Favourites to Get You Started"
          description="Handpicked slices and bites from local kitchens. Find something you love, then make it your own."
        />
        <div className="grid grid-cols-3 gap-6 max-lg:grid-cols-2 max-md:gap-4 max-sm:grid-cols-1">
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
    </section>
  );
}
