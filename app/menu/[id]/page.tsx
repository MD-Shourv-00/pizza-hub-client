import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, Star, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import { featuredMenuItems } from "@/StaticsData/HomePageData/featured-menu";

export default async function MenuItemPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = featuredMenuItems.find((entry) => entry.id === id && entry.approved && entry.active);
  if (!item) notFound();

  return (
    <main className="min-h-screen bg-[var(--color-bg)] px-6 pb-20 pt-28 max-sm:px-4">
      <div className="container mx-auto max-w-4xl">
        <Button asChild variant="ghost" className="mb-8">
          <Link href="/menu"><ArrowLeft size={16} /> Back to menu</Link>
        </Button>
        <article className="overflow-hidden rounded-card border border-[var(--color-divider)] bg-[var(--color-card)] md:grid md:grid-cols-2">
          <div className="relative min-h-[320px]">
            <Image src={item.image} alt={item.name} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          </div>
          <div className="p-8 max-sm:p-5">
            <p className="font-label text-[10px] tracking-[0.18em] text-[var(--color-primary)]">{item.category}</p>
            <h1 className="mt-3 font-heading text-3xl font-bold text-[var(--color-ink)]">{item.name}</h1>
            <p className="mt-4 text-sm leading-7 text-[var(--color-text-muted)]">{item.description}</p>
            <p className="mt-6 font-heading text-2xl font-bold text-[var(--color-primary)]">{formatCurrency(item.price)}</p>
            <div className="mt-6 space-y-3 border-t border-[var(--color-divider)] pt-5 text-sm text-[var(--color-text-muted)]">
              <p className="flex items-center gap-2"><MapPin size={16} /> {item.location}</p>
              <p className="flex items-center gap-2"><Store size={16} /> {item.vendorName}</p>
              <p className="flex items-center gap-2"><Star size={16} /> {item.vendorRating} vendor rating</p>
            </div>
            <p className="mt-7 text-xs leading-6 text-[var(--color-text-muted)]">
              Demo detail page. Connect your order flow or vendor contact action here.
            </p>
          </div>
        </article>
      </div>
    </main>
  );
}
