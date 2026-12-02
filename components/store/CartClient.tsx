"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { getProductById, getBestSellingProducts } from "@/lib/api-contract";
import { formatINR } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ProductCard } from "@/components/store/ProductCard";

export function CartClient() {
  const {
    cart,
    appliedPromoCode,
    applyPromoCode,
    removePromoCode,
    updateCartQuantity,
    removeFromCart,
    subtotal,
    discountAmount,
    shippingFee,
    total,
    isHydrated,
  } = useStore();

  const [couponInput, setCouponInput] = useState("");
  const [couponFeedback, setCouponFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const recommended = getBestSellingProducts(4);
  const freeShippingThreshold = 1499;
  const remainingForFreeShipping = Math.max(
    0,
    freeShippingThreshold - (subtotal - discountAmount)
  );
  const progressPercent = Math.min(
    100,
    Math.round(((subtotal - discountAmount) / freeShippingThreshold) * 100)
  );

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyPromoCode(couponInput);
    setCouponFeedback(res);
    if (res.ok) setCouponInput("");
  };

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-72 rounded-3xl bg-[#f5eee8] animate-pulse" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12 space-y-12">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-[#eadfd7] pb-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#165B35]">
            mycanon.in Sacred Basket
          </span>
          <h1 className="mt-1 font-serif text-3xl font-bold text-[#550000]">
            Shopping Cart
          </h1>
        </div>
        <Link
          href="/categories"
          className="text-sm font-semibold text-[#550000] hover:underline"
        >
          ← Continue Shopping
        </Link>
      </div>

      {cart.length === 0 ? (
        <div className="rounded-3xl border border-[#eadfd7] bg-white px-6 py-16 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#f8f1eb] text-[#550000]">
            <ShoppingBag className="h-7 w-7" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-[#1f1616]">
            Your shopping cart is empty
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#6b5656]">
            Explore our handcrafted rosaries, Nativity sets, beeswax candles,
            and Christmas gift hampers.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/categories">Explore Products</Link>
            </Button>
            <Button asChild size="lg" variant="festive">
              <Link href="/offers">View Christmas Offers</Link>
            </Button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Cart Items */}
          <div className="lg:col-span-8 space-y-4">
            {/* Free Shipping Meter */}
            <div className="rounded-2xl border border-[#165B35]/25 bg-white p-4">
              <div className="flex items-center justify-between gap-2 text-xs sm:text-sm font-semibold">
                <span className="flex items-center gap-2 text-[#165B35]">
                  <Truck className="h-4 w-4 shrink-0" />
                  {remainingForFreeShipping === 0
                    ? "You unlocked FREE Pan-India Delivery!"
                    : `Add ${formatINR(remainingForFreeShipping)} more for FREE Delivery`}
                </span>
                <span className="text-[#550000]">{progressPercent}%</span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#f2e8e1]">
                <div
                  className="h-full rounded-full bg-[#165B35] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {cart.map((item) => {
              const product = getProductById(item.productId);
              if (!product) return null;
              const variant = product.variants?.find(
                (v) => v.label === item.variantLabel
              );
              const unitPrice = product.price + (variant?.priceDelta ?? 0);

              return (
                <div
                  key={`${item.productId}-${item.variantLabel || "default"}`}
                  className="flex flex-col gap-4 rounded-2xl border border-[#eadfd7] bg-white p-4 sm:flex-row sm:items-center"
                >
                  <Link
                    href={`/products/${product.slug}`}
                    className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl border border-[#f2e8e1] bg-[#FFFDFB]"
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="112px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between gap-2 min-w-0">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#165B35]">
                        {product.categoryLabel}
                      </p>
                      <Link
                        href={`/products/${product.slug}`}
                        className="font-serif text-base font-bold text-[#1f1616] hover:text-[#550000] line-clamp-2"
                      >
                        {product.name}
                      </Link>
                      {item.variantLabel && (
                        <p className="mt-0.5 text-xs text-[#6b5656]">
                          Option:{" "}
                          <span className="font-semibold text-[#1f1616]">
                            {item.variantLabel}
                          </span>
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <div className="flex items-center rounded-lg border border-[#e5d8cf] bg-[#FFFDFB]">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(
                              item.productId,
                              item.quantity - 1,
                              item.variantLabel
                            )
                          }
                          aria-label="Decrease quantity"
                          className="flex h-8 w-8 items-center justify-center text-[#550000] hover:bg-[#f8f1eb] rounded-l-lg cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-bold text-[#1f1616]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(
                              item.productId,
                              item.quantity + 1,
                              item.variantLabel
                            )
                          }
                          aria-label="Increase quantity"
                          className="flex h-8 w-8 items-center justify-center text-[#550000] hover:bg-[#f8f1eb] rounded-r-lg cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-base font-bold text-[#550000]">
                            {formatINR(unitPrice * item.quantity)}
                          </p>
                          <p className="text-[11px] text-[#8c7777]">
                            {formatINR(unitPrice)} each
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            removeFromCart(item.productId, item.variantLabel)
                          }
                          aria-label={`Remove ${product.name}`}
                          className="rounded-lg p-2 text-[#8c7777] hover:bg-[#550000]/10 hover:text-[#550000] transition-colors cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Order Summary & Promo Code */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-3xl border border-[#eadfd7] bg-white p-6 shadow-sm space-y-5">
              <h2 className="font-serif text-xl font-bold text-[#550000]">
                Order Summary
              </h2>

              {/* Coupon Form */}
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6b5656]">
                  Have a Christmas Coupon?
                </p>
                {appliedPromoCode ? (
                  <div className="flex items-center justify-between rounded-xl border border-[#165B35]/30 bg-[#165B35]/10 px-3.5 py-2.5 text-xs font-bold text-[#165B35]">
                    <span className="flex items-center gap-1.5">
                      <Tag className="h-3.5 w-3.5" />
                      {appliedPromoCode} Applied
                    </span>
                    <button
                      type="button"
                      onClick={removePromoCode}
                      aria-label="Remove promo code"
                      className="rounded p-0.5 hover:bg-[#165B35]/15 cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <Input
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Try JOY2026"
                      aria-label="Promo code"
                      className="h-9 text-xs uppercase"
                    />
                    <Button type="submit" size="sm" variant="secondary">
                      Apply
                    </Button>
                  </form>
                )}
                {couponFeedback && (
                  <p
                    className={`text-xs font-medium ${
                      couponFeedback.ok ? "text-[#165B35]" : "text-[#550000]"
                    }`}
                  >
                    {couponFeedback.message}
                  </p>
                )}
                <p className="text-[11px] text-[#8c7777]">
                  Available codes:{" "}
                  <span className="font-mono font-semibold text-[#550000]">
                    JOY2026
                  </span>{" "}
                  (10% off ₹999+),{" "}
                  <span className="font-mono font-semibold text-[#550000]">
                    GRACE5
                  </span>{" "}
                  (5% off)
                </p>
              </div>

              <div className="space-y-2.5 border-t border-[#eadfd7] pt-4 text-sm">
                <div className="flex justify-between text-[#6b5656]">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#1f1616]">
                    {formatINR(subtotal)}
                  </span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#165B35] font-medium">
                    <span>Coupon Discount</span>
                    <span>− {formatINR(discountAmount)}</span>
                  </div>
                )}

                <div className="flex justify-between text-[#6b5656]">
                  <span>Delivery</span>
                  <span className="font-semibold text-[#165B35]">
                    {shippingFee === 0 ? "FREE" : formatINR(shippingFee)}
                  </span>
                </div>

                <div className="flex justify-between border-t border-[#eadfd7] pt-3 text-base font-bold text-[#550000]">
                  <span>Total Payable</span>
                  <span>{formatINR(total)}</span>
                </div>
              </div>

              <Button asChild size="lg" className="w-full">
                <Link href="/checkout">
                  Proceed to Checkout
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>

              <div className="flex items-center justify-center gap-2 text-xs text-[#6b5656]">
                <ShieldCheck className="h-4 w-4 text-[#165B35]" />
                <span>Secure UPI, Card &amp; COD Checkout</span>
              </div>

              <div className="rounded-xl bg-[#f8f1eb] p-3 text-xs text-[#550000] text-center font-medium">
                <span>Complimentary Christmas blessing card included</span>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Cross-sell Recommendations */}
      <section className="border-t border-[#eadfd7] pt-10">
        <h2 className="font-serif text-2xl font-bold text-[#550000] mb-6">
          Frequently Added Together
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {recommended.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
