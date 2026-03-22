import Link from "next/link";

import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/70 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-sm font-bold text-primary-foreground">
            bm
          </div>
          <div>
            <p className="text-sm font-semibold tracking-[0.28em] text-primary uppercase">
              buildermatch.ai
            </p>
            <p className="text-xs text-muted-foreground">Trade marketplace MVP demo</p>
          </div>
        </Link>
        <div className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <Link href="/post-job">Post a job</Link>
          <Link href="/dashboard">Customer dashboard</Link>
          <Link href="/dashboard/tradesperson">Trades dashboard</Link>
        </div>
        <Link href="/post-job">
          <Button size="sm">Describe your job</Button>
        </Link>
      </div>
    </header>
  );
}
