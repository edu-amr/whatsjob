import Link from "next/link";

import { Button } from "@/components/ui/button";
import type { Job } from "@/jobs/types";

import { JobCard } from "../vagas/_components/job-card";

export function LatestJobs({ jobs }: { jobs: Job[] }) {
  if (jobs.length === 0) return null;

  return (
    <section className="rounded-t-[3rem] bg-mint-faint py-20 md:rounded-t-[5rem]">
      <div className="container-page">
        <h2 className="text-center text-3xl text-forest-dark">Vagas que acabaram de chegar</h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </ul>
        <div className="mt-10 flex justify-center">
          <Button asChild variant="secondary">
            <Link href="/vagas">Ver todas as vagas</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
