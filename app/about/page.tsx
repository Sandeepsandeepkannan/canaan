import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  HeartHandshake,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the story, craftsmanship, and parish heritage behind mycanon.in — India's church products and religious goods store.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Banner */}
      <section className="bg-[#550000] text-white border-b-4 border-[#D4AF37]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="max-w-3xl space-y-4">
            <Badge variant="goldSolid" className="px-3.5 py-1 text-xs">
              Our Heritage &amp; Calling
            </Badge>
            <h1 className="font-serif text-3xl font-bold sm:text-5xl">
              Crafted with Reverence for{" "}
              <span className="text-[#D4AF37]">Homes &amp; Parishes</span>
            </h1>
            <p className="text-base leading-relaxed text-white/85">
              mycanon.in connects traditional Indian woodcarvers, liturgical
              brassware foundries, and beeswax candlemakers directly with
              families, churches, convents, and Christian institutions nationwide.
            </p>
          </div>
        </div>
      </section>

      {/* Story + Visual */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#165B35]">
              Since 2016 • Ernakulam &amp; Pan-India
            </span>
            <h2 className="font-serif text-2xl font-bold text-[#550000] sm:text-3xl">
              Bringing Sacred Beauty Into Every Prayer Corner
            </h2>
            <p className="text-sm leading-relaxed text-[#3b2b2b] sm:text-base">
              What began as a small family-run sacristy supply house in Kochi has
              grown into India&apos;s curated digital storefront for authentic
              church goods and meaningful religious gifts.
            </p>
            <p className="text-sm leading-relaxed text-[#3b2b2b] sm:text-base">
              Whether it is a single olive wood rosary for a child&apos;s First
              Communion, a 12-piece Nativity crib set for Christmas Eve, or a
              wholesale shipment of solid brass thuribles and beeswax altar
              candles for a cathedral parish—we inspect every piece personally
              before dispatch.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-3">
              {[
                { value: "450+", label: "Parishes Served" },
                { value: "18,000+", label: "Orders Delivered" },
                { value: "100%", label: "Breakage Insured" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-[#eadfd7] bg-white p-4 text-center"
                >
                  <p className="font-serif text-2xl font-bold text-[#550000]">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-xs text-[#6b5656]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-[#eadfd7] bg-white shadow-sm">
              <Image
                src="/images/cat-statues.jpg"
                alt="Hand-painted Madonna and Child porcelain statue"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-[#eadfd7] bg-white shadow-sm mt-6">
              <Image
                src="/images/prod-brass-thurible.jpg"
                alt="Solid brass church thurible and incense boat"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="bg-white border-y border-[#eadfd7] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-serif text-2xl font-bold text-[#550000] sm:text-3xl">
              Our Standards of Craft &amp; Care
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: Award,
                title: "Authentic Materials",
                desc: "We use seasoned Indian rosewood, pure filtered beeswax, heavy-gauge brass, and genuine olive wood—never flimsy shortcuts.",
              },
              {
                icon: HeartHandshake,
                title: "Artisan Fair Trade",
                desc: "We partner directly with family workshops across Kerala, Tamil Nadu, and Uttar Pradesh to sustain sacred craft traditions.",
              },
              {
                icon: Building2,
                title: "Dedicated Parish Support",
                desc: "Institutional GST invoices, bulk carton pricing, and priority Christmas & Easter dispatch for churches and schools.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#eadfd7] bg-[#FFFDFB] p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#550000] text-[#D4AF37]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-bold text-[#1f1616]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6b5656]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Policies Anchor Section */}
      <section
        id="policies"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
      >
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#165B35]">
            Transparency &amp; Assurance
          </span>
          <h2 className="mt-1 font-serif text-2xl font-bold text-[#550000] sm:text-3xl">
            Store Policies
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-[#eadfd7] bg-white p-6 space-y-2">
            <div className="flex items-center gap-2 text-[#550000] font-bold">
              <Truck className="h-5 w-5 text-[#165B35]" />
              <h3>Pan-India Shipping Policy</h3>
            </div>
            <p className="text-sm leading-relaxed text-[#6b5656]">
              Orders ship within 24–48 business hours from our Ernakulam hub.
              Free delivery applies on all retail orders above ₹1,499; standard
              delivery across India takes 3–6 working days.
            </p>
          </div>

          <div className="rounded-2xl border border-[#eadfd7] bg-white p-6 space-y-2">
            <div className="flex items-center gap-2 text-[#550000] font-bold">
              <ShieldCheck className="h-5 w-5 text-[#550000]" />
              <h3>Damage Replacement &amp; Returns</h3>
            </div>
            <p className="text-sm leading-relaxed text-[#6b5656]">
              Statues and fragile items are double-foam cushioned. In the rare
              event of transit damage, share a photo within 48 hours of delivery
              for an immediate free replacement.
            </p>
          </div>

          <div className="rounded-2xl border border-[#eadfd7] bg-white p-6 space-y-2">
            <div className="flex items-center gap-2 text-[#550000] font-bold">
              <h3>Privacy &amp; GST Terms</h3>
            </div>
            <p className="text-sm leading-relaxed text-[#6b5656]">
              Customer details are used strictly for order fulfillment and parish
              communication. All institutional orders include 100% GST-compliant
              tax invoices.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-[#550000] p-6 sm:p-8 text-white">
          <div>
            <h3 className="font-serif text-xl font-bold text-[#D4AF37]">
              Ready to browse our Christmas &amp; Parish collections?
            </h3>
            <p className="mt-1 text-sm text-white/85">
              Explore handcrafted rosaries, Nativity cribs, and bulk parish packs.
            </p>
          </div>
          <div className="flex gap-3">
            <Button asChild variant="gold">
              <Link href="/categories">
                Shop Catalog <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              className="bg-white/15 text-white hover:bg-white/25"
            >
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
