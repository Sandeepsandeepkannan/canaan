"use client";

import { CheckCircle2, Info, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { cn } from "@/lib/utils";

export function ToastViewport() {
  const { toasts, dismissToast } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-50 flex w-full max-w-sm flex-col gap-2 px-4 sm:px-0 pointer-events-none"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            "pointer-events-auto flex items-start gap-3 rounded-xl border bg-white p-3.5 shadow-xl transition-all duration-300",
            toast.variant === "success"
              ? "border-[#165B35]/30"
              : "border-[#eadfd7]"
          )}
        >
          {toast.variant === "success" ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#165B35]" />
          ) : (
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#550000]" />
          )}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-[#1f1616]">{toast.title}</p>
            {toast.description && (
              <p className="mt-0.5 text-xs text-[#6b5656] line-clamp-2">
                {toast.description}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            className="rounded p-1 text-[#8c7777] hover:bg-[#f8f1eb] hover:text-[#550000] cursor-pointer"
            aria-label="Dismiss notification"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
