import type { Metadata } from "next";

import { Alert } from "@/components/ui/alert";
import { Pagination } from "@/components/ui/pagination";
import { getDatabase } from "@/db/client";
import { searchJobs } from "@/jobs/queries";
import type { JobFilters as Filters, Level } from "@/jobs/types";

import { JobCard } from "./_components/job-card";
import { JobFilters } from "./_components/job-filters";

const PAGE_SIZE = 20;
const MAX_TERMS_LENGTH = 100;
const LEVELS: Level[] = ["junior", "pleno", "senior"];

export const dynamic = "force-dynamic";

type JobsPageProps = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ searchParams }: JobsPageProps): Promise<Metadata> {
  const page = Math.trunc(Number((await searchParams).pagina)) || 1;

  return {
    title: "Vagas de TI",
    description: "Vagas de tecnologia recentes para quem está no Brasil.",
    alternates: { canonical: page > 1 ? `/vagas?pagina=${page}` : "/vagas" },
  };
}

export default async function JobsPage({ searchParams }: JobsPageProps) {
  const { q, nivel, remoto, pagina } = await searchParams;
  const filters: Filters = {
    terms: typeof q === "string" ? q.trim().slice(0, MAX_TERMS_LENGTH) || null : null,
    level: LEVELS.find((level) => level === nivel) ?? null,
    remoteOnly: remoto === "on",
  };

  const jobs = searchJobs(getDatabase(), filters);
  const totalPages = Math.ceil(jobs.length / PAGE_SIZE);
  const page = Math.min(Math.max(1, Math.trunc(Number(pagina)) || 1), Math.max(1, totalPages));

  function hrefFor(target: number) {
    const query = new URLSearchParams({
      ...(filters.terms && { q: filters.terms }),
      ...(filters.level && { nivel: filters.level }),
      ...(filters.remoteOnly && { remoto: "on" }),
      ...(target > 1 && { pagina: String(target) }),
    });
    return query.size > 0 ? `/vagas?${query}` : "/vagas";
  }

  return (
    <main className="container-page flex-1 py-12">
      <h1 className="text-4xl text-forest-dark">Vagas de TI</h1>
      <JobFilters {...filters} />
      {jobs.length === 0 ? (
        <Alert title="Nenhuma vaga encontrada" className="mt-8">
          Tente outra busca ou volte em breve.
        </Alert>
      ) : (
        <>
          <p className="mt-8 text-sm text-ink-muted">
            {jobs.length} {jobs.length === 1 ? "vaga" : "vagas"}
          </p>
          <ul className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {jobs.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map((job) => (
              <JobCard key={job.id} job={job} heading="h2" />
            ))}
          </ul>
          <Pagination page={page} totalPages={totalPages} hrefFor={hrefFor} className="mt-10" />
        </>
      )}
    </main>
  );
}
