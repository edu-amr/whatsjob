import Image from "next/image";
import Link from "next/link";

import { Marquee } from "@/components/ui/marquee";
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

  return (
    <Marquee label="Vagas por área" className="mt-6">
      {[...areas, ...areas].map(({ id, label, count }, index) => {
        const copy = index >= areas.length;

        return (
          <li key={index} aria-hidden={copy || undefined}>
            <Link
              href={`/vagas?q=${id}`}
              tabIndex={copy ? -1 : undefined}
              className="flex items-center gap-3 rounded-full bg-mint py-2 pr-7 pl-3 text-forest-dark focus-ring transition-colors hover:bg-forest-dark hover:text-white"
            >
              <Image src={`/images/areas/${id}.png`} alt="" width={72} height={72} />
              <span className="font-display text-2xl font-semibold">{label}</span>
              <span className="text-sm whitespace-nowrap">
                {count} {count === 1 ? "vaga" : "vagas"}
              </span>
            </Link>
          </li>
        );
      })}
    </Marquee>
  );
}
