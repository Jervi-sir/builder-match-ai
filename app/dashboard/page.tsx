import { DashboardShell } from "@/components/dashboard-shell";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { customerDashboard } from "@/lib/mock-data";

export default function DashboardPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <DashboardShell
        eyebrow="Customer dashboard"
        title="Manage your jobs"
        navItems={[
          { label: "Overview", href: "/dashboard", active: true },
          { label: "Saved tradespeople", href: "/tradesperson/harper-electrical" },
          { label: "Post a new job", href: "/post-job" },
        ]}
      >
        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-3">
            {customerDashboard.stats.map((stat) => (
              <Card key={stat.label}>
                <CardContent className="p-6">
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="mt-3 text-3xl font-semibold text-foreground">{stat.value}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardContent className="p-6 md:p-8">
              <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
                <div>
                  <p className="text-xs font-semibold tracking-[0.28em] text-primary uppercase">Active jobs</p>
                  <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">Current homeowner activity</h2>
                </div>
              </div>
              <div className="mt-8 space-y-4">
                {customerDashboard.jobs.map((job) => (
                  <div key={job.title} className="rounded-[28px] border border-border p-5">
                    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                      <div>
                        <h3 className="text-xl font-semibold text-foreground">{job.title}</h3>
                        <p className="mt-2 text-sm text-muted-foreground">{job.location}</p>
                        <p className="mt-3 text-sm leading-7 text-muted-foreground">{job.summary}</p>
                      </div>
                      <Badge className={job.status === "Booked" ? "bg-[#eaf4ee] text-[#2f855a]" : undefined}>{job.status}</Badge>
                    </div>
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
