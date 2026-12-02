import type { Category } from "@/types/store";

export const CATEGORIES: Category[] = [
  {
    id: "cat-1",
    slug: "rosaries",
    name: "Rosaries",
    tagline: "Olive Wood, Pearl & Bohemian Crystal",
    description:
      "Hand-strung five-decade rosaries, pocket chaplets, and wedding keepsake rosaries crafted with sacred artistry.",
    image: "/images/cat-rosaries.jpg",
    itemCount: 38,
    featuredBadge: "Most Popular",
  },
  {
    id: "cat-2",
    slug: "crucifixes",
    name: "Crucifixes",
    tagline: "Rosewood, Solid Brass & Olive Crosses",
    description:
      "Wall crucifixes, standing altar crosses, and liturgical processional crosses finished in antique brass and teak.",
    image: "/images/cat-crucifixes.jpg",
    itemCount: 29,
  },
  {
    id: "cat-3",
    slug: "statues",
    name: "Statues",
    tagline: "Nativity Sets, Mary & Sacred Heart",
    description:
      "Hand-painted porcelain, alabaster-finish, and resin statues for home prayer corners, grottos, and sanctuaries.",
    image: "/images/cat-statues.jpg",
    itemCount: 44,
    featuredBadge: "Christmas Cribs",
  },
  {
    id: "cat-4",
    slug: "candles",
    name: "Candles",
    tagline: "Beeswax Altar & Advent Wreath Sets",
    description:
      "Long-burning 100% pure beeswax altar pillars, Advent taper sets, and smokeless sanctuary vigil candles.",
    image: "/images/cat-candles.jpg",
    itemCount: 24,
  },
  {
    id: "cat-5",
    slug: "church-accessories",
    name: "Church Accessories",
    tagline: "Chalices, Thuribles & Altar Linens",
    description:
      "Liturgical brassware, incense censers, altar cloths, ciboria, and parish sacramental essentials.",
    image: "/images/cat-church-accessories.jpg",
    itemCount: 52,
    featuredBadge: "Parish Supply",
  },
  {
    id: "cat-6",
    slug: "religious-gifts",
    name: "Religious Gifts",
    tagline: "Festive Hampers, Bibles & Keepsakes",
    description:
      "Velvet-lined Christmas gift hampers, gilded prayer books, First Communion sets, and housewarming blessings.",
    image: "/images/cat-religious-gifts.jpg",
    itemCount: 35,
    featuredBadge: "Gift Ready",
  },
];
