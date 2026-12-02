import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Lock,
  Quote,
  Star,
  Tag,
  Truck,
} from "lucide-react";
import { HeroSection } from "@/components/store/HeroSection";
import { MyCanaanMarquee } from "@/components/store/MyCanaanMarquee";
import { GoogleReviewsSlider } from "@/components/store/GoogleReviewsSlider";
import { CategoryCard } from "@/components/store/CategoryCard";
import { ProductCard } from "@/components/store/ProductCard";
import { NewsletterForm } from "@/components/store/NewsletterForm";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import {
  getAllCategories,
  getBestSellingProducts,
  getFeaturedCollections,
  getGoogleReviewPlaceholders,
  getMarqueeOfferSegments,
  getNewArrivalProducts,
  getTestimonials,
} from "@/lib/api-contract";

export default function HomePage() {
  const categories = getAllCategories();
  const bestSellers = getBestSellingProducts(8);
  const newArrivals = getNewArrivalProducts(4);
  const collections = getFeaturedCollections();
  const testimonials = getTestimonials();
  const marqueeSegments = getMarqueeOfferSegments();
  const googleReviews = getGoogleReviewPlaceholders();

  return (
    <div className="flex flex-col">
      {/* HERO SECTION */}
      <HeroSection />

      {/* CONTINUOUS MYCANAAN SLIDING MARQUEE */}
      <MyCanaanMarquee segments={marqueeSegments} />

      {/* 1. SHOP BY CATEGORIES */}
      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <ScrollReveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#165B35]">
                Curated Sacred Department
              </span>
              <h2 className="mt-1 font-serif text-2xl font-bold text-[#550000] sm:text-3xl">
                Shop by Categories
              </h2>
              <p className="mt-1 text-sm text-[#6b5656]">
                Browse authentic devotional essentials, sanctuary brassware, and
                Christmas keepsakes.
              </p>
            </div>
            <Link
              href="/categories"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#550000] hover:text-[#165B35] transition-colors"
            >
              View Full Catalog
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category, idx) => (
            <ScrollReveal key={category.id} delayMs={idx * 65} className="h-full">
              <CategoryCard category={category} />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 2. CHRISTMAS SPECIAL OFFERS */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-12 sm:px-6 lg:px-8 lg:pb-16">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/40 bg-gradient-to-br from-[#550000] via-[#4a0000] to-[#320000] text-white shadow-xl transition-shadow duration-300 hover:shadow-2xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#D4AF37]/15 blur-3xl"
            />
            <div className="grid grid-cols-1 items-center gap-8 p-6 sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="festive" className="px-3 py-1 text-xs">
                    Christmas Special Offers
                  </Badge>
                  <Badge variant="goldSolid" className="px-3 py-1 text-xs">
                    UP TO 29% OFF
                  </Badge>
                  <Badge
                    variant="outline"
                    className="border-[#D4AF37]/50 bg-white/10 text-[#D4AF37] px-3 py-1 text-xs"
                  >
                    EXTRA 10% CODE: JOY2026
                  </Badge>
                </div>

                <h2 className="font-serif text-2xl font-bold leading-tight sm:text-4xl">
                  Festive Blessings on Nativity Cribs, Advent Wreaths &amp; Gift
                  Hampers
                </h2>

                <p className="max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
                  Prepare your home and parish for the sacred season. Enjoy
                  special holiday markdowns on heirloom Nativity sets, pure
                  beeswax altar candles, and velvet-boxed religious gifts.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Button asChild variant="gold" size="lg">
                    <Link href="/offers">
                      Shop Offers
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <div className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-medium text-white/90">
                    <Tag className="h-4 w-4 text-[#D4AF37]" />
                    <span>Free Gift Card Included on All Festive Orders</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-2 gap-3">
                <Link
                  href="/products/royal-12-piece-christmas-nativity-crib-set"
                  className="group relative overflow-hidden rounded-2xl border border-[#D4AF37]/30 bg-white/10 p-3 hover:-translate-y-1 hover:bg-white/15 transition-all duration-300"
                >
                  <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#FFFDFB]">
                    <Image
                      src="/images/prod-nativity-set.jpg"
                      alt="Christmas Nativity Set"
                      fill
                      sizes="(max-width: 1024px) 45vw, 20vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-2 top-2 rounded-full bg-[#165B35] px-2 py-0.5 text-[10px] font-bold text-white">
                      29% OFF
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs font-semibold text-white line-clamp-1">
                    12-Piece Nativity Crib
                  </p>
                  <p className="text-xs font-bold text-[#D4AF37]">₹3,499</p>
                </Link>

                <Link
                  href="/products/antique-brass-advent-candle-wreath-set"
                  className="group relative overflow-hidden rounded-2xl border border-[#D4AF37]/30 bg-white/10 p-3 hover:-translate-y-1 hover:bg-white/15 transition-all duration-300"
                >
                  <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#FFFDFB]">
                    <Image
                      src="/images/prod-advent-wreath.jpg"
                      alt="Antique Brass Advent Wreath"
                      fill
                      sizes="(max-width: 1024px) 45vw, 20vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-2 top-2 rounded-full bg-[#165B35] px-2 py-0.5 text-[10px] font-bold text-white">
                      27% OFF
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs font-semibold text-white line-clamp-1">
                    Brass Advent Wreath
                  </p>
                  <p className="text-xs font-bold text-[#D4AF37]">₹1,599</p>
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 3. BEST SELLING PRODUCTS */}
      <section className="bg-white/70 border-y border-[#efe4dc] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#550000]">
                  Trusted by Families &amp; Parishes
                </span>
                <h2 className="mt-1 font-serif text-2xl font-bold text-[#550000] sm:text-3xl">
                  Best Selling Products
                </h2>
                <p className="mt-1 text-sm text-[#6b5656]">
                  Most loved rosaries, crucifixes, altar candles, and Christmas
                  gifts across India.
                </p>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link href="/categories">
                  Browse All Products
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {bestSellers.map((product, idx) => (
              <ScrollReveal key={product.id} delayMs={(idx % 4) * 70} className="h-full">
                <ProductCard product={product} className="h-full" />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. NEW ARRIVALS */}
      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <ScrollReveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#165B35]">
                Fresh From Our Artisans
              </span>
              <h2 className="mt-1 font-serif text-2xl font-bold text-[#550000] sm:text-3xl">
                New Arrivals
              </h2>
              <p className="mt-1 text-sm text-[#6b5656]">
                Newly crafted statues, keepsake pearl rosaries, and sacristy
                editions for the festive season.
              </p>
            </div>
            <Link
              href="/categories?sort=featured"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#550000] hover:text-[#165B35] transition-colors"
            >
              See All New Arrivals
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {newArrivals.map((product, idx) => (
            <ScrollReveal key={product.id} delayMs={idx * 75} className="h-full">
              <ProductCard product={product} className="h-full" />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 5. WHOLESALE SHOPPING */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-12 sm:px-6 lg:px-8 lg:pb-16">
        <ScrollReveal>
          <div className="overflow-hidden rounded-3xl border border-[#eadfd7] bg-white shadow-[0_12px_32px_-12px_rgba(85,0,0,0.1)] transition-shadow duration-300 hover:shadow-[0_18px_40px_-14px_rgba(85,0,0,0.16)]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
                <div className="inline-flex w-fit items-center gap-2 rounded-full bg-[#f8f1eb] px-3.5 py-1 text-xs font-bold text-[#550000]">
                  <Building2 className="h-3.5 w-3.5 text-[#165B35]" />
                  <span>Wholesale &amp; Parish Supply Program</span>
                </div>

                <h2 className="mt-4 font-serif text-2xl font-bold text-[#550000] sm:text-3xl lg:text-4xl">
                  Bulk Ordering for Churches, Convents, Schools &amp; Gift
                  Stores
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-[#6b5656] sm:text-base">
                  Equip your parish or Christmas charity drive with direct
                  manufacturer pricing. Enjoy tiered bulk discounts up to 25%,
                  custom parish gift-box branding, and full GST-compliant
                  invoicing.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 text-sm text-[#1f1616]">
                  {[
                    "Save 15% – 25% on bulk cartons",
                    "Dedicated Parish Account Manager",
                    "100% GST Input Tax Credit Invoices",
                    "Priority Pan-India Insured Freight",
                  ].map((point) => (
                    <div key={point} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#165B35]" />
                      <span className="font-medium">{point}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Button asChild size="lg">
                    <Link href="/contact?enquiry=wholesale">
                      Bulk Order Enquiry
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link href="/categories?category=church-accessories">
                      View Parish Supplies
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#550000] p-6 sm:p-10 text-white flex flex-col justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
                    Wholesale Savings Tiers
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-bold">
                    Transparent Bulk Pricing
                  </h3>
                </div>

                <div className="my-6 space-y-3">
                  {[
                    {
                      tier: "10 – 24 Units",
                      badge: "15% OFF",
                      desc: "Ideal for choir groups & prayer fellowships",
                    },
                    {
                      tier: "25 – 99 Units",
                      badge: "20% OFF",
                      desc: "Perfect for parishes, schools & First Communion batches",
                    },
                    {
                      tier: "100+ Units",
                      badge: "25% OFF",
                      desc: "Diocesan events, retail bookstalls & corporate hampers",
                    },
                  ].map((row) => (
                    <div
                      key={row.tier}
                      className="rounded-xl border border-white/15 bg-white/10 p-3.5 transition-colors duration-200 hover:bg-white/15"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-sm">{row.tier}</span>
                        <span className="rounded-full bg-[#D4AF37] px-2.5 py-0.5 text-xs font-bold text-[#2a0a0a]">
                          {row.badge}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-white/80">{row.desc}</p>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-white/75">
                  Use code{" "}
                  <span className="font-mono font-bold text-[#D4AF37]">
                    PARISH15
                  </span>{" "}
                  online or submit an enquiry for custom wholesale quotes.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 6. FEATURED COLLECTIONS */}
      <section className="bg-[#f8f1eb]/70 border-y border-[#eadfd7] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-[#165B35]">
                Curated For Every Occasion
              </span>
              <h2 className="mt-1 font-serif text-2xl font-bold text-[#550000] sm:text-3xl">
                Featured Collections
              </h2>
              <p className="mt-2 text-sm text-[#6b5656]">
                Explore handpicked collections uniting traditional craftsmanship
                with reverent beauty.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {collections.map((col, idx) => (
              <ScrollReveal key={col.id} delayMs={idx * 75} className="h-full">
                <Link
                  href={col.href}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#eadfd7] bg-white transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-lg"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FFFDFB]">
                    <Image
                      src={col.image}
                      alt={col.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <span className="absolute bottom-3 left-3 rounded-full bg-[#550000]/90 px-3 py-1 text-[11px] font-semibold text-[#D4AF37] backdrop-blur-sm">
                      {col.itemCountLabel}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#165B35]">
                        {col.subtitle}
                      </p>
                      <h3 className="mt-1 font-serif text-lg font-bold text-[#1f1616] group-hover:text-[#550000] transition-colors">
                        {col.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#6b5656]">
                        {col.description}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#550000] group-hover:gap-2.5 transition-all">
                      Explore Collection <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WHY SHOP WITH US? */}
      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#550000]">
              The mycanon.in Promise
            </span>
            <h2 className="mt-1 font-serif text-2xl font-bold text-[#550000] sm:text-3xl">
              Why Shop With Us?
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Award,
              title: "Quality Products",
              desc: "Every rosary, brass thurible, and porcelain statue is inspected for devotional beauty and lasting durability.",
              accent: "bg-[#550000] text-[#D4AF37]",
            },
            {
              icon: Lock,
              title: "Secure Payments",
              desc: "256-bit encrypted checkout supporting UPI, RuPay, Visa, Mastercard, NetBanking, and Cash on Delivery.",
              accent: "bg-[#165B35] text-white",
            },
            {
              icon: Truck,
              title: "Reliable Delivery",
              desc: "Shockproof multi-layer packaging with tracked pan-India shipping—free on orders above ₹1,499.",
              accent: "bg-[#550000] text-[#D4AF37]",
            },
            {
              icon: Tag,
              title: "Wholesale Pricing",
              desc: "Direct artisan and foundry sourcing enables special bulk rates and GST invoices for parishes & institutions.",
              accent: "bg-[#D4AF37] text-[#2a0a0a]",
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.title} delayMs={idx * 70} className="h-full">
                <div className="h-full rounded-2xl border border-[#eadfd7] bg-white p-6 text-center shadow-[0_4px_16px_-6px_rgba(85,0,0,0.06)] hover:-translate-y-1 hover:border-[#550000]/30 hover:shadow-md transition-all duration-300">
                  <div
                    className={`mx-auto flex h-12 w-12 items-center justify-center rounded-xl ${item.accent} shadow-sm`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-bold text-[#1f1616]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6b5656]">
                    {item.desc}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* 8. CUSTOMER TESTIMONIALS */}
      <section className="bg-white border-y border-[#eadfd7] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-10">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#165B35]">
                  Parish &amp; Family Stories
                </span>
                <h2 className="mt-1 font-serif text-2xl font-bold text-[#550000] sm:text-3xl">
                  Customer Testimonials
                </h2>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-[#f8f1eb] px-4 py-2 text-xs font-semibold text-[#550000]">
                <Star className="h-4 w-4 fill-[#D4AF37] text-[#D4AF37]" />
                <span>4.9 / 5 Average Rating across 1,400+ Orders</span>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((t, idx) => (
              <ScrollReveal key={t.id} delayMs={idx * 70} className="h-full">
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[#eadfd7] bg-[#FFFDFB] p-5 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-300">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-0.5 text-[#D4AF37]">
                        {Array.from({ length: t.rating }).map((_, starIdx) => (
                          <Star key={starIdx} className="h-3.5 w-3.5 fill-current" />
                        ))}
                      </div>
                      <Quote className="h-5 w-5 text-[#550000]/20" />
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#3b2b2b]">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-5 border-t border-[#eadfd7] pt-3">
                    <p className="text-sm font-bold text-[#550000]">{t.name}</p>
                    <p className="text-xs text-[#6b5656]">
                      {t.role} • {t.location}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Continuous Horizontal Google Reviews Slider */}
          <ScrollReveal delayMs={120} className="mt-10 pt-8 border-t border-[#efe4dc]">
            <GoogleReviewsSlider reviews={googleReviews} />
          </ScrollReveal>
        </div>
      </section>

      {/* 9. NEWSLETTER SUBSCRIPTION */}
      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <ScrollReveal>
          <div className="rounded-3xl border border-[#eadfd7] bg-gradient-to-br from-[#f8f1eb] via-[#FFFDFB] to-[#f4e8de] px-6 py-10 text-center sm:px-12 sm:py-14 shadow-sm">
            <div className="mx-auto max-w-2xl space-y-4">
              <Badge variant="gold" className="px-3.5 py-1">
                Christmas &amp; Feast Day Updates
              </Badge>
              <h2 className="font-serif text-2xl font-bold text-[#550000] sm:text-3xl">
                Join the mycanon.in Parish &amp; Family Circle
              </h2>
              <p className="text-sm text-[#6b5656] sm:text-base">
                Subscribe for early access to Nativity releases, Advent candle
                sets, wholesale parish catalogues, and an instant 5% welcome
                code.
              </p>
              <div className="pt-2">
                <NewsletterForm />
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
