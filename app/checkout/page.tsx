import type { Metadata } from "next";
import { CheckoutClient } from "@/components/store/CheckoutClient";

export const metadata: Metadata = {
  title: "Secure Checkout",
  description:
    "Complete your church goods and Christmas gifts order with UPI, Cards, or Cash on Delivery at mycanon.in.",
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
