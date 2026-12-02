"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Filter,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Star,
} from "lucide-react";
import { ProductCard } from "@/components/store/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Sheet } from "@/components/ui/sheet";
import { getAllCategories, queryProducts } from "@/lib/api-contract";
import { cn } from "@/lib/utils";
import type { CategorySlug } from "@/types/store";

interface InnerProps {
  initialCategory: CategorySlug | "all";
  initialSearch: string;
  initialOffers: boolean;
}

function CatalogInner({
  initialCategory,
  initialSearch,
  initialOffers,
}: InnerProps) {
  const router = useRouter();
  const categories = useMemo(() => getAllCategories(), []);

  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | "all">(
    initialCategory
  );
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [onlyOffers, setOnlyOffers] = useState(initialOffers);
  const [maxPrice, setMaxPrice] = useState<number>(6000);
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<
    "featured" | "price-asc" | "price-desc" | "rating" | "discount"
  >("featured");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    return queryProducts({
      category: selectedCategory,
      search: searchTerm,
      onlyOffers,
      maxPrice,
      minRating,
      sortBy,
    });
  }, [selectedCategory, searchTerm, onlyOffers, maxPrice, minRating, sortBy]);

  const activeCategoryObj = categories.find((c) => c.slug === selectedCategory);

  const resetFilters = () => {
    setSelectedCategory("all");
    setSearchTerm("");
    setOnlyOffers(false);
    setMaxPrice(6000);
    setMinRating(0);
    setSortBy("featured");
    router.replace("/categories");
  };

  const renderFilterSidebar = () => (
    <div className="space-y-6">
      {/* Category Filter */}
      <div>
        <h3 className="font-serif text-base font-bold text-[#550000] mb-3">
          Categories
        </h3>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={cn(
              "flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-colors cursor-pointer",
              selectedCategory === "all"
                ? "bg-[#550000] text-white"
                : "text-[#3b2b2b] hover:bg-[#f8f1eb]"
            )}
          >
            <span>All Sacred Products</span>
            <span className="text-xs opacity-75">16</span>
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.slug)}
              className={cn(
                "flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-colors cursor-pointer",
                selectedCategory === cat.slug
                  ? "bg-[#550000] text-white"
                  : "text-[#3b2b2b] hover:bg-[#f8f1eb]"
              )}
            >
              <span>{cat.name}</span>
              <span className="text-xs opacity-75">{cat.itemCount}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Festive Deals Toggle */}
      <div className="border-t border-[#eadfd7] pt-5">
        <label className="flex items-center justify-between gap-3 rounded-xl border border-[#165B35]/25 bg-[#165B35]/5 p-3 cursor-pointer">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-[#165B35]">
              Christmas Offers Only
            </span>
          </div>
          <input
            type="checkbox"
            checked={onlyOffers}
            onChange={(e) => setOnlyOffers(e.target.checked)}
            className="h-4 w-4 accent-[#165B35]"
          />
        </label>
      </div>

      {/* Price Cap Filter */}
      <div className="border-t border-[#eadfd7] pt-5">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-serif text-base font-bold text-[#550000]">
            Max Price
          </h3>
          <span className="text-xs font-bold text-[#550000]">
            Up to ₹{maxPrice.toLocaleString("en-IN")}
          </span>
        </div>
        <input
          type="range"
          min={500}
          max={6000}
          step={250}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          aria-label="Maximum price filter"
          className="w-full accent-[#550000] cursor-pointer"
        />
        <div className="mt-1 flex justify-between text-[11px] text-[#8c7777]">
          <span>₹500</span>
          <span>₹3,000</span>
          <span>₹6,000</span>
        </div>
      </div>

      {/* Rating Filter */}
      <div className="border-t border-[#eadfd7] pt-5">
        <h3 className="font-serif text-base font-bold text-[#550000] mb-3">
          Customer Rating
        </h3>
        <div className="space-y-1.5">
          {[4.8, 4.5, 0].map((rating) => (
            <button
              key={rating}
              type="button"
              onClick={() => setMinRating(rating)}
              className={cn(
                "flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition-colors cursor-pointer",
                minRating === rating
                  ? "bg-[#f8f1eb] text-[#550000] border border-[#550000]/30"
                  : "text-[#6b5656] hover:bg-[#f8f1eb]"
              )}
            >
              {rating > 0 ? (
                <>
                  <Star className="h-3.5 w-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                  <span>{rating} Stars &amp; Up</span>
                </>
              ) : (
                <span>All Ratings</span>
              )}
            </button>
          ))}
        </div>
      </div>

      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={resetFilters}
        className="w-full"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Reset All Filters
      </Button>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      {/* Page Header */}
      <div className="mb-8 rounded-3xl border border-[#eadfd7] bg-white p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <Badge variant="gold" className="mb-2">
              mycanon.in Sacred Catalog
            </Badge>
            <h1 className="font-serif text-3xl font-bold text-[#550000] sm:text-4xl">
              {activeCategoryObj
                ? activeCategoryObj.name
                : "All Church & Religious Goods"}
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-[#6b5656]">
              {activeCategoryObj
                ? activeCategoryObj.description
                : "Explore handcrafted rosaries, crucifixes, Nativity statues, beeswax candles, and parish altar accessories."}
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-[#165B35] bg-[#165B35]/10 px-4 py-2 rounded-full w-fit">
            <span>Showing {filteredProducts.length} curated items</span>
          </div>
        </div>

        {/* Category Quick Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={cn(
              "rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer border",
              selectedCategory === "all"
                ? "border-[#550000] bg-[#550000] text-white"
                : "border-[#eadfd7] bg-[#FFFDFB] text-[#3b2b2b] hover:border-[#550000]"
            )}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.slug)}
              className={cn(
                "rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer border",
                selectedCategory === cat.slug
                  ? "border-[#550000] bg-[#550000] text-white"
                  : "border-[#eadfd7] bg-[#FFFDFB] text-[#3b2b2b] hover:border-[#550000]"
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Left Filter Sidebar + Right Product Listing */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-24 rounded-2xl border border-[#eadfd7] bg-white p-5 shadow-sm">
            {renderFilterSidebar()}
          </div>
        </aside>

        {/* Right Product Area */}
        <div className="lg:col-span-9 space-y-6">
          {/* Search + Sort Bar */}
          <div className="flex flex-col gap-3 rounded-2xl border border-[#eadfd7] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8c7777]" />
              <Input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Filter within results (e.g. olive wood, nativity, brass)..."
                aria-label="Filter catalog products"
                className="pl-9"
              />
            </div>

            <div className="flex items-center gap-2.5">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setMobileFilterOpen(true)}
                className="lg:hidden"
              >
                <Filter className="h-4 w-4" />
                Filters
              </Button>

              <div className="flex items-center gap-2">
                <SlidersHorizontal className="hidden sm:block h-4 w-4 text-[#8c7777]" />
                <select
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(
                      e.target.value as
                        | "featured"
                        | "price-asc"
                        | "price-desc"
                        | "rating"
                        | "discount"
                    )
                  }
                  aria-label="Sort products"
                  className="h-10 rounded-lg border border-[#e5d8cf] bg-white px-3 text-sm font-medium text-[#1f1616] focus:border-[#550000] focus:outline-none cursor-pointer"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                  <option value="discount">Biggest Discount</option>
                </select>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="rounded-3xl border border-[#eadfd7] bg-white px-6 py-16 text-center">
              <h2 className="font-serif text-xl font-bold text-[#550000]">
                No matching products found
              </h2>
              <p className="mt-2 text-sm text-[#6b5656]">
                Try clearing your search or expanding your price filter.
              </p>
              <Button onClick={resetFilters} className="mt-5">
                Reset Filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <Sheet
        open={mobileFilterOpen}
        onOpenChange={setMobileFilterOpen}
        side="left"
        title="Filter Products"
      >
        <div className="p-5">{renderFilterSidebar()}</div>
      </Sheet>
    </div>
  );
}

export function CatalogClient() {
  const searchParams = useSearchParams();
  const categories = useMemo(() => getAllCategories(), []);

  const catParam = searchParams.get("category");
  const initialCategory: CategorySlug | "all" =
    catParam && categories.some((c) => c.slug === catParam)
      ? (catParam as CategorySlug)
      : "all";
  const initialSearch = searchParams.get("q") || "";
  const initialOffers = searchParams.get("offers") === "true";

  return (
    <CatalogInner
      key={`${initialCategory}-${initialSearch}-${initialOffers}`}
      initialCategory={initialCategory}
      initialSearch={initialSearch}
      initialOffers={initialOffers}
    />
  );
}
