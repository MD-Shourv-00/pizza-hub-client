import Link from "next/link";
import { ArrowUpRight, ChefHat } from "lucide-react";
import { siteInfo } from "@/StaticsData/HomePageData/site";

export function Footer() {
  return (
    <footer className="bg-[var(--color-bg)]">
      <div className="container mx-auto max-w-container px-6 pb-7 pt-16 max-sm:px-4">
        <div className="grid grid-cols-[1.5fr_1fr_1fr] gap-10 border-b border-[var(--color-divider)] pb-12 max-md:grid-cols-2 max-sm:grid-cols-1">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--color-primary)] text-[var(--color-text-on-primary)]">
                <ChefHat size={22} />
              </span>
              <span className="font-heading text-2xl font-bold text-[var(--color-ink)]">PizzaHub</span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-[var(--color-text-muted)]">{siteInfo.description}</p>
          </div>
          <div>
            <h3 className="mb-5 font-heading text-sm font-bold text-[var(--color-ink)]">Explore</h3>
            <div className="flex flex-col items-start gap-3 text-sm text-[var(--color-text-muted)]">
              <Link className="transition hover:text-[var(--color-primary)]" href="/">Home</Link>
              <Link className="transition hover:text-[var(--color-primary)]" href="/menu">Pizza Menu</Link>
              <Link className="transition hover:text-[var(--color-primary)]" href="/profile">Manage Profile</Link>
            </div>
          </div>
          <div>
            <h3 className="mb-5 font-heading text-sm font-bold text-[var(--color-ink)]">Follow Along</h3>
            <div className="flex flex-col items-start gap-3">
              {siteInfo.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 text-sm text-[var(--color-text-muted)] transition hover:text-[var(--color-primary)]"
                >
                  {social.label} <ArrowUpRight size={13} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between gap-4 pt-6 text-xs text-[var(--color-text-muted)] max-sm:flex-col max-sm:items-start">
          <p>© {new Date().getFullYear()} PizzaHub. All rights reserved.</p>
          <p>Developed by <span className="font-semibold text-[var(--color-ink)]">Rabbi Islam.</span></p>
        </div>
      </div>
    </footer>
  );
}
