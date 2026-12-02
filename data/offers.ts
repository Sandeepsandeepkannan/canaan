import type { CollectionItem, OfferBanner } from "@/types/store";

export interface MarqueeSegment {
  id: string;
  brand: string;
  offerText: string;
  href?: string;
}

export const MARQUEE_OFFER_SEGMENTS: MarqueeSegment[] = [
  {
    id: "mq-1",
    brand: "MYCANAAN",
    offerText: "CHRISTMAS SPECIAL OFFERS",
    href: "/offers",
  },
  {
    id: "mq-2",
    brand: "UP TO 30% OFF",
    offerText: "SHOP NOW",
    href: "/offers",
  },
  {
    id: "mq-3",
    brand: "MYCANAAN",
    offerText: "FREE SHIPPING ON SELECTED PRODUCTS",
    href: "/categories",
  },
  {
    id: "mq-4",
    brand: "MYCANAAN",
    offerText: "EXTRA 10% OFF WITH CODE JOY2026",
    href: "/offers",
  },
];

export const PROMO_CODES: Record<
  string,
  { code: string; percent: number; minOrder: number; label: string }
> = {
  JOY2026: {
    code: "JOY2026",
    percent: 10,
    minOrder: 999,
    label: "Extra 10% OFF Christmas Orders above ₹999",
  },
  PARISH15: {
    code: "PARISH15",
    percent: 15,
    minOrder: 4999,
    label: "15% OFF Bulk & Parish Orders above ₹4,999",
  },
  GRACE5: {
    code: "GRACE5",
    percent: 5,
    minOrder: 0,
    label: "5% Welcome Blessing Discount",
  },
};

export const CHRISTMAS_OFFER_BANNERS: OfferBanner[] = [
  {
    id: "offer-1",
    title: "Christmas Nativity & Advent Wreath Savings",
    subtitle:
      "Save up to 29% on handcrafted Nativity crib sets and antique brass Advent wreaths.",
    code: "JOY2026",
    discountLabel: "UP TO 29% OFF",
    minOrder: 999,
    href: "/categories?category=statues",
  },
  {
    id: "offer-2",
    title: "Parish & Choir Bulk Festive Pack",
    subtitle:
      "Extra 15% off institutional & parish bulk orders above ₹4,999 with GST billing.",
    code: "PARISH15",
    discountLabel: "EXTRA 15% OFF",
    minOrder: 4999,
    href: "/contact?enquiry=wholesale",
  },
  {
    id: "offer-3",
    title: "Sacred Gift Hampers & Velvet Rosaries",
    subtitle:
      "Complimentary Christmas blessing card + free pan-India shipping above ₹1,499.",
    code: "GRACE5",
    discountLabel: "FREE SHIPPING",
    minOrder: 1499,
    href: "/categories?category=religious-gifts",
  },
];

export const FEATURED_COLLECTIONS: CollectionItem[] = [
  {
    id: "col-1",
    title: "Christmas Nativity & Advent",
    subtitle: "Festive 2026",
    description:
      "Heirloom manger crib sets, Advent candle rings, and festive altar luminaries.",
    href: "/categories?category=statues",
    image: "/images/prod-nativity-set.jpg",
    accent: "green",
    itemCountLabel: "18 Seasonal Pieces",
  },
  {
    id: "col-2",
    title: "Sanctuary & Sacristy Brassware",
    subtitle: "Parish Essentials",
    description:
      "Solid brass thuribles, incense boats, altar candlesticks, and frankincense.",
    href: "/categories?category=church-accessories",
    image: "/images/prod-brass-thurible.jpg",
    accent: "maroon",
    itemCountLabel: "24 Liturgical Items",
  },
  {
    id: "col-3",
    title: "Heirloom Rosaries & Keepsakes",
    subtitle: "Artisan Craft",
    description:
      "Olive wood, freshwater pearl, and Bohemian crystal rosaries in velvet cases.",
    href: "/categories?category=rosaries",
    image: "/images/prod-crystal-rosary.jpg",
    accent: "gold",
    itemCountLabel: "30+ Hand-Strung Designs",
  },
  {
    id: "col-4",
    title: "Velvet Christmas Gift Hampers",
    subtitle: "Ready to Gift",
    description:
      "Thoughtfully boxed prayer books, beeswax candles, rosaries, and blessing crosses.",
    href: "/categories?category=religious-gifts",
    image: "/images/cat-religious-gifts.jpg",
    accent: "maroon",
    itemCountLabel: "12 Curated Boxes",
  },
];
