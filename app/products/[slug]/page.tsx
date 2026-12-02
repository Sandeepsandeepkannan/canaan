import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import {
  getAllProducts,
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/api-contract";
import { ProductDetailClient } from "@/components/store/ProductDetailClient";
import { ProductCard } from "@/components/store/ProductCard";

export function generateStaticParams() {
  return getAllProducts().map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }
  return {
    title: product.name,
    description: product.shortDescription,
  };
}

async function ProductDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(product, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12 space-y-14">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#6b5656]"
      >
        <Link href="/" className="hover:text-[#550000]">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/categories" className="hover:text-[#550000]">
          Categories
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link
          href={`/categories?category=${product.category}`}
          className="hover:text-[#550000]"
        >
          {product.categoryLabel}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-[#550000] font-semibold line-clamp-1">
          {product.name}
        </span>
      </nav>

      {/* Main Product View */}
      <ProductDetailClient product={product} />

      {/* Related Products */}
      <section className="border-t border-[#eadfd7] pt-12">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#165B35]">
              You May Also Like
            </span>
            <h2 className="mt-1 font-serif text-2xl font-bold text-[#550000]">
              Related Sacred Treasures
            </h2>
          </div>
          <Link
            href={`/categories?category=${product.category}`}
            className="text-sm font-semibold text-[#550000] hover:underline"
          >
            View All in {product.categoryLabel} →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="h-96 rounded-3xl bg-[#f5eee8] animate-pulse" />
        </div>
      }
    >
      <ProductDetailContent params={params} />
    </Suspense>
  );
}
