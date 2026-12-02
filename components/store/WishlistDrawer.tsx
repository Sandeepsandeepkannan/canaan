"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { getProductById } from "@/lib/api-contract";
import { formatINR } from "@/lib/utils";
import { Sheet } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

export function WishlistDrawer() {
  const {
    wishlist,
    isWishlistOpen,
    setIsWishlistOpen,
    toggleWishlist,
    addToCart,
  } = useStore();

  const items = wishlist
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <Sheet
      open={isWishlistOpen}
      onOpenChange={setIsWishlistOpen}
      side="right"
      title={`Saved Wishlist (${items.length})`}
    >
      <div className="flex h-full flex-col justify-between p-5">
        {items.length === 0 ? (
          <div className="my-auto flex flex-col items-center text-center py-12">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#f8f1eb] text-[#550000]">
              <Heart className="h-6 w-6" />
            </div>
            <h3 className="font-serif text-lg font-semibold text-[#1f1616]">
              Your wishlist is empty
            </h3>
            <p className="mt-1.5 max-w-[240px] text-sm text-[#6b5656]">
              Tap the heart icon on any rosary, crucifix, or gift set to save it
              for later.
            </p>
            <Button
              asChild
              className="mt-5"
              onClick={() => setIsWishlistOpen(false)}
            >
              <Link href="/categories">Explore Products</Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="space-y-3.5">
              {items.map((product) => (
                <div
                  key={product.id}
                  className="flex gap-3 rounded-xl border border-[#eadfd7] bg-white p-3 transition-shadow hover:shadow-sm"
                >
                  <Link
                    href={`/products/${product.slug}`}
                    onClick={() => setIsWishlistOpen(false)}
                    className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-[#FFFDFB] border border-[#f2e8df]"
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/products/${product.slug}`}
                      onClick={() => setIsWishlistOpen(false)}
                      className="line-clamp-2 text-sm font-semibold text-[#1f1616] hover:text-[#550000]"
                    >
                      {product.name}
                    </Link>
                    <div className="mt-1 flex items-center gap-2">
                      <span className="text-sm font-bold text-[#550000]">
                        {formatINR(product.price)}
                      </span>
                      <span className="text-xs text-[#8c7777] line-through">
                        {formatINR(product.originalPrice)}
                      </span>
                    </div>
                    <div className="mt-2.5 flex items-center gap-2">
                      <Button
                        size="sm"
                        className="h-7 px-2.5 text-xs"
                        onClick={() => {
                          addToCart(product.id, 1);
                        }}
                      >
                        <ShoppingBag className="h-3.5 w-3.5" />
                        Add to Cart
                      </Button>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product.id)}
                        className="rounded-md p-1.5 text-[#8c7777] hover:bg-[#f8f1eb] hover:text-[#550000] cursor-pointer"
                        aria-label={`Remove ${product.name} from wishlist`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-[#eadfd7] pt-4">
              <Button
                asChild
                variant="outline"
                className="w-full"
                onClick={() => setIsWishlistOpen(false)}
              >
                <Link href="/cart">
                  Go to Shopping Cart <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </>
        )}
      </div>
    </Sheet>
  );
}
