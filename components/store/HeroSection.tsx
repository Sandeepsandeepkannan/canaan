import Link from "next/link";
import { ArrowRight, Gift, ShieldCheck, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InteractiveChristmasScene } from "@/components/store/InteractiveChristmasScene";
import { ChristmasCountdown } from "@/components/store/ChristmasCountdown";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#550000] text-white">
      {/* Subtle festive background tones */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#D4AF37]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/3 h-64 w-64 rounded-full bg-[#165B35]/20 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Content Column: Christmas Countdown & Festive CTA */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div
              style={{ animationDelay: "40ms" }}
              className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#D4AF37] backdrop-blur-sm"
            >
              <span>December 25, 2026 • Celebrate the Joy of Giving</span>
            </div>

            <div
              style={{ animationDelay: "120ms" }}
              className="animate-fade-up space-y-4"
            >
              <h1 className="font-serif text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                Christmas <span className="text-[#D4AF37]">Starts in</span>
              </h1>

              <ChristmasCountdown />
            </div>

            <p
              style={{ animationDelay: "210ms" }}
              className="animate-fade-up mx-auto max-w-xl text-base leading-relaxed text-white/90 sm:text-lg lg:mx-0"
            >
              Celebrate the season of giving with meaningful gifts and beautiful
              church essentials.
            </p>

            {/* Primary & Secondary CTA Buttons */}
            <div
              style={{ animationDelay: "290ms" }}
              className="animate-fade-up flex flex-col items-center justify-center gap-3.5 sm:flex-row lg:justify-start"
            >
              <Button
                asChild
                variant="gold"
                size="lg"
                className="w-full sm:w-auto px-7 shadow-lg"
              >
                <Link href="/offers">
                  <Gift className="h-4 w-4" />
                  Explore Christmas Offers
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto bg-[#165B35] text-white border border-[#D4AF37]/30 hover:bg-[#11482a] px-7 shadow-lg"
              >
                <Link href="/categories">
                  Shop Now
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            {/* Subtle Trust Strip */}
            <div
              style={{ animationDelay: "370ms" }}
              className="animate-fade-up grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-white/15 text-xs text-white/80"
            >
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <ShieldCheck className="h-4 w-4 text-[#D4AF37] shrink-0" />
                <span>Artisan &amp; Parish Grade</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <Truck className="h-4 w-4 text-[#D4AF37] shrink-0" />
                <span>Free Delivery ₹1,499+</span>
              </div>
              <div className="col-span-2 sm:col-span-1 flex items-center justify-center lg:justify-start gap-2">
                <span>Bulk Parish Pricing</span>
              </div>
            </div>
          </div>

          {/* Right Interactive Christmas Scene */}
          <div className="lg:col-span-6 animate-hero-art">
            <InteractiveChristmasScene />
          </div>
        </div>
      </div>

      {/* Subtle gold bottom border accent */}
      <div className="h-1 w-full bg-gradient-to-r from-[#550000] via-[#D4AF37] to-[#165B35]" />
    </section>
  );
}
