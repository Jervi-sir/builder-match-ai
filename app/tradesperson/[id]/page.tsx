import { SiteHeader } from "@/components/site-header";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { tradespersonProfile } from "@/lib/mock-data";

export default async function TradespersonProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <Card>
          <CardContent className="grid gap-6 p-6 md:grid-cols-[1fr_auto] md:items-center md:p-8">
            <div className="flex items-start gap-4">
              <Avatar initials="DH" />
              <div>
                <Badge>Profile demo</Badge>
                <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground">{tradespersonProfile.name}</h1>
                <p className="mt-2 text-base text-accent">{tradespersonProfile.trade} - {tradespersonProfile.location}</p>
                <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground">Viewing profile ID `{id}` for demo purposes. {tradespersonProfile.bio}</p>
              </div>
            </div>
            <div className="space-y-3 rounded-[28px] bg-[#eff5fb] p-5 text-sm text-muted-foreground">
              <div>
                <p className="text-xs uppercase">Owner</p>
                <p className="mt-1 font-semibold text-foreground">{tradespersonProfile.owner}</p>
              </div>
              <div>
                <p className="text-xs uppercase">Rating</p>
                <p className="mt-1 font-semibold text-foreground">{tradespersonProfile.rating} from {tradespersonProfile.reviews} reviews</p>
              </div>
              <div>
                <p className="text-xs uppercase">Completed jobs</p>
                <p className="mt-1 font-semibold text-foreground">{tradespersonProfile.completedJobs}</p>
              </div>
              <Button className="w-full">Request Quote</Button>
            </div>
          </CardContent>
        </Card>

        <div className="mt-6 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold text-foreground">Trade categories</h2>
                <div className="mt-5 flex flex-wrap gap-3">
                  {tradespersonProfile.categories.map((category) => (
                    <div key={category} className="rounded-full bg-muted px-4 py-2 text-sm text-foreground">
                      {category}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold text-foreground">Ratings breakdown</h2>
                <div className="mt-5 space-y-4">
                  {tradespersonProfile.ratings.map((rating) => (
                    <div key={rating.label}>
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">{rating.label}</span>
                        <span className="font-semibold text-foreground">{rating.value.toFixed(1)}</span>
                      </div>
                      <div className="h-2 rounded-full bg-muted">
                        <div className="h-2 rounded-full bg-accent" style={{ width: `${(rating.value / 5) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold text-foreground">Recent reviews</h2>
                <div className="mt-5 space-y-4">
                  {tradespersonProfile.reviewsList.map((review) => (
                    <div key={review.author} className="rounded-[24px] border border-border p-5">
                      <p className="font-semibold text-foreground">{review.title}</p>
                      <p className="mt-2 text-sm leading-7 text-muted-foreground">{review.body}</p>
                      <p className="mt-4 text-sm font-medium text-accent">{review.author}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold text-foreground">Portfolio</h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {tradespersonProfile.portfolio.map((item, index) => (
                    <div key={item} className="overflow-hidden rounded-[24px] border border-border bg-white">
                      <div
                        className="h-32"
                        style={{
                          background: ["#d7e6f5", "#eff5fb", "#cfe0f0", "#b7d2eb", "#e6eef6", "#dbe9f6"][index],
                        }}
                      />
                      <div className="p-4 text-sm font-medium text-foreground">{item}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
