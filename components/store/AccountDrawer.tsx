"use client";

import Link from "next/link";
import { Building2, Heart, Package, ShoppingCart, User } from "lucide-react";
import { Sheet } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useStore } from "@/context/StoreContext";

export function AccountDrawer() {
  const {
    isAccountOpen,
    setIsAccountOpen,
    setIsWishlistOpen,
    cartCount,
    wishlistCount,
  } = useStore();

  return (
    <Sheet
      open={isAccountOpen}
      onOpenChange={setIsAccountOpen}
      side="right"
      title="My Account & Parish Portal"
    >
      <div className="p-5 space-y-5">
        <div className="rounded-2xl border border-[#eadfd7] bg-white p-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#550000] text-white">
              <User className="h-6 w-6" />
            </div>
            <div>
              <p className="font-semibold text-[#1f1616]">Guest Devotee</p>
              <p className="text-xs text-[#6b5656]">
                Sign in ready for future backend sync
              </p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <Button
              asChild
              variant="default"
              size="sm"
              onClick={() => setIsAccountOpen(false)}
            >
              <Link href="/checkout">Quick Checkout</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="sm"
              onClick={() => setIsAccountOpen(false)}
            >
              <Link href="/contact?enquiry=wholesale">Parish Account</Link>
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#8c7777]">
            Quick Access
          </p>
          <Link
            href="/cart"
            onClick={() => setIsAccountOpen(false)}
            className="flex items-center justify-between rounded-xl border border-[#eadfd7] bg-white px-4 py-3 text-sm font-medium text-[#1f1616] hover:border-[#550000]/40 hover:text-[#550000] transition-colors"
          >
            <span className="flex items-center gap-2.5">
              <ShoppingCart className="h-4 w-4 text-[#550000]" />
              Shopping Cart
            </span>
            <Badge variant="secondary">{cartCount} items</Badge>
          </Link>

          <button
            type="button"
            onClick={() => {
              setIsAccountOpen(false);
              setIsWishlistOpen(true);
            }}
            className="flex w-full items-center justify-between rounded-xl border border-[#eadfd7] bg-white px-4 py-3 text-sm font-medium text-[#1f1616] hover:border-[#550000]/40 hover:text-[#550000] transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-2.5">
              <Heart className="h-4 w-4 text-[#550000]" />
              Saved Wishlist
            </span>
            <Badge variant="secondary">{wishlistCount} saved</Badge>
          </button>

          <Link
            href="/offers"
            onClick={() => setIsAccountOpen(false)}
            className="flex items-center justify-between rounded-xl border border-[#eadfd7] bg-white px-4 py-3 text-sm font-medium text-[#1f1616] hover:border-[#550000]/40 hover:text-[#550000] transition-colors"
          >
            <span className="flex items-center gap-2.5">
              Christmas Offers & Coupons
            </span>
            <Badge variant="festive">Live</Badge>
          </Link>

          <Link
            href="/contact?enquiry=wholesale"
            onClick={() => setIsAccountOpen(false)}
            className="flex items-center justify-between rounded-xl border border-[#eadfd7] bg-white px-4 py-3 text-sm font-medium text-[#1f1616] hover:border-[#550000]/40 hover:text-[#550000] transition-colors"
          >
            <span className="flex items-center gap-2.5">
              <Building2 className="h-4 w-4 text-[#D4AF37]" />
              Bulk & Parish GST Billing
            </span>
            <span className="text-xs text-[#6b5656]">Up to 25% off</span>
          </Link>
        </div>

        <div className="rounded-xl bg-[#f8f1eb] p-4 border border-[#eadfd7]">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#550000]">
            <Package className="h-4 w-4" />
            <span>Need order assistance?</span>
          </div>
          <p className="mt-1 text-xs text-[#6b5656]">
            Call our parish support desk Mon–Sat, 9 AM – 7 PM IST at{" "}
            <span className="font-semibold text-[#1f1616]">+91 98470 55100</span>
          </p>
        </div>
      </div>
    </Sheet>
  );
}
