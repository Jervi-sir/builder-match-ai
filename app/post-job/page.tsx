import { PostJobWizard } from "@/components/post-job-wizard";
import { SiteHeader } from "@/components/site-header";

export default function PostJobPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <PostJobWizard />
      </main>
    </div>
  );
}
