"use client";

import Link from "next/link";
import { ArrowUpRight, MoveDown } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative isolate flex min-h-[720px] items-center overflow-hidden bg-[var(--color-dark)] pt-20 max-md:min-h-[650px]">
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=2200&q=90')",
        }}
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(20,16,13,0.88)_0%,rgba(20,16,13,0.68)_48%,rgba(20,16,13,0.38)_100%)]" />
      <div className="container mx-auto max-w-container px-6 py-28 max-md:py-24 max-sm:px-4">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="mb-6 font-label text-[10px] font-semibold tracking-[0.3em] text-[var(--color-text-on-dark)]">
            YOUR NEXT FAVOURITE SLICE
          </p>
          <h1 className="font-heading text-6xl font-bold leading-[1.05] tracking-tight text-[var(--color-cream)] max-md:text-5xl max-sm:text-4xl">
            Hot & Fresh Pizza
            <span className="mt-2 block text-[var(--color-primary)]">Delivered to Your Door</span>
          </h1>
          <p className="mx-auto mt-7 max-w-xl text-base leading-8 text-white/75 max-sm:text-sm">
            From timeless classics to bold new flavours, discover delicious pizzas made by local favourites.
          </p>
          <div className="mt-9 flex justify-center">
            <Button asChild>
              <Link href="/menu">
                Explore Pizza Menu <ArrowUpRight size={17} />
              </Link>
            </Button>
          </div>
          <div className="mt-16 flex items-center justify-center gap-3 text-[11px] font-medium tracking-[0.16em] text-white/65">
            <MoveDown size={15} />
            SCROLL TO DISCOVER
          </div>
        </motion.div>
      </div>
      <div className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full border border-white/10 max-md:hidden" />
      <div className="pointer-events-none absolute -bottom-12 -right-4 h-48 w-48 rounded-full border border-white/10 max-md:hidden" />
    </section>
  );
}
