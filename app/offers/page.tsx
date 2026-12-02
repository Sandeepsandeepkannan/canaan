import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Gift, Tag } from "lucide-react";
import { ProductCard } from "@/components/store/ProductCard";
import { CopyCodeButton } from "@/components/store/CopyCodeButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  getChristmasOfferProducts,
  getOfferBanners,
} from "@/lib/api-contract";

export const metadata: Metadata = {
  title: "Christmas Special Offers",
  description:
    "Festive Christmas discounts on Nativity sets, Advent wreaths, olive wood rosaries, and church gift hampers at mycanon.in.",
};

export default function OffersPage() {
  const offerBanners = getOfferBanners();
  const discountedProducts = getChristmasOfferProducts();

  return (
    <div className="flex flex-col">
      {/* Festive Offers Header */}
      <section className="bg-[#550000] text-white border-b-4 border-[#D4AF37]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="max-w-3xl space-y-4">
            <Badge variant="festive" className="px-3.5 py-1 text-xs">
              Christmas &amp; Advent 2026 Savings
            </Badge>
            <h1 className="font-serif text-3xl font-bold sm:text-5xl">
              Christmas Special <span className="text-[#D4AF37]">Offers</span>
            </h1>
            <p className="text-base text-white/85 leading-relaxed">
              Enjoy up to 29% off handcrafted Nativity sets, Advent candle
              wreaths, velvet gift hampers, and parish bulk bundles—plus extra
              coupon savings at checkout.
            </p>
          </div>

          {/* Coupon Cards */}
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {offerBanners.map((offer) => (
              <div
                key={offer.id}
                className="flex flex-col justify-between rounded-2xl border border-[#D4AF37]/35 bg-white/10 p-5 backdrop-blur-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#165B35] px-2.5 py-0.5 text-[11px] font-bold text-white">
                      {offer.discountLabel}
                    </span>
                    <Tag className="h-4 w-4 text-[#D4AF37]" />
                  </div>
                  <h2 className="mt-3 font-serif text-lg font-bold text-white">
                    {offer.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/80">
                    {offer.subtitle}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-[#3d0000] px-3 py-2">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-white/70">
                      Promo Code
                    </p>
                    <p className="font-mono text-sm font-bold text-[#D4AF37]">
                      {offer.code}
                    </p>
                  </div>
                  <CopyCodeButton code={offer.code} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Discounted Products Grid */}
      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#165B35]">
              Limited Seasonal Markdowns
            </span>
            <h2 className="mt-1 font-serif text-2xl font-bold text-[#550000] sm:text-3xl">
              Festive Deals ({discountedProducts.length} Items)
            </h2>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link href="/cart">
              <Gift className="h-4 w-4" />
              Review Cart &amp; Apply Coupon
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {discountedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
