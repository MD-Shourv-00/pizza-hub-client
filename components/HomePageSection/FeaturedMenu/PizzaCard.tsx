import Image from "next/image";
import Link from "next/link";
import { MapPin, Star, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import type { FeaturedMenuItem } from "@/StaticsData/HomePageData/featured-menu";

export function PizzaCard({ item }: { item: FeaturedMenuItem }) {
  return (
    <article className="group overflow-hidden rounded-card border border-[var(--color-divider)] bg-[var(--color-card)] transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[1.45/1] overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        {item.tag && (
          <span className="absolute left-4 top-4 rounded-full bg-[var(--color-cream)] px-3 py-1.5 text-[10px] font-bold text-[var(--color-dark)]">
            {item.tag}
          </span>
        )}
        <span className="absolute bottom-4 right-4 rounded-full bg-[var(--color-dark)]/85 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
          {formatCurrency(item.price)}
        </span>
      </div>
      <div className="p-5">
        <p className="mb-2 font-label text-[9px] uppercase tracking-[0.16em] text-[var(--color-primary)]">
          {item.category}
        </p>
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-heading text-xl font-bold text-[var(--color-ink)]">{item.name}</h3>
          <span className="flex shrink-0 items-center gap-1 text-xs font-semibold text-[var(--color-ink)]">
            <Star size={13} className="fill-[var(--color-primary)] text-[var(--color-primary)]" />
            {item.vendorRating}
          </span>
        </div>
        <p className="mt-2 min-h-[42px] text-xs leading-6 text-[var(--color-text-muted)]">{item.description}</p>
        <div className="mt-4 space-y-2 border-t border-[var(--color-divider)] pt-4">
          <p className="flex items-center gap-2 text-xs text-[var(--color-text-muted)]">
            <MapPin size={14} className="text-[var(--color-primary)]" /> {item.location}
          </p>
          <p className="flex items-center gap-2 text-xs text-[var(--color-text-muted)]">
            <Store size={14} className="text-[var(--color-primary)]" /> {item.vendorName}
          </p>
        </div>
        <Button asChild variant="outline" className="mt-5 w-full">
          <Link href={`/menu/${item.id}`}>View Details</Link>
        </Button>
      </div>
    </article>
  );
}
