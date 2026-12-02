import * as React from "react";
import { cn } from "@/lib/utils";

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "flex min-h-[100px] w-full rounded-lg border border-[#e5d8cf] bg-white px-3.5 py-2.5 text-sm text-[#1f1616] placeholder:text-[#8c7777] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#550000]/25 focus-visible:border-[#550000] disabled:cursor-not-allowed disabled:opacity-50 transition-colors",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";

export { Textarea };
