import type { Testimonial } from "@/types/store";

export interface GoogleReviewPlaceholder {
  id: string;
  reviewerLabel: string;
  locationLabel: string;
  rating: number;
  dateLabel: string;
  reviewText: string;
  isPlaceholder: true;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Fr. Thomas Kurian",
    role: "Parish Priest",
    location: "Kottayam, Kerala",
    rating: 5,
    quote:
      "We ordered 60 olive wood rosaries and a brass thurible set for our parish Christmas vigil. The craftsmanship exceeded expectations and the GST invoice made our parish accounting effortless.",
    productPurchased: "Ornate Solid Brass Church Thurible & Pack of 10 Rosaries",
  },
  {
    id: "test-2",
    name: "Maria D'Souza",
    role: "Verified Home Buyer",
    location: "Bandra, Mumbai",
    rating: 5,
    quote:
      "The 12-piece Nativity crib set arrived double-cushioned with zero damage. The gold-leaf detailing on the robes looks radiant under our Christmas tree.",
    productPurchased: "Royal 12-Piece Christmas Nativity Crib Set",
  },
  {
    id: "test-3",
    name: "Sr. Celine Joseph",
    role: "Convent & School Coordinator",
    location: "Bengaluru, Karnataka",
    rating: 5,
    quote:
      "mycanon.in has become our go-to supplier for pure beeswax altar candles and staff Christmas gift hampers. Reliable dispatch and very polite support.",
    productPurchased: "100% Pure Beeswax Altar Pillar Candles & Velvet Hampers",
  },
  {
    id: "test-4",
    name: "Arun & Rebecca Mathew",
    role: "Verified Gift Buyers",
    location: "Chennai, Tamil Nadu",
    rating: 5,
    quote:
      "Ordered the Rosewood Wall Crucifix and Bohemian Crystal Rosary for my parents' anniversary. The maroon velvet presentation felt truly special.",
    productPurchased: "Indian Rosewood Crucifix & Bohemian Crystal Rosary",
  },
];

/**
 * Placeholder Google Reviews data for UI layout & slider integration.
 * Replace with live Google Business Profile / Places API reviews before launch.
 */
export const GOOGLE_REVIEW_PLACEHOLDERS: GoogleReviewPlaceholder[] = [
  {
    id: "gr-1",
    reviewerLabel: "Sample Reviewer #1 (Placeholder)",
    locationLabel: "Ernakulam, Kerala",
    rating: 5,
    dateLabel: "Sample Google Review",
    reviewText:
      "Placeholder review: Beautiful packaging on the Nativity crib set and pure beeswax altar candles. Dispatched quickly with careful cushioning.",
    isPlaceholder: true,
  },
  {
    id: "gr-2",
    reviewerLabel: "Sample Parish Buyer #2 (Placeholder)",
    locationLabel: "Thrissur, Kerala",
    rating: 5,
    dateLabel: "Sample Google Review",
    reviewText:
      "Placeholder review: Ordered bulk olive wood rosaries and a brass thurible for Christmas liturgy. Smooth GST billing and attentive support.",
    isPlaceholder: true,
  },
  {
    id: "gr-3",
    reviewerLabel: "Sample Family Buyer #3 (Placeholder)",
    locationLabel: "Mumbai, Maharashtra",
    rating: 5,
    dateLabel: "Sample Google Review",
    reviewText:
      "Placeholder review: The velvet Christmas gift hamper looked refined and ready to present. Will order again for First Communion gifts.",
    isPlaceholder: true,
  },
  {
    id: "gr-4",
    reviewerLabel: "Sample Reviewer #4 (Placeholder)",
    locationLabel: "Bengaluru, Karnataka",
    rating: 5,
    dateLabel: "Sample Google Review",
    reviewText:
      "Placeholder review: Solid rosewood wall crucifix has lovely brass detailing and arrived well ahead of our house blessing.",
    isPlaceholder: true,
  },
  {
    id: "gr-5",
    reviewerLabel: "Sample Convent Buyer #5 (Placeholder)",
    locationLabel: "Chennai, Tamil Nadu",
    rating: 5,
    dateLabel: "Sample Google Review",
    reviewText:
      "Placeholder review: Reliable pan-India delivery and clean-burning altar pillar candles with zero smoke during evening adoration.",
    isPlaceholder: true,
  },
];
