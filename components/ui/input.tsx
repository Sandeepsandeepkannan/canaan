import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-10 w-full rounded-lg border border-[#e5d8cf] bg-white px-3.5 py-2 text-sm text-[#1f1616] placeholder:text-[#8c7777] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#550000]/25 focus-visible:border-[#550000] disabled:cursor-not-allowed disabled:opacity-50 transition-colors",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
