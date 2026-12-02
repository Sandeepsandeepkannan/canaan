"use client";

import { useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const CHRISTMAS_TARGET_MS = Date.parse("2026-12-25T00:00:00+05:30");

function subscribeSeconds(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const id = window.setInterval(callback, 1000);
  return () => window.clearInterval(id);
}

function getClientSecondSnapshot(): number {
  return Math.floor(Date.now() / 1000);
}

function getServerSecondSnapshot(): number | null {
  return null;
}

function formatPad(n: number): string {
  return String(Math.max(0, n)).padStart(2, "0");
}

export function ChristmasCountdown() {
  const prefersReducedMotion = useReducedMotion();
  const currentSec = useSyncExternalStore(
    subscribeSeconds,
    getClientSecondSnapshot,
    getServerSecondSnapshot
  );

  let days = 0;
  let hours = 0;
  let minutes = 0;
  let seconds = 0;
  let isChristmasReached = false;

  if (currentSec !== null) {
    const diffMs = Math.max(0, CHRISTMAS_TARGET_MS - currentSec * 1000);
    if (diffMs === 0) {
      isChristmasReached = true;
    } else {
      const totalSeconds = Math.floor(diffMs / 1000);
      days = Math.floor(totalSeconds / 86400);
      hours = Math.floor((totalSeconds % 86400) / 3600);
      minutes = Math.floor((totalSeconds % 3600) / 60);
      seconds = totalSeconds % 60;
    }
  }

  const blocks = [
    { label: "DAYS", value: currentSec === null ? "--" : formatPad(days) },
    { label: "HOURS", value: currentSec === null ? "--" : formatPad(hours) },
    {
      label: "MINUTES",
      value: currentSec === null ? "--" : formatPad(minutes),
    },
    {
      label: "SECONDS",
      value: currentSec === null ? "--" : formatPad(seconds),
    },
  ];

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-4 gap-2 sm:gap-3 max-w-md mx-auto lg:mx-0">
        {blocks.map((block) => (
          <div
            key={block.label}
            className="flex flex-col items-center justify-center rounded-2xl border border-[#D4AF37]/45 bg-[#3d0000]/85 px-2 py-3 sm:py-3.5 shadow-lg backdrop-blur-sm"
          >
            <div className="relative h-8 sm:h-10 flex items-center justify-center overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={block.value}
                  initial={
                    prefersReducedMotion ? false : { y: 8, opacity: 0.35 }
                  }
                  animate={{ y: 0, opacity: 1 }}
                  exit={
                    prefersReducedMotion ? undefined : { y: -8, opacity: 0 }
                  }
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  className="font-serif text-2xl sm:text-3xl font-bold tabular-nums text-white leading-none"
                >
                  {block.value}
                </motion.span>
              </AnimatePresence>
            </div>
            <span className="mt-1.5 text-[10px] sm:text-[11px] font-bold tracking-[0.14em] text-[#D4AF37]">
              {block.label}
            </span>
          </div>
        ))}
      </div>

      {isChristmasReached && (
        <p className="text-xs font-semibold text-[#D4AF37]">
          Christmas 2026 has arrived — Wishing your home &amp; parish blessed
          holidays!
        </p>
      )}
    </div>
  );
}
