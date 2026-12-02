import Link from "next/link";
import { Truck } from "lucide-react";

export function AnnouncementBar() {
  return (
    <div className="bg-[#550000] text-white border-b border-[#D4AF37]/30">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-xs sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 font-medium">
          <span>
            <strong className="text-[#D4AF37]">Christmas Blessings Sale:</strong>{" "}
            Up to 28% OFF Nativity Sets, Rosaries &amp; Gifts • Extra 10% OFF with code{" "}
            <span className="rounded bg-white/15 px-1.5 py-0.5 font-mono text-[11px] font-bold text-[#D4AF37]">
              JOY2026
            </span>
          </span>
        </div>
        <div className="hidden md:flex items-center gap-4 text-white/90">
          <span className="inline-flex items-center gap-1.5">
            <Truck className="h-3.5 w-3.5 text-[#D4AF37]" />
            Free Pan-India Delivery above ₹1,499
          </span>
          <Link
            href="/offers"
            className="font-semibold text-[#D4AF37] underline underline-offset-4 hover:text-white transition-colors"
          >
            Shop Offers →
          </Link>
        </div>
      </div>
    </div>
  );
}
