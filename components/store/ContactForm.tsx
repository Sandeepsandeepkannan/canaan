"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Building2, CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useStore } from "@/context/StoreContext";

function ContactFormInner({
  initialEnquiry,
  productSku,
}: {
  initialEnquiry: string;
  productSku: string;
}) {
  const { showToast } = useStore();

  const [enquiryType, setEnquiryType] = useState(initialEnquiry);
  const [name, setName] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [quantity, setQuantity] = useState("");
  const [message, setMessage] = useState(
    productSku ? `Interested in bulk pricing for SKU: ${productSku}. ` : ""
  );
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast(
      "Enquiry Received!",
      "Our parish & customer desk will respond within 4 business hours.",
      "success"
    );
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-[#165B35]/30 bg-white p-8 text-center shadow-sm space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#165B35] text-white">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h2 className="font-serif text-2xl font-bold text-[#550000]">
          Thank You, {name}!
        </h2>
        <p className="text-sm text-[#6b5656] max-w-md mx-auto">
          We have received your <strong>{enquiryType}</strong> request. A
          dedicated representative from mycanon.in will contact you at{" "}
          <strong>{email}</strong> or <strong>{phone}</strong> shortly.
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setSubmitted(false);
            setMessage("");
          }}
        >
          Send Another Enquiry
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-[#eadfd7] bg-white p-6 sm:p-8 shadow-sm space-y-5"
    >
      <div>
        <h2 className="font-serif text-2xl font-bold text-[#550000]">
          Send Us a Message or Bulk Quote Request
        </h2>
        <p className="mt-1 text-sm text-[#6b5656]">
          Whether it is a single Christmas gift or 500 rosaries for a parish
          feast, we are happy to help.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#3b2b2b]">
            Your Name *
          </label>
          <Input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Fr. Antony / Priya George"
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
            placeholder="you@parish.org"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#3b2b2b]">
            Phone / WhatsApp *
          </label>
          <Input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98470 00000"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#3b2b2b]">
            Enquiry Type
          </label>
          <select
            value={enquiryType}
            onChange={(e) => setEnquiryType(e.target.value)}
            aria-label="Enquiry type"
            className="flex h-10 w-full rounded-lg border border-[#e5d8cf] bg-white px-3 text-sm text-[#1f1616] focus:border-[#550000] focus:outline-none"
          >
            <option value="General Product Enquiry">
              General Product Enquiry
            </option>
            <option value="Wholesale / Parish Bulk Order">
              Wholesale / Parish Bulk Order
            </option>
            <option value="Custom Engraving / Gift Hampers">
              Custom Engraving / Gift Hampers
            </option>
            <option value="Order Tracking & Delivery">
              Order Tracking &amp; Delivery
            </option>
          </select>
        </div>

        {enquiryType === "Wholesale / Parish Bulk Order" && (
          <>
            <div>
              <label className="mb-1.5 flex items-center gap-1 text-xs font-semibold text-[#3b2b2b]">
                <Building2 className="h-3.5 w-3.5 text-[#550000]" />
                <span>Church / School / Bookstore Name</span>
              </label>
              <Input
                value={organisation}
                onChange={(e) => setOrganisation(e.target.value)}
                placeholder="St. Joseph Cathedral Parish, Thrissur"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#3b2b2b]">
                Estimated Quantity
              </label>
              <Input
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="e.g. 50 units"
              />
            </div>
          </>
        )}

        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-xs font-semibold text-[#3b2b2b]">
            Message / Details *
          </label>
          <Textarea
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share product names, estimated quantity, or delivery pincode..."
            className="min-h-[120px]"
          />
        </div>
      </div>

      <Button type="submit" size="lg" className="w-full sm:w-auto px-8">
        <Send className="h-4 w-4" />
        Submit Enquiry
      </Button>
    </form>
  );
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const isWholesale = searchParams.get("enquiry") === "wholesale";
  const initialEnquiry = isWholesale
    ? "Wholesale / Parish Bulk Order"
    : "General Product Enquiry";
  const productSku = searchParams.get("product") || "";

  return (
    <ContactFormInner
      key={`${initialEnquiry}-${productSku}`}
      initialEnquiry={initialEnquiry}
      productSku={productSku}
    />
  );
}
