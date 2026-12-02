"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Building2,
  Check,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
  Zap,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { cn, formatINR } from "@/lib/utils";
import type { Product } from "@/types/store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function ProductDetailClient({ product }: { product: Product }) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isInWishlist } = useStore();

  const [activeImage, setActiveImage] = useState(
    product.gallery[0] || product.image
  );
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants?.[0] ?? null
  );
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const wishlisted = isInWishlist(product.id);
  const unitPrice = product.price + (selectedVariant?.priceDelta ?? 0);
  const unitOriginalPrice =
    product.originalPrice + (selectedVariant?.priceDelta ?? 0);

  const handleAddToCart = () => {
    addToCart(product.id, quantity, selectedVariant?.label);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  const handleBuyNow = () => {
    addToCart(product.id, quantity, selectedVariant?.label);
    router.push("/checkout");
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
      {/* Left: Image Gallery */}
      <div className="lg:col-span-6 space-y-4">
        <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-[#eadfd7] bg-white shadow-sm">
          <Image
            src={activeImage}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute left-4 top-4 flex flex-col gap-2">
            {product.discountPercent > 0 && (
              <Badge variant="festive" className="px-3 py-1 text-xs">
                {product.discountPercent}% OFF
              </Badge>
            )}
            {product.badge && (
              <Badge variant="goldSolid" className="px-3 py-1 text-xs">
                {product.badge}
              </Badge>
            )}
          </div>
        </div>

        {product.gallery.length > 1 && (
          <div className="flex gap-3">
            {product.gallery.map((img, idx) => (
              <button
                key={`${img}-${idx}`}
                type="button"
                onClick={() => setActiveImage(img)}
                className={cn(
                  "relative h-20 w-20 overflow-hidden rounded-xl border-2 bg-white transition-all cursor-pointer",
                  activeImage === img
                    ? "border-[#550000] ring-2 ring-[#550000]/20"
                    : "border-[#eadfd7] opacity-75 hover:opacity-100"
                )}
              >
                <Image
                  src={img}
                  alt={`${product.name} view ${idx + 1}`}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Right: Product Info & Actions */}
      <div className="lg:col-span-6 space-y-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <Link
              href={`/categories?category=${product.category}`}
              className="uppercase tracking-wider text-[#165B35] hover:underline"
            >
              {product.categoryLabel}
            </Link>
            <span className="text-[#c9b7ac]">•</span>
            <span className="text-[#8c7777]">SKU: {product.sku}</span>
            <span className="text-[#c9b7ac]">•</span>
            <span className="text-[#165B35]">
              In Stock ({product.stockCount} ready to dispatch)
            </span>
          </div>

          <h1 className="mt-2 font-serif text-2xl font-bold text-[#1f1616] sm:text-3xl lg:text-4xl leading-tight">
            {product.name}
          </h1>

          {/* Star Rating */}
          <div className="mt-3 flex items-center gap-2">
            <div className="flex items-center gap-0.5 text-[#D4AF37]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "h-4 w-4",
                    i < Math.round(product.rating)
                      ? "fill-[#D4AF37] text-[#D4AF37]"
                      : "text-[#dfd0c6]"
                  )}
                />
              ))}
            </div>
            <span className="text-sm font-bold text-[#1f1616]">
              {product.rating.toFixed(1)}
            </span>
            <span className="text-sm text-[#6b5656]">
              ({product.reviewCount} verified parish &amp; home reviews)
            </span>
          </div>
        </div>

        {/* Pricing Card */}
        <div className="rounded-2xl border border-[#eadfd7] bg-white p-5 space-y-2">
          <div className="flex flex-wrap items-baseline gap-3">
            <span className="text-3xl font-bold text-[#550000]">
              {formatINR(unitPrice)}
            </span>
            {unitOriginalPrice > unitPrice && (
              <>
                <span className="text-base text-[#8c7777] line-through">
                  {formatINR(unitOriginalPrice)}
                </span>
                <Badge variant="festive">
                  Save {formatINR(unitOriginalPrice - unitPrice)} (
                  {product.discountPercent}% OFF)
                </Badge>
              </>
            )}
          </div>
          <p className="text-xs text-[#6b5656]">
            Inclusive of all taxes • Extra 10% off above ₹999 with{" "}
            <span className="font-mono font-bold text-[#550000]">JOY2026</span>
          </p>
        </div>

        <p className="text-sm leading-relaxed text-[#3b2b2b] sm:text-base">
          {product.description}
        </p>

        {/* Variant Selection */}
        {product.variants && product.variants.length > 0 && (
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#550000] mb-2.5">
              Select Option / Edition
            </p>
            <div className="flex flex-wrap gap-2.5">
              {product.variants.map((variant) => {
                const isSelected = selectedVariant?.id === variant.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariant(variant)}
                    className={cn(
                      "rounded-xl border px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer",
                      isSelected
                        ? "border-[#550000] bg-[#550000] text-white shadow-sm"
                        : "border-[#e5d8cf] bg-white text-[#1f1616] hover:border-[#550000]"
                    )}
                  >
                    {variant.label}
                    {variant.priceDelta ? (
                      <span className="ml-1.5 opacity-85">
                        ({variant.priceDelta > 0 ? "+" : ""}
                        {formatINR(variant.priceDelta)})
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Quantity + CTA Buttons */}
        <div className="space-y-3 pt-1">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-xl border border-[#e5d8cf] bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-11 w-10 items-center justify-center text-[#550000] hover:bg-[#f8f1eb] rounded-l-xl cursor-pointer"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center text-sm font-bold text-[#1f1616]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(50, q + 1))}
                aria-label="Increase quantity"
                className="flex h-11 w-10 items-center justify-center text-[#550000] hover:bg-[#f8f1eb] rounded-r-xl cursor-pointer"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <Button
              type="button"
              size="lg"
              variant={added ? "festive" : "default"}
              onClick={handleAddToCart}
              className="flex-1 min-w-[180px]"
            >
              {added ? (
                <>
                  <Check className="h-4.5 w-4.5" />
                  Added to Cart
                </>
              ) : (
                <>
                  <ShoppingCart className="h-4.5 w-4.5" />
                  Add to Cart
                </>
              )}
            </Button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label="Toggle wishlist"
              className={cn(
                "flex h-12 w-12 items-center justify-center rounded-xl border transition-colors cursor-pointer",
                wishlisted
                  ? "border-[#550000] bg-[#550000] text-white"
                  : "border-[#e5d8cf] bg-white text-[#550000] hover:bg-[#f8f1eb]"
              )}
            >
              <Heart className={cn("h-5 w-5", wishlisted && "fill-current")} />
            </button>
          </div>

          <Button
            type="button"
            size="lg"
            variant="gold"
            onClick={handleBuyNow}
            className="w-full"
          >
            <Zap className="h-4 w-4" />
            Buy Now — Express Checkout
          </Button>
        </div>

        {/* Wholesale Callout */}
        <div className="rounded-2xl border border-[#D4AF37]/40 bg-[#f8f1eb] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-[#550000]" />
            <div>
              <p className="text-sm font-bold text-[#550000]">
                Ordering for a Parish or Event?
              </p>
              <p className="text-xs text-[#6b5656]">
                Save {product.wholesaleDiscountPercent}% when ordering{" "}
                {product.wholesaleMinQty}+ units with GST billing.
              </p>
            </div>
          </div>
          <Button asChild size="sm" variant="outline" className="shrink-0">
            <Link href="/contact?enquiry=wholesale">Request Bulk Quote</Link>
          </Button>
        </div>

        {/* Specifications Table */}
        <div className="rounded-2xl border border-[#eadfd7] bg-white overflow-hidden">
          <div className="border-b border-[#eadfd7] bg-[#FFFDFB] px-5 py-3">
            <h2 className="font-serif text-base font-bold text-[#550000]">
              Product Specifications
            </h2>
          </div>
          <dl className="divide-y divide-[#f3ebe4]">
            {product.specs.map((spec) => (
              <div
                key={spec.label}
                className="grid grid-cols-3 gap-4 px-5 py-3 text-sm"
              >
                <dt className="font-semibold text-[#6b5656]">{spec.label}</dt>
                <dd className="col-span-2 text-[#1f1616] font-medium">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Delivery & Protection Guarantees */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="flex items-center gap-2 rounded-xl border border-[#eadfd7] bg-white p-3">
            <Truck className="h-4 w-4 shrink-0 text-[#165B35]" />
            <span className="font-medium text-[#3b2b2b]">
              Free Delivery ₹1,499+
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-[#eadfd7] bg-white p-3">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#550000]" />
            <span className="font-medium text-[#3b2b2b]">
              Transit Breakage Cover
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-[#eadfd7] bg-white p-3">
            
            <span className="font-medium text-[#3b2b2b]">
              Festive Blessing Card
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
