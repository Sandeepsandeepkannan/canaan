import Link from "next/link";
import {
  MARQUEE_OFFER_SEGMENTS,
  type MarqueeSegment,
} from "@/data/offers";

function MarqueeTrack({
  segments,
  hidden = false,
}: {
  segments: MarqueeSegment[];
  hidden?: boolean;
}) {
  return (
    <div
      aria-hidden={hidden}
      className="flex shrink-0 items-center animate-marquee-rtl"
    >
      {segments.map((seg) => (
        <div
          key={`${seg.id}-${hidden ? "dup" : "orig"}`}
          className="flex shrink-0 items-center gap-6 sm:gap-9 pr-6 sm:pr-9"
        >
          {/* Prominent Brand / Highlight Wordmark */}
          <span className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-[0.16em] text-[#550000]/22 select-none whitespace-nowrap">
            {seg.brand}
          </span>

          {/* Gold Circular Separator */}
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-[#D4AF37] shrink-0"
          />

          {/* Readable Promotional Offer Text */}
          {seg.href ? (
            <Link
              href={seg.href}
              tabIndex={hidden ? -1 : undefined}
              className="rounded-full border border-[#550000]/15 bg-[#FFFDFB] px-3.5 py-1 text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#550000] hover:border-[#165B35] hover:bg-[#165B35] hover:text-white transition-colors whitespace-nowrap"
            >
              {seg.offerText}
            </Link>
          ) : (
            <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#165B35] whitespace-nowrap">
              {seg.offerText}
            </span>
          )}

          {/* Gold Circular Separator */}
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-[#D4AF37] shrink-0"
          />
        </div>
      ))}
    </div>
  );
}

export function MyCanaanMarquee({
  segments = MARQUEE_OFFER_SEGMENTS,
}: {
  segments?: MarqueeSegment[];
}) {
  return (
    <section
      aria-label="MYCANAAN featured offers ticker"
      className="marquee-pause-group w-full overflow-hidden border-b border-[#eadfd7] bg-white py-4 sm:py-5"
    >
      <div className="flex w-max items-center">
        <MarqueeTrack segments={segments} />
        <MarqueeTrack segments={segments} hidden />
      </div>
    </section>
  );
}
