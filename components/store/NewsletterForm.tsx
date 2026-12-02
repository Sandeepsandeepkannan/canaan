"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useStore } from "@/context/StoreContext";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const { showToast } = useStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      showToast("Please enter a valid email address", undefined, "warning");
      return;
    }
    setSubscribed(true);
    setEmail("");
    showToast(
      "Welcome to the mycanon.in Family!",
      "Use code GRACE5 for 5% off your next sacred order.",
      "success"
    );
  };

  if (subscribed) {
    return (
      <div className="mx-auto flex max-w-lg items-center justify-center gap-3 rounded-2xl border border-[#165B35]/30 bg-white px-5 py-4 text-left shadow-sm">
        <CheckCircle2 className="h-6 w-6 shrink-0 text-[#165B35]" />
        <div>
          <p className="text-sm font-bold text-[#1f1616]">
            Thank you for subscribing!
          </p>
          <p className="text-xs text-[#6b5656]">
            Your welcome coupon{" "}
            <span className="font-mono font-bold text-[#550000]">GRACE5</span>{" "}
            is ready to use at checkout.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex w-full max-w-lg flex-col gap-2.5 sm:flex-row"
    >
      <div className="relative flex-1">
        <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8c7777]" />
        <Input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email for Christmas & parish exclusives"
          aria-label="Email address for newsletter"
          className="h-11 pl-10 bg-white border-[#dfd0c6]"
        />
      </div>
      <Button type="submit" size="lg" className="h-11 px-6 shrink-0">
        
        Subscribe
      </Button>
    </form>
  );
}
