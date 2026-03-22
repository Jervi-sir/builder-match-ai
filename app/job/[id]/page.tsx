import Link from "next/link";

import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { parsedJob, tradespeople } from "@/lib/mock-data";

export default async function JobResultsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <Badge>Job matches</Badge>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-foreground">{parsedJob.title}</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
              Demo results for job ID `{id}`. Three local tradespeople were notified and are shown below in ranked order.
            </p>
          </div>
          <div className="grid gap-3 rounded-[28px] bg-[#eff5fb] p-5 text-sm text-muted-foreground sm:grid-cols-3">
            <div>
              <p className="text-xs uppercase">Category</p>
              <p className="mt-1 font-semibold text-foreground">{parsedJob.category}</p>
            </div>
            <div>
              <p className="text-xs uppercase">Urgency</p>
              <p className="mt-1 font-semibold text-foreground">{parsedJob.urgency}</p>
            </div>
            <div>
              <p className="text-xs uppercase">Budget</p>
              <p className="mt-1 font-semibold text-foreground">{parsedJob.budgetRange}</p>
            </div>
          </div>
        </div>

        <div className="grid gap-5">
          {tradespeople.map((person) => (
            <Card key={person.id} className={person.badge ? "border-primary" : undefined}>
              <CardContent className="grid gap-6 p-6 md:grid-cols-[1fr_auto] md:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-2xl font-semibold text-foreground">{person.name}</h2>
                    {person.badge ? <Badge className="bg-primary text-primary-foreground">{person.badge}</Badge> : null}
                  </div>
                  <p className="mt-2 text-sm font-medium text-accent">{person.trade}</p>
                  <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground">{person.intro}</p>
                  <div className="mt-5 flex flex-wrap gap-3 text-sm text-muted-foreground">
                    <div className="rounded-full bg-muted px-4 py-2">{person.rating} rating</div>
                    <div className="rounded-full bg-muted px-4 py-2">{person.reviews} reviews</div>
                    <div className="rounded-full bg-muted px-4 py-2">{person.distance}</div>
                    <div className="rounded-full bg-muted px-4 py-2">{person.responseTime}</div>
                  </div>
                </div>
                <div className="flex flex-col items-start gap-3 md:items-end">
                  <div className="rounded-[24px] bg-[#eff5fb] px-5 py-4 text-sm font-semibold text-foreground">
                    {person.quote}
                  </div>
                  <div className="flex gap-3">
                    <Link href={`/tradesperson/${person.id}`}>
                      <Button variant="outline">View profile</Button>
                    </Link>
                    <Link href={`/tradesperson/${person.id}`}>
                      <Button>View Quote</Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
