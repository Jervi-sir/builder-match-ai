import type { ReactNode } from "react";
import Link from "next/link";

import { cn } from "@/lib/utils";

type NavItem = {
  label: string;
  href: string;
  active?: boolean;
};

type DashboardShellProps = {
  title: string;
  eyebrow: string;
  navItems: NavItem[];
  children: ReactNode;
};

export function DashboardShell({ title, eyebrow, navItems, children }: DashboardShellProps) {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <aside className="soft-panel hidden w-72 shrink-0 rounded-[32px] border border-border bg-card p-6 lg:block">
        <div className="mb-8">
          <p className="text-xs font-semibold tracking-[0.28em] text-primary uppercase">{eyebrow}</p>
          <h1 className="mt-3 text-2xl font-semibold text-foreground">{title}</h1>
        </div>
        <nav className="space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "block rounded-2xl px-4 py-3 text-sm font-medium transition-colors",
                item.active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="flex-1">{children}</div>
    </div>
  );
}
