import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline" | "secondary" | "ghost";
  size?: "default" | "sm" | "lg";
  asChild?: boolean;
  children: ReactNode;
};

const variantClasses = {
  default: "bg-primary text-primary-foreground hover:bg-[#163c5d]",
  outline: "border border-border bg-white text-foreground hover:bg-muted",
  secondary: "bg-accent text-accent-foreground hover:bg-[#205f99]",
  ghost: "bg-transparent text-foreground hover:bg-muted",
};

const sizeClasses = {
  default: "h-11 px-5 text-sm",
  sm: "h-9 px-4 text-sm",
  lg: "h-12 px-6 text-base",
};

export function Button({
  className,
  variant = "default",
  size = "default",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-full font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
