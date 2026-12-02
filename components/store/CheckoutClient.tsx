"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  CreditCard,
  Lock,
  ShieldCheck,
  Smartphone,
  Truck,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { getProductById } from "@/lib/api-contract";
import { cn, formatINR } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const PAYMENT_METHODS = [
  {
    id: "upi",
    title: "UPI (GPay, PhonePe, Paytm, BHIM)",
    desc: "Instant payment with zero convenience fee",
    icon: Smartphone,
  },
  {
    id: "card",
    title: "Credit / Debit Card",
    desc: "Visa, Mastercard, RuPay with 3D Secure",
    icon: CreditCard,
  },
  {
    id: "cod",
    title: "Cash / UPI on Delivery",
    desc: "Pay at your doorstep across serviceable pincodes",
    icon: Truck,
  },
];

export function CheckoutClient() {
  const {
    cart,
    subtotal,
    discountAmount,
    shippingFee,
    total,
    clearCart,
    lastOrder,
    setLastOrder,
    showToast,
    isHydrated,
  } = useStore();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("Kerala");
  const [pincode, setPincode] = useState("");
  const [isParishOrder, setIsParishOrder] = useState(false);
  const [gstNumber, setGstNumber] = useState("");
  const [giftNote, setGiftNote] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [placingOrder, setPlacingOrder] = useState(false);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setPlacingOrder(true);
    window.setTimeout(() => {
      const orderNum = `MC-2026-${Math.floor(100000 + Math.random() * 900000)}`;
      const count = cart.reduce((sum, i) => sum + i.quantity, 0);
      setLastOrder({
        orderNumber: orderNum,
        placedAt: "Just now",
        customerName: fullName,
        email,
        total,
        paymentMethod:
          PAYMENT_METHODS.find((m) => m.id === paymentMethod)?.title || "UPI",
        itemsCount: count,
      });
      clearCart();
      setPlacingOrder(false);
      showToast("Order Placed Successfully!", `Order #${orderNum}`, "success");
    }, 650);
  };

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-96 rounded-3xl bg-[#f5eee8] animate-pulse" />
      </div>
    );
  }

  // Order Confirmation State
  if (lastOrder && cart.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="rounded-3xl border border-[#165B35]/30 bg-white p-8 sm:p-10 text-center shadow-lg space-y-5">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#165B35] text-white shadow-md">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <span className="inline-block rounded-full bg-[#f8f1eb] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#550000]">
            Order Confirmed
          </span>
          <h1 className="font-serif text-3xl font-bold text-[#550000]">
            Thank You, {lastOrder.customerName}!
          </h1>
          <p className="text-sm text-[#6b5656] max-w-lg mx-auto">
            Your sacred order has been received. A confirmation email and GST
            receipt have been prepared for{" "}
            <strong className="text-[#1f1616]">{lastOrder.email}</strong>.
          </p>

          <div className="mx-auto max-w-md rounded-2xl border border-[#eadfd7] bg-[#FFFDFB] p-5 text-left text-sm space-y-2.5">
            <div className="flex justify-between">
              <span className="text-[#6b5656]">Order Number</span>
              <span className="font-mono font-bold text-[#550000]">
                {lastOrder.orderNumber}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6b5656]">Items</span>
              <span className="font-semibold">{lastOrder.itemsCount} items</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6b5656]">Payment Method</span>
              <span className="font-semibold">{lastOrder.paymentMethod}</span>
            </div>
            <div className="flex justify-between border-t border-[#eadfd7] pt-2.5 text-base font-bold text-[#550000]">
              <span>Total Paid</span>
              <span>{formatINR(lastOrder.total)}</span>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap justify-center gap-3">
            <Button
              asChild
              size="lg"
              onClick={() => setLastOrder(null)}
            >
              <Link href="/categories">Continue Shopping</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/">Return Home</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="font-serif text-3xl font-bold text-[#550000]">
          No items in cart to checkout
        </h1>
        <p className="mt-2 text-sm text-[#6b5656]">
          Please add church essentials or gifts to your cart before checking out.
        </p>
        <Button asChild size="lg" className="mt-6">
          <Link href="/categories">Browse Catalog</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div className="mb-8 border-b border-[#eadfd7] pb-5">
        <span className="text-xs font-bold uppercase tracking-widest text-[#165B35]">
          256-Bit Encrypted Checkout
        </span>
        <h1 className="mt-1 font-serif text-3xl font-bold text-[#550000]">
          Checkout
        </h1>
      </div>

      <form
        onSubmit={handlePlaceOrder}
        className="grid grid-cols-1 gap-8 lg:grid-cols-12"
      >
        {/* Left: Shipping & Payment Form */}
        <div className="lg:col-span-7 space-y-6">
          {/* Contact & Shipping Details */}
          <div className="rounded-3xl border border-[#eadfd7] bg-white p-6 sm:p-7 space-y-5 shadow-sm">
            <h2 className="font-serif text-xl font-bold text-[#550000]">
              1. Delivery Address
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold text-[#3b2b2b]">
                  Full Name / Parish Name *
                </label>
                <Input
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Joseph Thomas / St. Mary's Parish"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#3b2b2b]">
                  Email Address *
                </label>
                <Input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#3b2b2b]">
                  Mobile Number (India) *
                </label>
                <Input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98470 00000"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold text-[#3b2b2b]">
                  Street Address, Building / Church Landmark *
                </label>
                <Input
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House/Flat No, Street, Parish / Locality"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#3b2b2b]">
                  City / Town *
                </label>
                <Input
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Kochi"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#3b2b2b]">
                    State *
                  </label>
                  <Input
                    required
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    placeholder="Kerala"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#3b2b2b]">
                    PIN Code *
                  </label>
                  <Input
                    required
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="682031"
                  />
                </div>
              </div>
            </div>

            {/* Parish GST Option */}
            <div className="rounded-2xl border border-[#eadfd7] bg-[#FFFDFB] p-4 space-y-3">
              <label className="flex items-center gap-2.5 text-sm font-semibold text-[#550000] cursor-pointer">
                <input
                  type="checkbox"
                  checked={isParishOrder}
                  onChange={(e) => setIsParishOrder(e.target.checked)}
                  className="h-4 w-4 accent-[#550000]"
                />
                <Building2 className="h-4 w-4" />
                <span>I need a GST Tax Invoice (Parish / Institution)</span>
              </label>

              {isParishOrder && (
                <Input
                  value={gstNumber}
                  onChange={(e) => setGstNumber(e.target.value)}
                  placeholder="Enter 15-digit GSTIN (optional)"
                  className="uppercase"
                />
              )}
            </div>

            {/* Christmas Gift Note */}
            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#3b2b2b]">
                
                <span>Complimentary Christmas Blessing Note (Optional)</span>
              </label>
              <Textarea
                value={giftNote}
                onChange={(e) => setGiftNote(e.target.value)}
                placeholder="Write a personal Christmas message to be printed on our gold-embossed card..."
                className="min-h-[80px]"
              />
            </div>
          </div>

          {/* Payment Method */}
          <div className="rounded-3xl border border-[#eadfd7] bg-white p-6 sm:p-7 space-y-4 shadow-sm">
            <h2 className="font-serif text-xl font-bold text-[#550000]">
              2. Payment Method
            </h2>

            <div className="space-y-3">
              {PAYMENT_METHODS.map((method) => {
                const Icon = method.icon;
                const active = paymentMethod === method.id;
                return (
                  <label
                    key={method.id}
                    className={cn(
                      "flex items-center gap-4 rounded-2xl border p-4 transition-all cursor-pointer",
                      active
                        ? "border-[#550000] bg-[#550000]/5 ring-1 ring-[#550000]"
                        : "border-[#eadfd7] bg-white hover:border-[#550000]/40"
                    )}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method.id}
                      checked={active}
                      onChange={() => setPaymentMethod(method.id)}
                      className="h-4 w-4 accent-[#550000]"
                    />
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f8f1eb] text-[#550000]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#1f1616]">
                        {method.title}
                      </p>
                      <p className="text-xs text-[#6b5656]">{method.desc}</p>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Order Review & Submit */}
        <aside className="lg:col-span-5">
          <div className="sticky top-24 rounded-3xl border border-[#eadfd7] bg-white p-6 shadow-sm space-y-5">
            <h2 className="font-serif text-xl font-bold text-[#550000]">
              Order Review ({cart.reduce((s, i) => s + i.quantity, 0)} items)
            </h2>

            <div className="max-h-72 space-y-3 overflow-y-auto pr-1">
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
                    className="flex items-center gap-3 rounded-xl border border-[#f2e8e1] bg-[#FFFDFB] p-2.5"
                  >
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-[#eadfd7]">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold text-[#1f1616]">
                        {product.name}
                      </p>
                      <p className="text-[11px] text-[#6b5656]">
                        Qty: {item.quantity}
                        {item.variantLabel ? ` • ${item.variantLabel}` : ""}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-[#550000]">
                      {formatINR(unitPrice * item.quantity)}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="space-y-2 border-t border-[#eadfd7] pt-4 text-sm">
              <div className="flex justify-between text-[#6b5656]">
                <span>Subtotal</span>
                <span className="font-semibold text-[#1f1616]">
                  {formatINR(subtotal)}
                </span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#165B35] font-medium">
                  <span>Promo Savings</span>
                  <span>− {formatINR(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#6b5656]">
                <span>Shipping</span>
                <span className="font-semibold text-[#165B35]">
                  {shippingFee === 0 ? "FREE" : formatINR(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#eadfd7] pt-3 text-lg font-bold text-[#550000]">
                <span>Total Amount</span>
                <span>{formatINR(total)}</span>
              </div>
            </div>

            <Button
              type="submit"
              size="lg"
              disabled={placingOrder}
              className="w-full h-12 text-base"
            >
              <Lock className="h-4 w-4" />
              {placingOrder
                ? "Confirming Order..."
                : `Place Order • ${formatINR(total)}`}
            </Button>

            <div className="flex items-center justify-center gap-2 text-xs text-[#6b5656]">
              <ShieldCheck className="h-4 w-4 text-[#165B35]" />
              <span>100% Buyer Protection &amp; Breakage Replacement</span>
            </div>
          </div>
        </aside>
      </form>
    </div>
  );
}
