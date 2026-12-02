"use client";

import React, { useState } from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import type { GoogleReviewPlaceholder } from "@/data/testimonials";

function GoogleLogoMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export function GoogleReviewCard({
  review,
}: {
  review: GoogleReviewPlaceholder;
}) {
  return (
    <article className="flex w-[290px] sm:w-[340px] shrink-0 flex-col justify-between rounded-2xl border border-[#eadfd7] bg-white p-5 shadow-[0_4px_16px_-6px_rgba(85,0,0,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#550000]/30 hover:shadow-md">
      <div>
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#eadfd7] bg-[#FFFDFB] px-2.5 py-1 text-[11px] font-semibold text-[#3b2b2b]">
            <GoogleLogoMark />
            <span>Google Reviews</span>
          </div>
          <span className="rounded-full bg-[#f8f1eb] px-2 py-0.5 text-[10px] font-semibold text-[#6b5656]">
            Placeholder
          </span>
        </div>

        <div className="mt-3 flex items-center gap-0.5 text-[#D4AF37]">
          {Array.from({ length: review.rating }).map((_, idx) => (
            <Star key={idx} className="h-3.5 w-3.5 fill-current" />
          ))}
        </div>

        <p className="mt-2.5 text-sm leading-relaxed text-[#3b2b2b]">
          &ldquo;{review.reviewText}&rdquo;
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[#f3eae3] pt-3">
        <div>
          <p className="text-xs font-bold text-[#550000]">
            {review.reviewerLabel}
          </p>
          <p className="text-[11px] text-[#6b5656]">{review.locationLabel}</p>
        </div>
        <span className="text-[10px] font-medium text-[#8c7777]">
          {review.dateLabel}
        </span>
      </div>
    </article>
  );
}

function ReviewsTrack({
  reviews,
  hidden = false,
}: {
  reviews: GoogleReviewPlaceholder[];
  hidden?: boolean;
}) {
  return (
    <div
      aria-hidden={hidden}
      className="flex shrink-0 items-stretch gap-5 pr-5 animate-reviews-rtl"
    >
      {reviews.map((review) => (
        <GoogleReviewCard
          key={`${review.id}-${hidden ? "dup" : "orig"}`}
          review={review}
        />
      ))}
    </div>
  );
}

export function GoogleReviewsSlider({
  reviews,
}: {
  reviews: GoogleReviewPlaceholder[];
}) {
  const [touchPaused, setTouchPaused] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#eadfd7] bg-white px-3.5 py-1.5 shadow-sm">
            <GoogleLogoMark />
            <span className="text-xs font-bold text-[#1f1616]">
              Google Reviews Feed
            </span>
          </div>
          <span className="text-xs text-[#6b5656]">
            Sample placeholder cards (ready for live Google Places integration)
          </span>
        </div>
        <p className="text-xs text-[#8c7777]">
          Hover to pause • Swipe on mobile
        </p>
      </div>

      <div
        onTouchStart={() => setTouchPaused(true)}
        onTouchEnd={() => setTouchPaused(false)}
        className={cn(
          "marquee-pause-group relative overflow-x-auto md:overflow-hidden py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          touchPaused && "marquee-paused"
        )}
      >
        {/* Subtle left/right fade masks on tablet & desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent"
        />

        <div className="flex w-max items-stretch">
          <ReviewsTrack reviews={reviews} />
          <ReviewsTrack reviews={reviews} hidden />
        </div>
      </div>
    </div>
  );
}
