import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-[#550000] text-white",
        secondary: "border-[#eadfd7] bg-[#f8f1eb] text-[#550000]",
        festive: "border-transparent bg-[#165B35] text-white",
        gold: "border-[#D4AF37]/40 bg-[#D4AF37]/15 text-[#7a5d00]",
        goldSolid: "border-transparent bg-[#D4AF37] text-[#2a0a0a]",
        outline: "border-[#550000]/25 text-[#550000] bg-white",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
