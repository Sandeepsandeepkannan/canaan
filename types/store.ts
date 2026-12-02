export type CategorySlug =
  | "rosaries"
  | "crucifixes"
  | "statues"
  | "candles"
  | "church-accessories"
  | "religious-gifts";

export interface Category {
  id: string;
  slug: CategorySlug;
  name: string;
  tagline: string;
  description: string;
  image: string;
  itemCount: number;
  featuredBadge?: string;
}

export interface ProductVariant {
  id: string;
  label: string;
  priceDelta?: number;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  shortDescription: string;
  description: string;
  category: CategorySlug;
  categoryLabel: string;
  price: number; // INR
  originalPrice: number; // INR
  discountPercent: number;
  rating: number;
  reviewCount: number;
  image: string;
  gallery: string[];
  badge?: "Best Seller" | "New Arrival" | "Christmas Special" | "Artisan Craft" | "Bulk Value";
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isChristmasOffer?: boolean;
  inStock: boolean;
  stockCount: number;
  variants?: ProductVariant[];
  specs: ProductSpec[];
  wholesaleMinQty: number;
  wholesaleDiscountPercent: number;
  tags: string[];
}

export interface CollectionItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  href: string;
  image: string;
  accent: "maroon" | "green" | "gold";
  itemCountLabel: string;
}

export interface OfferBanner {
  id: string;
  title: string;
  subtitle: string;
  code: string;
  discountLabel: string;
  minOrder: number;
  href: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  quote: string;
  productPurchased: string;
}

export interface CartItem {
  productId: string;
  variantLabel?: string;
  quantity: number;
}

export interface OrderSummary {
  orderNumber: string;
  placedAt: string;
  customerName: string;
  email: string;
  total: number;
  paymentMethod: string;
  itemsCount: number;
}
