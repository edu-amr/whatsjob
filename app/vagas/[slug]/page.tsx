import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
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
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12">
      {posting && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(posting).replace(/</g, "\\u003c") }}
        />
      )}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/vagas">Vagas</Link>
            </BreadcrumbLink>
            <BreadcrumbSeparator />
          </BreadcrumbItem>
          <BreadcrumbItem>
            <BreadcrumbPage>{job.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <h1 className="mt-6 text-4xl text-balance wrap-break-word text-forest-dark">{job.title}</h1>
      <p className="mt-3 text-ink-muted">{formatDetails(job)}</p>
      <Badge variant="soft" className="mt-4">
        via {SOURCE_LABELS[job.source]}
      </Badge>
      <div className="mt-6">
        <Button asChild>
          <a href={job.url} target="_blank" rel="noreferrer">
            Candidatar-se
          </a>
        </Button>
      </div>
      {job.description && (
        <p className="mt-8 wrap-break-word whitespace-pre-line">{job.description}</p>
      )}
    </main>
  );
}
