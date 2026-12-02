import { Suspense } from "react";
import type { Metadata } from "next";
import { CatalogClient } from "@/components/store/CatalogClient";

export const metadata: Metadata = {
  title: "Categories & Catalog",
  description:
    "Browse rosaries, crucifixes, statues, beeswax candles, church accessories, and religious gifts at mycanon.in.",
};

function CatalogSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="h-36 rounded-3xl bg-[#f5eee8] animate-pulse mb-8" />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-80 rounded-2xl bg-[#f5eee8] animate-pulse"
          />
        ))}
      </div>
    </div>
  );
}

export default function CategoriesPage() {
  return (
    <Suspense fallback={<CatalogSkeleton />}>
      <CatalogClient />
    </Suspense>
  );
}
