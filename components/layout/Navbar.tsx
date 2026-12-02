"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  User,
  Heart,
  ShoppingCart,
  Menu,
  ChevronRight,
  Phone,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { cn } from "@/lib/utils";
import { Sheet } from "@/components/ui/sheet";
import { CATEGORIES } from "@/data/categories";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Categories", href: "/categories" },
  { label: "Offers", href: "/offers", isFestive: true },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, wishlist, setIsWishlistOpen, setIsAccountOpen } = useStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q) {
      router.push(`/categories?q=${encodeURIComponent(q)}`);
    } else {
      router.push("/categories");
    }
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#eadfd7] bg-white/95 backdrop-blur-md shadow-[0_2px_12px_-6px_rgba(85,0,0,0.12)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:gap-6">
        {/* Left: Mobile Menu + Logo */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#eadfd7] text-[#550000] hover:bg-[#f8f1eb] lg:hidden cursor-pointer"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link
            href="/"
            className="group flex items-center gap-2.5 focus:outline-none"
            aria-label="mycanon.in Home"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#550000] text-white shadow-sm ring-1 ring-[#D4AF37]/50 transition-transform group-hover:scale-105">
              {/* Crisp Cross & Crown Crest */}
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 text-[#D4AF37]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 2v20" />
                <path d="M6 8h12" />
                <circle cx="12" cy="8" r="2.2" className="fill-[#D4AF37]/25" />
              </svg>
            </div>
            <div className="leading-none">
              <span className="font-serif text-xl font-bold tracking-tight text-[#550000] sm:text-[22px]">
                mycanon<span className="text-[#D4AF37]">.in</span>
              </span>
              <span className="block text-[10px] font-medium uppercase tracking-[0.16em] text-[#6b5656]">
                Sacred &amp; Church Goods
              </span>
            </div>
          </Link>
        </div>

        {/* Center-Left: Desktop Nav Links */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 whitespace-nowrap after:absolute after:bottom-0.5 after:left-3 after:right-3 after:h-0.5 after:origin-center after:rounded-full after:bg-[#550000] after:transition-transform after:duration-250 after:ease-out",
                  active
                    ? "bg-[#550000]/8 text-[#550000] font-semibold after:scale-x-100"
                    : "text-[#3a2a2a] hover:bg-[#f8f1eb]/70 hover:text-[#550000] after:scale-x-0 hover:after:scale-x-100"
                )}
              >
                {link.label}
                {link.isFestive && (
                  <span className="rounded-full bg-[#165B35] px-1.5 py-0.5 text-[10px] font-bold leading-none text-white">
                    Sale
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Center-Right: Amazon-style Clean Search Bar (Desktop & Tablet) */}
        <form
          onSubmit={handleSearch}
          role="search"
          className="hidden flex-1 max-w-md md:flex"
        >
          <div className="relative flex w-full items-center rounded-xl transition-shadow duration-200 focus-within:shadow-[0_0_0_3px_rgba(85,0,0,0.12)]">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search rosaries, crucifixes, nativity, candles..."
              aria-label="Search church products and religious gifts"
              className="h-10 w-full rounded-l-xl border border-r-0 border-[#dfd0c5] bg-[#FFFDFB] pl-4 pr-3 text-sm text-[#1f1616] placeholder:text-[#8c7777] focus:border-[#550000] focus:bg-white focus:outline-none transition-colors duration-200"
            />
            <button
              type="submit"
              className="inline-flex h-10 items-center justify-center rounded-r-xl bg-[#550000] px-4 text-white hover:bg-[#3d0000] active:scale-[0.98] transition-all duration-200 cursor-pointer"
              aria-label="Submit search"
            >
              <Search className="h-4 w-4" />
            </button>
          </div>
        </form>

        {/* Right: Account, Wishlist, Cart */}
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={() => setIsAccountOpen(true)}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl px-2.5 text-[#3a2a2a] hover:bg-[#f8f1eb] hover:text-[#550000] hover:scale-[1.03] active:scale-[0.97] transition-all duration-200 cursor-pointer"
            aria-label="Account"
          >
            <User className="h-5 w-5" />
            <span className="hidden xl:inline text-xs font-semibold">
              Account
            </span>
          </button>

          <button
            type="button"
            onClick={() => setIsWishlistOpen(true)}
            className="relative inline-flex h-10 items-center gap-1.5 rounded-xl px-2.5 text-[#3a2a2a] hover:bg-[#f8f1eb] hover:text-[#550000] hover:scale-[1.03] active:scale-[0.97] transition-all duration-200 cursor-pointer"
            aria-label={`Wishlist (${wishlist.length} items)`}
          >
            <Heart className="h-5 w-5" />
            {wishlist.length > 0 && (
              <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#165B35] px-1 text-[10px] font-bold text-white transition-transform duration-200">
                {wishlist.length}
              </span>
            )}
            <span className="hidden xl:inline text-xs font-semibold">
              Wishlist
            </span>
          </button>

          <Link
            href="/cart"
            className="relative inline-flex h-10 items-center gap-2 rounded-xl bg-[#550000] px-3 text-white shadow-sm hover:bg-[#3d0000] hover:scale-[1.03] active:scale-[0.97] transition-all duration-200"
            aria-label={`Shopping Cart (${cartCount} items)`}
          >
            <ShoppingCart className="h-4 w-4 text-[#F7E7B4]" />
            <span className="hidden sm:inline text-xs font-semibold">Cart</span>
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D4AF37] px-1.5 text-[11px] font-bold text-[#2a0a0a]">
              {cartCount}
            </span>
          </Link>
        </div>
      </div>

      {/* Mobile Search Row */}
      <div className="border-t border-[#f3ebe4] px-4 py-2 md:hidden">
        <form onSubmit={handleSearch} role="search" className="flex w-full">
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search rosaries, crucifixes, nativity sets..."
            aria-label="Mobile search"
            className="h-9 w-full rounded-l-lg border border-r-0 border-[#dfd0c5] bg-[#FFFDFB] px-3 text-sm text-[#1f1616] placeholder:text-[#8c7777] focus:border-[#550000] focus:bg-white focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex h-9 items-center justify-center rounded-r-lg bg-[#550000] px-3.5 text-white cursor-pointer"
            aria-label="Search"
          >
            <Search className="h-4 w-4" />
          </button>
        </form>
      </div>

      {/* Mobile Navigation Drawer */}
      <Sheet
        open={mobileOpen}
        onOpenChange={setMobileOpen}
        side="left"
        title="mycanon.in"
      >
        <div className="flex flex-col gap-5 p-5">
          <nav aria-label="Mobile navigation" className="space-y-1">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-[#550000] text-white"
                      : "text-[#1f1616] hover:bg-[#f8f1eb] hover:text-[#550000]"
                  )}
                >
                  <span className="flex items-center gap-2">
                    {link.label}
                  </span>
                  <ChevronRight className="h-4 w-4 opacity-70" />
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-[#eadfd7] pt-4">
            <p className="mb-2.5 px-1 text-xs font-semibold uppercase tracking-wider text-[#8c7777]">
              Browse Categories
            </p>
            <div className="grid grid-cols-1 gap-1">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/categories?category=${cat.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-[#3a2a2a] hover:bg-[#f8f1eb] hover:text-[#550000]"
                >
                  <span>{cat.name}</span>
                  <span className="text-xs text-[#8c7777]">
                    {cat.itemCount}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-auto rounded-xl border border-[#eadfd7] bg-white p-4 text-xs">
            <p className="font-semibold text-[#550000] flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5" />
              Parish &amp; Bulk Helpdesk
            </p>
            <p className="mt-1 text-[#6b5656]">
              +91 484 239 8410 • care@mycanon.in
            </p>
          </div>
        </div>
      </Sheet>
    </header>
  );
}
