import { DashboardShell } from "@/components/dashboard-shell";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { tradespersonDashboard } from "@/lib/mock-data";

export default function TradespersonDashboardPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <DashboardShell
        eyebrow="Tradesperson dashboard"
        title="Lead pipeline"
        navItems={[
          { label: "Overview", href: "/dashboard/tradesperson", active: true },
          { label: "Profile", href: "/tradesperson/harper-electrical" },
          { label: "Homeowner view", href: "/dashboard" },
        ]}
      >
        <div className="space-y-6">
          <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
            <Card className="bg-primary text-primary-foreground">
              <CardContent className="p-6">
                <p className="text-sm text-white/70">This month</p>
                <p className="mt-3 text-4xl font-semibold">{tradespersonDashboard.earnings.month}</p>
                <p className="mt-3 text-sm leading-7 text-white/75">{tradespersonDashboard.earnings.conversion}</p>
              </CardContent>
            </Card>
            <div className="grid gap-4 sm:grid-cols-3">
              {tradespersonDashboard.ratings.map((item) => (
                <Card key={item.label}>
                  <CardContent className="p-6">
                    <p className="text-sm text-muted-foreground">{item.label}</p>
                    <p className="mt-3 text-2xl font-semibold text-foreground">{item.value}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <Card>
            <CardContent className="p-6 md:p-8">
              <p className="text-xs font-semibold tracking-[0.28em] text-primary uppercase">Matched leads</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">Jobs waiting to unlock</h2>
              <div className="mt-8 grid gap-5 lg:grid-cols-3">
                {tradespersonDashboard.leads.map((lead) => (
                  <div key={lead.title} className="rounded-[28px] border border-border p-5">
                    <h3 className="text-xl font-semibold text-foreground">{lead.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{lead.area}</p>
                    <p className="mt-4 text-sm font-medium text-accent">Budget: {lead.budget}</p>
                    <div className="mt-5 rounded-[22px] border border-dashed border-border bg-muted/70 p-4">
                      <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">Contact preview</p>
                      <div className="mt-3 space-y-2 blur-[3px] select-none">
                        <div className="h-4 w-32 rounded-full bg-slate-300" />
                        <div className="h-4 w-40 rounded-full bg-slate-300" />
                        <div className="h-4 w-28 rounded-full bg-slate-300" />
                      </div>
                    </div>
                    <Button className="mt-5 w-full">Unlock Lead</Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardShell>
    </div>
  );
}
