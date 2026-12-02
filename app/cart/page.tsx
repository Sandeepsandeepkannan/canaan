import type { Metadata } from "next";
import { CartClient } from "@/components/store/CartClient";

export const metadata: Metadata = {
  title: "Shopping Cart",
  description:
    "Review your selected church essentials, apply Christmas coupons, and proceed to secure checkout at mycanon.in.",
};

export default function CartPage() {
  return <CartClient />;
}
