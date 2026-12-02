"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight, Check, Gift, ShoppingCart, Tag, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStore } from "@/context/StoreContext";
import { getProductById } from "@/lib/api-contract";
import { formatINR } from "@/lib/utils";

const FESTIVE_MESSAGES = [
  "Ho ho ho! Merry Christmas!",
  "Tap anywhere to walk with me!",
  "Blessed gifts for every home!",
  "Try 'Get a Gift' below!",
];

const GIFT_RECOMMENDATION_IDS = ["prod-09", "prod-02", "prod-01"];

const SNOW_PARTICLES = [
  { id: 1, left: "6%", size: 4, duration: 9, delay: 0 },
  { id: 2, left: "13%", size: 3, duration: 11, delay: 1.5 },
  { id: 3, left: "20%", size: 5, duration: 10, delay: 0.7 },
  { id: 4, left: "27%", size: 3, duration: 12, delay: 2.3 },
  { id: 5, left: "34%", size: 4, duration: 8.5, delay: 1.1 },
  { id: 6, left: "41%", size: 5, duration: 11.5, delay: 3.0 },
  { id: 7, left: "48%", size: 3, duration: 9.5, delay: 0.4 },
  { id: 8, left: "55%", size: 4, duration: 10.5, delay: 2.1 },
  { id: 9, left: "62%", size: 3, duration: 13, delay: 1.4 },
  { id: 10, left: "69%", size: 5, duration: 9.2, delay: 2.8 },
  { id: 11, left: "76%", size: 4, duration: 11.2, delay: 0.9 },
  { id: 12, left: "83%", size: 3, duration: 10.2, delay: 1.9 },
  { id: 13, left: "90%", size: 5, duration: 8.8, delay: 0.2 },
  { id: 14, left: "95%", size: 3, duration: 12.4, delay: 2.6 },
  { id: 15, left: "17%", size: 4, duration: 13.5, delay: 3.4 },
  { id: 16, left: "52%", size: 4, duration: 12.0, delay: 4.0 },
  { id: 17, left: "73%", size: 3, duration: 9.8, delay: 3.7 },
  { id: 18, left: "38%", size: 5, duration: 14.0, delay: 2.9 },
];

export function InteractiveChristmasScene() {
  const stageRef = useRef<HTMLDivElement>(null);
  const walkTimerRef = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { addToCart, applyPromoCode } = useStore();

  const [santaX, setSantaX] = useState(28); // percentage 14..82
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isWalking, setIsWalking] = useState(false);
  const [walkDuration, setWalkDuration] = useState(0.9);
  const [messageIndex, setMessageIndex] = useState(0);
  const [ripple, setRipple] = useState<{
    id: number;
    xPercent: number;
    yPercent: number;
  } | null>(null);

  const [giftOpen, setGiftOpen] = useState(false);
  const [giftIndex, setGiftIndex] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);

  const recommendedProduct = getProductById(
    GIFT_RECOMMENDATION_IDS[giftIndex % GIFT_RECOMMENDATION_IDS.length]
  );

  useEffect(() => {
    return () => {
      if (walkTimerRef.current) {
        window.clearTimeout(walkTimerRef.current);
      }
    };
  }, []);

  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rawPercent = ((e.clientX - rect.left) / rect.width) * 100;
    const rawYPercent = ((e.clientY - rect.top) / rect.height) * 100;
    const clampedX = Math.max(14, Math.min(80, rawPercent));

    const distance = Math.abs(clampedX - santaX);
    if (distance < 1.5) {
      setMessageIndex((prev) => (prev + 1) % FESTIVE_MESSAGES.length);
      return;
    }

    const nextDirection: 1 | -1 = clampedX >= santaX ? 1 : -1;
    const duration = prefersReducedMotion
      ? 0.05
      : Math.max(0.45, Math.min(1.9, distance / 34));

    if (walkTimerRef.current) {
      window.clearTimeout(walkTimerRef.current);
    }

    setDirection(nextDirection);
    setWalkDuration(duration);
    setSantaX(clampedX);
    setIsWalking(!prefersReducedMotion);
    setRipple({
      id: Date.now(),
      xPercent: Math.max(8, Math.min(92, rawPercent)),
      yPercent: Math.max(15, Math.min(88, rawYPercent)),
    });

    walkTimerRef.current = window.setTimeout(() => {
      setIsWalking(false);
      setMessageIndex((prev) => (prev + 1) % FESTIVE_MESSAGES.length);
    }, duration * 1000);
  };

  const handleGetGiftClick = () => {
    if (giftOpen) {
      setGiftIndex((prev) => (prev + 1) % GIFT_RECOMMENDATION_IDS.length);
    } else {
      setGiftOpen(true);
    }
    setCouponApplied(false);
  };

  const handleApplyFestiveCode = () => {
    const res = applyPromoCode("JOY2026");
    if (res.ok) {
      setCouponApplied(true);
    }
  };

  const bubbleAlignClass =
    santaX < 26
      ? "left-0"
      : santaX > 70
        ? "right-0"
        : "left-1/2 -translate-x-1/2";

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto max-w-xl lg:max-w-none space-y-3.5">
        {/* Interactive Stage */}
        <div
          ref={stageRef}
          onClick={handleStageClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              const nextX = santaX > 50 ? 25 : 64;
              setDirection(nextX > santaX ? 1 : -1);
              setWalkDuration(0.9);
              setSantaX(nextX);
              setIsWalking(!prefersReducedMotion);
              if (walkTimerRef.current) window.clearTimeout(walkTimerRef.current);
              walkTimerRef.current = window.setTimeout(() => {
                setIsWalking(false);
                setMessageIndex((prev) => (prev + 1) % FESTIVE_MESSAGES.length);
              }, 900);
            }
          }}
          aria-label="Interactive Christmas scene. Click or tap anywhere to make Santa Claus walk."
          className="relative h-[300px] sm:h-[340px] lg:h-[360px] w-full overflow-hidden rounded-3xl border border-[#D4AF37]/40 bg-gradient-to-b from-[#330000] via-[#470000] to-[#550000] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.55)] cursor-pointer select-none focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
        >
          {/* Subtle Warm Backdrop Glow behind Tree */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-8 bottom-12 h-56 w-56 rounded-full bg-[#D4AF37]/12 blur-3xl"
          />

          {/* Top Interaction Hint Pill */}
          <div className="pointer-events-none absolute left-3.5 top-3.5 z-20 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#3b0000]/80 px-3 py-1 text-[11px] font-medium text-[#F7E7B4] backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[#D4AF37]" />
            <span>Tap anywhere to walk Santa</span>
          </div>

          {/* Subtle Floating Snow Particles */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            {SNOW_PARTICLES.map((flake) => (
              <motion.span
                key={flake.id}
                style={{
                  left: flake.left,
                  width: flake.size,
                  height: flake.size,
                }}
                initial={{ y: -16, opacity: 0 }}
                animate={
                  prefersReducedMotion
                    ? { y: 40, opacity: 0.4 }
                    : {
                        y: [-16, 370],
                        x: [0, flake.id % 2 === 0 ? 10 : -10, 0],
                        opacity: [0, 0.75, 0.75, 0],
                      }
                }
                transition={
                  prefersReducedMotion
                    ? undefined
                    : {
                        duration: flake.duration,
                        delay: flake.delay,
                        repeat: Infinity,
                        ease: "linear",
                      }
                }
                className="absolute top-0 rounded-full bg-white/80"
              />
            ))}
          </div>

          {/* Click / Tap Ground Ripple */}
          <AnimatePresence>
            {ripple && (
              <motion.span
                key={ripple.id}
                style={{
                  left: `${ripple.xPercent}%`,
                  top: `${ripple.yPercent}%`,
                }}
                initial={{ scale: 0.3, opacity: 0.85 }}
                animate={{ scale: 2.2, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                className="pointer-events-none absolute z-10 h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#D4AF37]/80"
              />
            )}
          </AnimatePresence>

          {/* Snowy Foreground Ground Drift */}
          <svg
            viewBox="0 0 600 90"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 right-0 h-16 sm:h-20 w-full"
          >
            <path
              d="M0,34 C130,10 240,48 390,26 C490,12 550,24 600,18 L600,90 L0,90 Z"
              fill="#F3EAE3"
            />
            <path
              d="M0,46 C150,24 270,54 430,36 C510,28 565,36 600,32 L600,90 L0,90 Z"
              fill="#FFFDFB"
            />
          </svg>

          {/* Decorated Christmas Tree & Wrapped Gifts (Right Side) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-8 right-3 sm:right-8 z-10 w-36 sm:w-44"
          >
            <svg viewBox="0 0 180 220" className="w-full h-auto drop-shadow-lg">
              {/* Trunk */}
              <rect x="78" y="176" width="24" height="24" rx="3" fill="#5A3318" />

              {/* Evergreen Tree Layers */}
              <polygon points="90,20 34,92 146,92" fill="#165B35" />
              <polygon points="90,52 24,134 156,134" fill="#134F2E" />
              <polygon points="90,88 14,180 166,180" fill="#165B35" />

              {/* Subtle Gold Garland Ribbons */}
              <path
                d="M52,78 Q90,94 128,78"
                fill="none"
                stroke="#D4AF37"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.85"
              />
              <path
                d="M40,122 Q90,142 140,122"
                fill="none"
                stroke="#D4AF37"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.85"
              />
              <path
                d="M28,164 Q90,186 152,164"
                fill="none"
                stroke="#D4AF37"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.85"
              />

              {/* Ornaments */}
              <circle cx="72" cy="72" r="5" fill="#D4AF37" />
              <circle cx="106" cy="80" r="5" fill="#8A1111" />
              <circle cx="62" cy="116" r="5.5" fill="#8A1111" />
              <circle cx="94" cy="108" r="5" fill="#FFFDFB" />
              <circle cx="122" cy="120" r="5.5" fill="#D4AF37" />
              <circle cx="48" cy="158" r="6" fill="#D4AF37" />
              <circle cx="84" cy="152" r="6" fill="#8A1111" />
              <circle cx="114" cy="160" r="5.5" fill="#FFFDFB" />
              <circle cx="136" cy="166" r="5.5" fill="#D4AF37" />

              {/* Solid Gold Tree Topper Star */}
              <polygon
                points="90,4 95,16 108,16 98,24 102,36 90,29 78,36 82,24 72,16 85,16"
                fill="#D4AF37"
              />

              {/* Gift Box 1 under Tree */}
              <rect x="24" y="182" width="32" height="24" rx="3" fill="#550000" />
              <rect x="37" y="182" width="6" height="24" fill="#D4AF37" />
              <rect x="24" y="191" width="32" height="5" fill="#D4AF37" />

              {/* Gift Box 2 under Tree */}
              <rect x="122" y="184" width="30" height="22" rx="3" fill="#165B35" />
              <rect x="134" y="184" width="6" height="22" fill="#FFFDFB" />
              <rect x="122" y="192" width="30" height="4" fill="#FFFDFB" />
            </svg>
          </div>

          {/* Interactive Walking Santa Claus + Speech Bubble */}
          <motion.div
            animate={{ left: `${santaX}%` }}
            transition={{ duration: walkDuration, ease: "easeInOut" }}
            style={{ left: `${santaX}%` }}
            className="pointer-events-none absolute bottom-9 sm:bottom-10 z-20 -translate-x-1/2"
          >
            {/* Speech Bubble above Santa */}
            <div
              className={`absolute bottom-full mb-2 w-max max-w-[180px] sm:max-w-[210px] ${bubbleAlignClass}`}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={messageIndex}
                  initial={{ opacity: 0, y: 6, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="relative rounded-2xl border border-[#D4AF37]/50 bg-[#FFFDFB] px-3 py-1.5 text-center text-[11px] sm:text-xs font-semibold text-[#550000] shadow-md"
                >
                  {FESTIVE_MESSAGES[messageIndex]}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-[#D4AF37]/50 bg-[#FFFDFB]"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Santa Character with Direction Flip & Walking / Idle Articulation */}
            <motion.div
              animate={{ scaleX: direction }}
              transition={{ duration: 0.18 }}
              className="w-24 sm:w-28"
            >
              <motion.svg
                viewBox="0 0 120 145"
                className="w-full h-auto drop-shadow-[0_8px_14px_rgba(0,0,0,0.35)]"
                animate={
                  isWalking
                    ? { y: [0, -4, 0] }
                    : { y: [0, -1.5, 0] }
                }
                transition={
                  isWalking
                    ? { duration: 0.34, repeat: Infinity, ease: "easeInOut" }
                    : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
                }
              >
                {/* Gift Sack behind Santa */}
                <ellipse cx="36" cy="86" rx="18" ry="22" fill="#8C5A2B" />
                <path
                  d="M28,66 Q38,58 46,68"
                  fill="none"
                  stroke="#D4AF37"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                {/* Back Leg */}
                <motion.g
                  style={{ originX: "53px", originY: "106px" }}
                  animate={
                    isWalking
                      ? { rotate: [20, -20, 20] }
                      : { rotate: 0 }
                  }
                  transition={
                    isWalking
                      ? { duration: 0.42, repeat: Infinity, ease: "easeInOut" }
                      : { duration: 0.2 }
                  }
                >
                  <rect x="47" y="104" width="12" height="22" rx="4" fill="#550000" />
                  <rect x="45" y="123" width="17" height="10" rx="4" fill="#1F1616" />
                </motion.g>

                {/* Front Leg */}
                <motion.g
                  style={{ originX: "69px", originY: "106px" }}
                  animate={
                    isWalking
                      ? { rotate: [-20, 20, -20] }
                      : { rotate: 0 }
                  }
                  transition={
                    isWalking
                      ? { duration: 0.42, repeat: Infinity, ease: "easeInOut" }
                      : { duration: 0.2 }
                  }
                >
                  <rect x="63" y="104" width="12" height="22" rx="4" fill="#6D0000" />
                  <rect x="62" y="123" width="18" height="10" rx="4" fill="#1F1616" />
                </motion.g>

                {/* Coat Torso */}
                <path
                  d="M38,64 C38,52 84,52 84,64 L88,105 C88,110 34,110 34,105 Z"
                  fill="#7A0000"
                />
                {/* Coat White Fur Hem */}
                <rect x="33" y="100" width="56" height="9" rx="4.5" fill="#FFFDFB" />
                {/* Black Belt & Gold Buckle */}
                <rect x="36" y="84" width="50" height="7" rx="2" fill="#231818" />
                <rect
                  x="55"
                  y="82.5"
                  width="12"
                  height="10"
                  rx="2"
                  fill="none"
                  stroke="#D4AF37"
                  strokeWidth="2.5"
                />

                {/* Front Arm */}
                <motion.g
                  style={{ originX: "76px", originY: "66px" }}
                  animate={
                    isWalking
                      ? { rotate: [16, -16, 16] }
                      : { rotate: [0, -4, 0] }
                  }
                  transition={
                    isWalking
                      ? { duration: 0.42, repeat: Infinity, ease: "easeInOut" }
                      : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
                  }
                >
                  <rect x="72" y="63" width="14" height="24" rx="7" fill="#8B0000" />
                  <circle cx="80" cy="89" r="5.5" fill="#FFFDFB" />
                </motion.g>

                {/* Santa Head */}
                <circle cx="61" cy="44" r="15" fill="#FAD2B8" />
                {/* Rosy Cheeks & Eyes */}
                <circle cx="56" cy="41" r="1.7" fill="#231818" />
                <circle cx="67" cy="41" r="1.7" fill="#231818" />
                <circle cx="53" cy="46" r="2.4" fill="#E88D8D" opacity="0.7" />
                <circle cx="70" cy="46" r="2.4" fill="#E88D8D" opacity="0.7" />

                {/* Fluffy White Beard & Mustache */}
                <path
                  d="M45,46 C45,65 55,72 61,72 C67,72 77,65 77,46 C72,51 66,52 61,51 C56,52 50,51 45,46 Z"
                  fill="#FFFDFB"
                />
                <circle cx="62" cy="45" r="2.6" fill="#E5988B" />

                {/* Santa Hat */}
                <path
                  d="M45,35 C46,18 66,12 80,22 C83,24 85,29 83,33 L76,34 C72,28 56,28 45,35 Z"
                  fill="#7A0000"
                />
                <rect x="44" y="31" width="34" height="6.5" rx="3.2" fill="#FFFDFB" />
                <circle cx="83" cy="31" r="4.5" fill="#FFFDFB" />
              </motion.svg>
            </motion.div>
          </motion.div>
        </div>

        {/* Interactive Gift Button & Reveal Bar Below the Scene */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D4AF37]/35 bg-[#460000]/80 px-4 py-3 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              {/* Animated Mini Gift Box */}
              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#165B35] text-[#D4AF37]">
                <motion.div
                  animate={
                    giftOpen
                      ? { y: -3, rotate: [-4, 4, 0], scale: 1.08 }
                      : { y: 0, rotate: 0, scale: 1 }
                  }
                  transition={{ type: "spring", stiffness: 320, damping: 18 }}
                >
                  <Gift className="h-5 w-5" />
                </motion.div>
              </div>
              <div>
                <p className="text-xs font-bold text-[#D4AF37]">
                  Christmas Gift Surprise
                </p>
                <p className="text-[11px] text-white/80">
                  Reveal a festive offer &amp; curated gift pick
                </p>
              </div>
            </div>

            <Button
              type="button"
              variant="gold"
              size="sm"
              onClick={handleGetGiftClick}
              className="shrink-0"
            >
              <Gift className="h-3.5 w-3.5" />
              {giftOpen ? "Next Gift Idea" : "Get a Gift"}
            </Button>
          </div>

          {/* Animated Gift Offer / Recommendation Card */}
          <AnimatePresence>
            {giftOpen && recommendedProduct && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.98 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-2xl border border-[#D4AF37]/50 bg-[#FFFDFB] p-3.5 text-[#1f1616] shadow-xl"
              >
                <button
                  type="button"
                  onClick={() => setGiftOpen(false)}
                  aria-label="Close gift surprise"
                  className="absolute right-2.5 top-2.5 rounded-md p-1 text-[#8c7777] hover:bg-[#f8f1eb] hover:text-[#550000] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>

                <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 pr-6">
                  <Link
                    href={`/products/${recommendedProduct.slug}`}
                    className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#eadfd7] bg-white"
                  >
                    <Image
                      src={recommendedProduct.image}
                      alt={recommendedProduct.name}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full bg-[#165B35] px-2 py-0.5 text-[10px] font-bold text-white">
                        {recommendedProduct.discountPercent}% OFF
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#550000]">
                        <Tag className="h-3 w-3 text-[#D4AF37]" />
                        Extra 10% Code: JOY2026
                      </span>
                    </div>

                    <Link
                      href={`/products/${recommendedProduct.slug}`}
                      className="block truncate text-sm font-bold text-[#550000] hover:underline"
                    >
                      {recommendedProduct.name}
                    </Link>

                    <div className="flex flex-wrap items-center gap-2 pt-0.5">
                      <span className="text-sm font-bold text-[#1f1616]">
                        {formatINR(recommendedProduct.price)}
                      </span>
                      <span className="text-xs text-[#8c7777] line-through">
                        {formatINR(recommendedProduct.originalPrice)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#eadfd7] pt-2.5">
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => addToCart(recommendedProduct.id, 1)}
                    className="h-8 text-xs"
                  >
                    <ShoppingCart className="h-3.5 w-3.5" />
                    Add Gift to Cart
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant={couponApplied ? "festive" : "secondary"}
                    onClick={handleApplyFestiveCode}
                    className="h-8 text-xs"
                  >
                    {couponApplied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        JOY2026 Applied
                      </>
                    ) : (
                      "Apply JOY2026"
                    )}
                  </Button>
                  <Link
                    href={`/products/${recommendedProduct.slug}`}
                    className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-[#550000] hover:underline"
                  >
                    View <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  );
}
