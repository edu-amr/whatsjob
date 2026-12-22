import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Button } from "@/components/ui/button";
import { getDatabase } from "@/db/client";
import { formatDetails, SOURCE_LABELS } from "@/jobs/format";
import { createJobPosting, isOwnListing } from "@/jobs/job-posting";
import { findJob } from "@/jobs/queries";

type JobPageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: JobPageProps): Promise<Metadata> {
  const job = findJob(getDatabase(), (await params).slug);
  if (!job) return {};

  return {
    title: job.title,
    description: formatDetails(job) || job.title,
    alternates: { canonical: `/vagas/${job.slug}` },
    robots: isOwnListing(job) ? undefined : { index: false },
  };
}

export default async function JobPage({ params }: JobPageProps) {
  const job = findJob(getDatabase(), (await params).slug);
  if (!job) notFound();

  const posting = createJobPosting(job);

  return (
    <main className="w-full max-w-2xl flex-1 py-8">
      {posting && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(posting).replace(/</g, "\\u003c") }}
        />
      )}
      <h1 className="text-3xl font-semibold text-balance">{job.title}</h1>
      <p className="mt-2 text-ink/70">{formatDetails(job)}</p>
      <Button asChild tone="accent" className="mt-6">
        <a href={job.url} target="_blank" rel="noreferrer">
          Candidatar-se via {SOURCE_LABELS[job.source]}
        </a>
      </Button>
      {job.description && (
        <p className="mt-8 wrap-break-word whitespace-pre-line">{job.description}</p>
      )}
    </main>
  );
}
