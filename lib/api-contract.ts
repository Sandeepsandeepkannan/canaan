/**
 * Backend-ready Repository / Service Contract Layer for mycanon.in
 * ----------------------------------------------------------------
 * Currently backed by static catalog data in `/data/*`.
 * When connecting a database (PostgreSQL / Prisma / Supabase) or an Admin Panel,
 * swap the internal implementation of these functions to fetch from REST/GraphQL/DB
 * without changing any page or UI component signatures.
 */

import { CATEGORIES } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import {
  FEATURED_COLLECTIONS,
  CHRISTMAS_OFFER_BANNERS,
  MARQUEE_OFFER_SEGMENTS,
  type MarqueeSegment,
} from "@/data/offers";
import {
  TESTIMONIALS,
  GOOGLE_REVIEW_PLACEHOLDERS,
  type GoogleReviewPlaceholder,
} from "@/data/testimonials";
import type {
  Category,
  CategorySlug,
  CollectionItem,
  OfferBanner,
  Product,
  Testimonial,
} from "@/types/store";

export interface ProductQueryOptions {
  category?: CategorySlug | "all";
  search?: string;
  onlyOffers?: boolean;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  sortBy?: "featured" | "price-asc" | "price-desc" | "rating" | "discount";
}

export function getAllCategories(): Category[] {
  return CATEGORIES;
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getAllProducts(): Product[] {
  return PRODUCTS;
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getBestSellingProducts(limit = 8): Product[] {
  return PRODUCTS.filter((p) => p.isBestSeller).slice(0, limit);
}

export function getNewArrivalProducts(limit = 4): Product[] {
  return PRODUCTS.filter((p) => p.isNewArrival).slice(0, limit);
}

export function getChristmasOfferProducts(): Product[] {
  return PRODUCTS.filter((p) => p.isChristmasOffer || p.discountPercent >= 25);
}

export const getChristmasOffers = getChristmasOfferProducts;

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  );
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit);
  const others = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category !== product.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function queryProducts(options: ProductQueryOptions = {}): Product[] {
  const {
    category = "all",
    search = "",
    onlyOffers = false,
    minPrice,
    maxPrice,
    minRating,
    sortBy = "featured",
  } = options;

  let list = [...PRODUCTS];

  if (category !== "all") {
    list = list.filter((p) => p.category === category);
  }

  if (onlyOffers) {
    list = list.filter((p) => p.isChristmasOffer || p.discountPercent >= 25);
  }

  if (search.trim()) {
    const q = search.trim().toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }

  if (typeof minPrice === "number") {
    list = list.filter((p) => p.price >= minPrice);
  }

  if (typeof maxPrice === "number") {
    list = list.filter((p) => p.price <= maxPrice);
  }

  if (typeof minRating === "number" && minRating > 0) {
    list = list.filter((p) => p.rating >= minRating);
  }

  switch (sortBy) {
    case "price-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      list.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
      break;
    case "discount":
      list.sort((a, b) => b.discountPercent - a.discountPercent);
      break;
    default:
      list.sort((a, b) => {
        const aScore = (a.isBestSeller ? 2 : 0) + (a.isChristmasOffer ? 1 : 0);
        const bScore = (b.isBestSeller ? 2 : 0) + (b.isChristmasOffer ? 1 : 0);
        return bScore - aScore;
      });
  }

  return list;
}

export function getFeaturedCollections(): CollectionItem[] {
  return FEATURED_COLLECTIONS;
}

export function getOfferBanners(): OfferBanner[] {
  return CHRISTMAS_OFFER_BANNERS;
}

export function getTestimonials(): Testimonial[] {
  return TESTIMONIALS;
}

export function getMarqueeOfferSegments(): MarqueeSegment[] {
  return MARQUEE_OFFER_SEGMENTS;
}

export function getGoogleReviewPlaceholders(): GoogleReviewPlaceholder[] {
  return GOOGLE_REVIEW_PLACEHOLDERS;
}
