import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { matchesFilters } from "@/jobs/classify";
import type { Job } from "@/jobs/types";

const AREAS = [
  { id: "react", label: "React" },
  { id: "java", label: "Java" },
  { id: "data", label: "Dados" },
  { id: "devops", label: "DevOps" },
  { id: "mobile", label: "Mobile" },
  { id: "qa", label: "QA" },
];

export function Areas({ jobs }: { jobs: Job[] }) {
  const areas = AREAS.map((area) => ({
    ...area,
    count: jobs.filter((job) =>
      matchesFilters(job, { terms: area.id, level: null, remoteOnly: false }),
    ).length,
  }))
    .filter((area) => area.count > 0)
    .sort((a, b) => b.count - a.count);

  if (areas.length === 0) return null;

  return (
    <section id="vagas" className="scroll-mt-header bg-forest-dark py-20 text-white">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="text-4xl text-balance text-leaf sm:text-5xl">
              Uma busca para cada área.
            </h2>
            <p className="mt-4 max-w-md text-white/80">
              São {jobs.length} vagas abertas agora. Quanto maior o ícone, mais vagas na área.
            </p>
          </div>
          <Button asChild variant="mint">
            <Link href="/vagas">Ver todas as vagas</Link>
          </Button>
        </div>
        <ul className="mt-16 flex flex-wrap items-end justify-center gap-x-6 gap-y-12 lg:justify-between lg:gap-x-2">
          {areas.map(({ id, label, count }, index) => {
            const size = 5.5 + 8.5 * Math.sqrt(count / areas[0].count);

            return (
              <li key={id} style={{ width: `min(${size}rem, ${size * 2.5}vw)` }}>
                <Reveal delay={index * 90}>
                  <Link
                    href={`/vagas?q=${id}`}
                    className="group flex flex-col items-center rounded-3xl text-center focus-ring"
                  >
                    <Image
                      src={`/images/areas/${id}.png`}
                      alt=""
                      width={224}
                      height={224}
                      className="w-full motion-safe:animate-float"
                      style={{ animationDelay: `${index * -1.1}s` }}
                    />
                    <span
                      aria-hidden
                      className="h-3 w-2/3 rounded-[50%] bg-black/35 blur-md transition-all duration-500 group-hover:w-1/2"
                    />
                    <span className="mt-4 font-display text-2xl font-semibold transition-colors group-hover:text-leaf">
                      {label}
                    </span>
                    <span className="text-sm text-white/70">
                      {count} {count === 1 ? "vaga" : "vagas"}
                    </span>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
