import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-200 ease-out disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-[#550000]/30 active:scale-[0.97] cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-[#550000] text-white shadow-sm hover:bg-[#3d0000] hover:scale-[1.02] hover:shadow-md",
        secondary:
          "bg-[#f8f1eb] text-[#550000] hover:bg-[#efe3d8] border border-[#e5d5c8]",
        outline:
          "border border-[#550000]/25 bg-white text-[#550000] hover:bg-[#550000]/5 hover:border-[#550000]",
        ghost:
          "text-[#550000] hover:bg-[#550000]/8",
        gold:
          "bg-[#D4AF37] text-[#2a0a0a] shadow-sm hover:bg-[#c5a028] hover:scale-[1.02] hover:shadow-md font-bold",
        festive:
          "bg-[#165B35] text-white shadow-sm hover:bg-[#11482a] hover:scale-[1.02] hover:shadow-md",
        link:
          "text-[#550000] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-12 rounded-xl px-6 text-base",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
