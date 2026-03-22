import type { TextareaHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "flex min-h-[180px] w-full rounded-[24px] border border-border bg-white px-5 py-4 text-sm text-foreground outline-none transition-shadow placeholder:text-muted-foreground focus:ring-4 focus:ring-[#dcebf8]",
        className,
      )}
      {...props}
    />
  );
}
