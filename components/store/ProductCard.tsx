"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart, Star, Check } from "lucide-react";
import { useState } from "react";
import { useStore } from "@/context/StoreContext";
import { cn, formatINR } from "@/lib/utils";
import type { Product } from "@/types/store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const [justAdded, setJustAdded] = useState(false);

  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product.id, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border border-[#eadfd7] bg-white transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#550000]/35 hover:shadow-[0_16px_32px_-10px_rgba(85,0,0,0.16)]",
        className
      )}
    >
      {/* Image Container */}
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-square w-full overflow-hidden bg-[#FFFDFB] border-b border-[#f3eae3]"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        />

        {/* Top-left Badges */}
        <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {product.discountPercent > 0 && (
            <Badge variant="festive" className="shadow-sm">
              {product.discountPercent}% OFF
            </Badge>
          )}
          {product.badge && (
            <Badge
              variant={
                product.badge === "Christmas Special"
                  ? "goldSolid"
                  : product.badge === "Best Seller"
                    ? "default"
                    : "secondary"
              }
              className="shadow-sm"
            >
              {product.badge}
            </Badge>
          )}
        </div>

        {/* Top-right Wishlist Button */}
        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          className={cn(
            "absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border shadow-sm transition-all duration-200 ease-out hover:scale-110 active:scale-95 cursor-pointer",
            wishlisted
              ? "border-[#550000] bg-[#550000] text-white"
              : "border-[#eadfd7] bg-white/95 text-[#550000] hover:bg-[#550000] hover:text-white"
          )}
        >
          <Heart
            className={cn(
              "h-4 w-4 transition-transform duration-200",
              wishlisted && "fill-current scale-110"
            )}
          />
        </button>
      </Link>

      {/* Product Body */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#8c7777]">
            <span>{product.categoryLabel}</span>
            {product.inStock ? (
              <span className="text-[#165B35]">In Stock</span>
            ) : (
              <span className="text-[#550000]">Limited</span>
            )}
          </div>

          <Link href={`/products/${product.slug}`} className="mt-1.5 block">
            <h3 className="font-semibold text-[15px] leading-snug text-[#1f1616] group-hover:text-[#550000] transition-colors line-clamp-2">
              {product.name}
            </h3>
          </Link>

          {/* Rating */}
          <div className="mt-2 flex items-center gap-1.5">
            <div className="flex items-center gap-0.5 text-[#D4AF37]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "h-3.5 w-3.5",
                    i < Math.round(product.rating)
                      ? "fill-[#D4AF37] text-[#D4AF37]"
                      : "text-[#dfd0c6]"
                  )}
                />
              ))}
            </div>
            <span className="text-xs font-semibold text-[#1f1616]">
              {product.rating.toFixed(1)}
            </span>
            <span className="text-xs text-[#8c7777]">
              ({product.reviewCount})
            </span>
          </div>
        </div>

        {/* Pricing + Add to Cart */}
        <div className="mt-4 pt-3 border-t border-[#f5eee8]">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-[#550000]">
              {formatINR(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-[#8c7777] line-through">
                {formatINR(product.originalPrice)}
              </span>
            )}
          </div>

          <Button
            type="button"
            onClick={handleAddToCart}
            variant={justAdded ? "festive" : "default"}
            className={cn(
              "mt-3 w-full h-9 text-xs sm:text-sm transition-all duration-200",
              justAdded && "animate-cart-pop"
            )}
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" />
                Added to Cart
              </>
            ) : (
              <>
                <ShoppingCart className="h-4 w-4" />
                Add to Cart
              </>
            )}
          </Button>
        </div>
      </div>
    </article>
  );
}
