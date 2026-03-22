import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full bg-[#e8f1f8] px-3 py-1 text-xs font-semibold tracking-[0.16em] text-primary uppercase",
        className,
      )}
      {...props}
    />
  );
}
