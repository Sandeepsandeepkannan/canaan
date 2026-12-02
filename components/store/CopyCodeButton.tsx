"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStore } from "@/context/StoreContext";

export function CopyCodeButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  const { applyPromoCode, showToast } = useStore();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // ignore clipboard errors
    }
    const result = applyPromoCode(code);
    if (!result.ok) {
      showToast(`Code ${code} Copied`, result.message, "default");
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Button
      type="button"
      size="sm"
      variant={copied ? "festive" : "gold"}
      onClick={handleCopy}
      className="shrink-0"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5" />
          Copied
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" />
          Copy &amp; Apply
        </>
      )}
    </Button>
  );
}
