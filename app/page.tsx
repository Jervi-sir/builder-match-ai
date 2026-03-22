import Link from "next/link";

import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { howItWorks, testimonials, tradeCategories, trustBadges } from "@/lib/mock-data";

export default function Home() {
  return (
    <div className="min-h-screen bg-transparent">
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden">
          <div className="grid-glow absolute inset-x-0 top-0 h-[520px] opacity-60" />
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-24">
            <div className="relative z-10">
              <Badge>UK trade marketplace MVP</Badge>
              <h1 className="mt-6 max-w-3xl text-5xl font-semibold tracking-tight text-foreground sm:text-6xl">
                Book reliable home service pros with an AI-first job brief.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
                buildermatch.ai turns messy homeowner requests into polished job briefs, then matches them with trusted local tradespeople who actually fit the work.
              </p>
              <Card className="mt-8 max-w-3xl">
                <CardContent className="p-4 sm:p-5">
                  <p className="mb-3 text-sm font-semibold text-foreground">Describe your job</p>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <Input
                      defaultValue="Need a plumber to replace a leaking shower mixer and reseal the enclosure this week"
                      className="h-14 flex-1 rounded-full px-5"
                    />
                    <Link href="/post-job" className="sm:self-stretch">
                      <Button className="h-14 w-full px-7">Start AI Job Wizard</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
              <div className="mt-8 flex flex-wrap gap-3">
                {trustBadges.map((badge) => (
                  <div key={badge} className="rounded-full border border-border bg-white px-4 py-2 text-sm text-muted-foreground shadow-sm">
                    {badge}
                  </div>
                ))}
              </div>
            </div>

            <Card className="relative z-10 overflow-hidden bg-[#12395b] text-white">
              <CardContent className="p-8">
                <p className="text-xs font-semibold tracking-[0.28em] text-[#a8d1f5] uppercase">Live marketplace snapshot</p>
                <div className="mt-8 space-y-4">
                  <div className="rounded-[24px] bg-white/10 p-5 backdrop-blur">
                    <p className="text-sm text-white/70">Current match</p>
                    <h2 className="mt-2 text-2xl font-semibold">Victorian terrace bathroom refresh</h2>
                    <p className="mt-3 text-sm leading-7 text-white/75">
                      3 bathroom fitters notified, 2 viewed the brief in the last 12 minutes.
                    </p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-[24px] bg-white p-5 text-foreground">
                      <p className="text-sm text-muted-foreground">Avg response time</p>
                      <p className="mt-2 text-3xl font-semibold">37 min</p>
                    </div>
                    <div className="rounded-[24px] bg-[#2e75b6] p-5 text-white">
                      <p className="text-sm text-white/75">Top rated category</p>
                      <p className="mt-2 text-3xl font-semibold">Electricians</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.28em] text-primary uppercase">How it works</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">Simple for homeowners, qualified for trades</h2>
            </div>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {howItWorks.map((item) => (
              <Card key={item.step}>
                <CardContent className="p-6">
                  <p className="text-xs font-semibold tracking-[0.24em] text-accent uppercase">{item.step}</p>
                  <h3 className="mt-4 text-2xl font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-16">
          <Card>
            <CardContent className="p-6 md:p-8">
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div>
                  <p className="text-xs font-semibold tracking-[0.28em] text-primary uppercase">Browse categories</p>
                  <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">Everyday home jobs to larger renovation scopes</h2>
                </div>
                <Link href="/post-job">
                  <Button variant="outline">Try the posting flow</Button>
                </Link>
              </div>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {tradeCategories.map((category, index) => (
                  <div
                    key={category}
                    className="rounded-[26px] border border-border bg-white p-5 transition-transform hover:-translate-y-1"
                  >
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#edf4fb] text-lg font-semibold text-primary">
                      {index + 1}
                    </div>
                    <p className="text-lg font-semibold text-foreground">{category}</p>
                    <p className="mt-2 text-sm text-muted-foreground">Curated local pros with verified reviews and clear response times.</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-8 pb-20 sm:px-6 lg:px-8 lg:py-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.28em] text-primary uppercase">Customer proof</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">What early homeowners would say</h2>
            </div>
          </div>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.name}>
                <CardContent className="p-6">
                  <p className="font-serif text-4xl text-accent">&ldquo;</p>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{testimonial.quote}</p>
                  <div className="mt-6 border-t border-border pt-4">
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
