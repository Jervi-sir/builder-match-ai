import type { InputHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "flex h-12 w-full rounded-2xl border border-border bg-white px-4 text-sm text-foreground outline-none transition-shadow placeholder:text-muted-foreground focus:ring-4 focus:ring-[#dcebf8]",
        className,
      )}
      {...props}
    />
  );
}
