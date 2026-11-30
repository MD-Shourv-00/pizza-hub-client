"use client";

import { motion } from "framer-motion";
import { ArrowRight, Search, SlidersHorizontal, Utensils } from "lucide-react";
import { SectionHeading } from "../SectionHeading";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Discover",
    description: "Explore featured pizzas, local kitchens and categories to find what sounds good.",
  },
  {
    number: "02",
    icon: SlidersHorizontal,
    title: "Choose",
    description: "Compare menu details, prices and locations before choosing your next favourite.",
  },
  {
    number: "03",
    icon: Utensils,
    title: "Enjoy",
    description: "Open the item details and follow the available ordering options from the vendor.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="bg-[var(--color-dark)] py-24 max-md:py-16">
      <div className="container mx-auto max-w-container px-6 max-sm:px-4">
        <SectionHeading
          eyebrow="THREE EASY STEPS"
          title="Your Next Slice Is Just Around the Corner"
          description="Finding something delicious shouldn't be complicated. Here's how PizzaHub makes discovery easier."
        />
        <div className="grid grid-cols-3 gap-8 max-md:grid-cols-1">
          {steps.map(({ number, icon: Icon, title, description }, index) => (
            <motion.div
              key={number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="relative rounded-card border border-[var(--color-border-dark)] bg-white/[0.04] p-7"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="font-label text-xs tracking-[0.2em] text-[var(--color-text-on-dark)]">{number}</span>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-primary)] text-[var(--color-text-on-primary)]">
                  <Icon size={22} />
                </div>
              </div>
              <h3 className="font-heading text-2xl font-bold text-[var(--color-cream)]">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--color-text-on-dark)]">{description}</p>
              {index !== steps.length - 1 && (
                <ArrowRight className="absolute -right-6 top-1/2 text-[var(--color-primary)] max-md:hidden" size={20} />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
