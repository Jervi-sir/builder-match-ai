"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { parsedJob } from "@/lib/mock-data";

const defaultPrompt =
  "Need an electrician for our loft conversion in Clapham. We want 8 LED downlights fitted, a dimmer switch added, and existing sockets checked this week. Budget around 700 pounds.";

export function PostJobWizard() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [description, setDescription] = useState(defaultPrompt);
  const [isLoading, setIsLoading] = useState(false);

  async function handleParse() {
    setIsLoading(true);
    setStep(2);
    await new Promise((resolve) => setTimeout(resolve, 1800));
    setIsLoading(false);
  }

  function handleConfirm() {
    setStep(3);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.28em] text-primary uppercase">AI Job Wizard</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-foreground">Post a job in under a minute</h1>
        </div>
        <div className="hidden w-48 md:block">
          <Progress value={step === 1 ? 33 : step === 2 ? 66 : 100} />
        </div>
      </div>

      {step === 1 ? (
        <Card className="overflow-hidden">
          <CardContent className="grid gap-6 p-6 md:grid-cols-[1.3fr_0.7fr] md:p-8">
            <div>
              <Badge>Step 1</Badge>
              <h2 className="mt-4 text-2xl font-semibold text-foreground">Describe the job in plain English</h2>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-muted-foreground">
                Mention the trade, the problem, your rough budget, and when you want it done. The AI will structure the brief for local tradespeople.
              </p>
              <Textarea
                className="mt-6"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
              />
              <div className="mt-4 flex flex-wrap gap-3">
                <Button onClick={handleParse}>Let AI build the brief</Button>
                <Button variant="outline" onClick={() => setDescription(defaultPrompt)}>
                  Use example prompt
                </Button>
              </div>
            </div>
            <div className="rounded-[28px] bg-[#eff5fb] p-6">
              <p className="text-xs font-semibold tracking-[0.24em] text-primary uppercase">What the AI pulls out</p>
              <div className="mt-5 space-y-4 text-sm text-muted-foreground">
                <div className="rounded-2xl bg-white p-4">
                  <p className="font-semibold text-foreground">Trade & scope</p>
                  <p className="mt-1">Electrician, loft lighting, sockets, dimmer switch</p>
                </div>
                <div className="rounded-2xl bg-white p-4">
                  <p className="font-semibold text-foreground">Urgency & budget</p>
                  <p className="mt-1">This week, around GBP 700</p>
                </div>
                <div className="rounded-2xl bg-white p-4">
                  <p className="font-semibold text-foreground">Customer-ready brief</p>
                  <p className="mt-1">Clean title, category, and summary ready to publish instantly.</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : null}

      {step === 2 ? (
        <Card>
          <CardContent className="p-6 md:p-8">
            <Badge>Step 2</Badge>
            {isLoading ? (
              <div className="mt-6 rounded-[28px] border border-dashed border-border bg-[#f4f8fc] p-10 text-center">
                <div className="mx-auto mb-5 h-14 w-14 animate-pulse rounded-full bg-accent/20" />
                <h2 className="text-2xl font-semibold text-foreground">AI is thinking...</h2>
                <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
                  Interpreting the job, estimating likely budget, and selecting the right trade category for matching.
                </p>
              </div>
            ) : (
              <div className="mt-6 grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
                <div className="rounded-[28px] bg-[#eff5fb] p-6">
                  <p className="text-xs font-semibold tracking-[0.24em] text-primary uppercase">Parsed job brief</p>
                  <h2 className="mt-4 text-3xl font-semibold text-foreground">{parsedJob.title}</h2>
                  <p className="mt-4 text-sm leading-7 text-muted-foreground">{parsedJob.description}</p>
                  <div className="mt-6 grid gap-4 sm:grid-cols-3">
                    <div className="rounded-2xl bg-white p-4">
                      <p className="text-xs text-muted-foreground">Category</p>
                      <p className="mt-1 font-semibold text-foreground">{parsedJob.category}</p>
                    </div>
                    <div className="rounded-2xl bg-white p-4">
                      <p className="text-xs text-muted-foreground">Urgency</p>
                      <p className="mt-1 font-semibold text-foreground">{parsedJob.urgency}</p>
                    </div>
                    <div className="rounded-2xl bg-white p-4">
                      <p className="text-xs text-muted-foreground">Budget range</p>
                      <p className="mt-1 font-semibold text-foreground">{parsedJob.budgetRange}</p>
                    </div>
                  </div>
                </div>
                <div className="rounded-[28px] border border-border p-6">
                  <h3 className="text-xl font-semibold text-foreground">Ready to notify the first three matches?</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    Publishing this demo job triggers three relevant tradespeople instantly and creates a clean customer-facing results page.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button onClick={handleConfirm}>Confirm and publish</Button>
                    <Button variant="outline" onClick={() => setStep(1)}>
                      Edit job details
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      ) : null}

      {step === 3 ? (
        <Card>
          <CardContent className="p-8 text-center md:p-12">
            <Badge>Step 3</Badge>
            <div className="mx-auto mt-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#eaf4ee] text-3xl text-[#2f855a]">
              ✓
            </div>
            <h2 className="mt-6 text-4xl font-semibold tracking-tight text-foreground">
              Your job is live - 3 tradespeople notified
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
              The marketplace demo now routes you to a curated shortlist of mock tradespeople, with one highlighted as the best fit for the brief.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button onClick={() => router.push(`/job/${parsedJob.id}`)}>See your matches</Button>
              <Button variant="outline" onClick={() => setStep(1)}>
                Post another job
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
