import Link from "next/link";

import { formatDetails, SOURCE_LABELS } from "@/jobs/format";
import type { Job } from "@/jobs/types";

export function JobCard({ job }: { job: Job }) {
  return (
    <li>
      <Link
        href={`/vagas/${job.slug}`}
        className="block rounded-2xl border border-ink/10 bg-white p-5 hover:border-ink/40"
      >
        <h2 className="font-semibold">{job.title}</h2>
        <p className="mt-1 text-sm text-ink/70">{formatDetails(job)}</p>
        <p className="mt-2 text-xs text-ink/50">
          {job.publishedAt.toLocaleDateString("pt-BR")} · via {SOURCE_LABELS[job.source]}
        </p>
      </Link>
    </li>
  );
}
