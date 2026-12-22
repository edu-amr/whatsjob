import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardFooter, CardTitle } from "@/components/ui/card";
import { formatDetails, SOURCE_LABELS } from "@/jobs/format";
import type { Job } from "@/jobs/types";

export function JobCard({ job, heading }: { job: Job; heading?: "h2" | "h3" }) {
  return (
    <li className="flex">
      <Card asChild interactive className="w-full">
        <Link href={`/vagas/${job.slug}`}>
          <CardTitle as={heading} className="wrap-break-word">
            {job.title}
          </CardTitle>
          <CardDescription>{formatDetails(job)}</CardDescription>
          <CardFooter className="text-xs text-ink-muted">
            <Badge variant="soft">via {SOURCE_LABELS[job.source]}</Badge>
            {job.publishedAt.toLocaleDateString("pt-BR")}
          </CardFooter>
        </Link>
      </Card>
    </li>
  );
}
