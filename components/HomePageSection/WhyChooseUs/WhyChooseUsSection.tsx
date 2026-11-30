"use client";

import { motion } from "framer-motion";
import { BadgeCheck, HeartHandshake, MapPinned, Pizza } from "lucide-react";
import { SectionHeading } from "../SectionHeading";

const benefits = [
  {
    icon: BadgeCheck,
    title: "Trusted Local Kitchens",
    description: "Discover carefully reviewed vendors and menu items from kitchens in your neighbourhood.",
  },
  {
    icon: Pizza,
    title: "Something for Every Craving",
    description: "Browse classic favourites, veggie options, loaded toppings, sides and sweet treats.",
  },
  {
    icon: MapPinned,
    title: "Local Finds, All Together",
    description: "Explore food options by area and find new places worth adding to your favourites.",
  },
  {
    icon: HeartHandshake,
    title: "A Simple Experience",
    description: "A clear, convenient way to discover menus and connect with the food makers behind them.",
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="bg-[var(--color-bg)] py-24 max-md:py-16">
      <div className="container mx-auto max-w-container px-6 max-sm:px-4">
        <SectionHeading
          eyebrow="THE PIZZAHUB DIFFERENCE"
          title="Why Choose PizzaHub?"
          description="More than a place to find pizza. It's a simpler way to discover local food you'll want again."
        />
        <div className="grid grid-cols-4 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {benefits.map(({ icon: Icon, title, description }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
              className="rounded-card border border-[var(--color-divider)] bg-[var(--color-card)] p-6"
            >
              <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-surface-elevated)] text-[var(--color-primary)]">
                <Icon size={22} />
              </div>
              <h3 className="font-heading text-lg font-bold text-[var(--color-ink)]">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--color-text-muted)]">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
