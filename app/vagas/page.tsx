import type { Metadata } from "next";

import { getDatabase } from "@/db/client";
import { listJobs } from "@/jobs/queries";

import { JobCard } from "./_components/job-card";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Vagas de TI",
  description: "Vagas de tecnologia recentes para quem está no Brasil.",
  alternates: { canonical: "/vagas" },
};

export default function JobsPage() {
  const jobs = listJobs(getDatabase());

  return (
    <main className="flex-1 py-8">
      <h1 className="text-3xl font-semibold">Vagas de TI</h1>
      {jobs.length === 0 ? (
        <p className="mt-4">Ainda não há vagas. Volte em breve.</p>
      ) : (
        <ul className="mt-6 grid gap-3 md:grid-cols-2">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </ul>
      )}
    </main>
  );
}
