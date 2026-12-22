import type { Job } from "./types";

const MODE_LABELS = { remote: "Remoto", hybrid: "Híbrido", onsite: "Presencial" };
const LEVEL_LABELS = { junior: "Júnior", pleno: "Pleno", senior: "Sênior" };

export const SOURCE_LABELS: Record<string, string> = {
  github: "GitHub",
  himalayas: "Himalayas",
  jobicy: "Jobicy",
  manual: "WhatsJob",
};

export function formatDetails(job: Job) {
  return [
    job.company,
    job.level && LEVEL_LABELS[job.level],
    job.mode && MODE_LABELS[job.mode],
    job.location,
  ]
    .filter(Boolean)
    .join(" · ");
}

export function formatMessage(title: string, list: Job[]) {
  const items = list.map((job) =>
    [`*${job.title}*`, formatDetails(job), job.url, `via ${SOURCE_LABELS[job.source]}`]
      .filter(Boolean)
      .join("\n"),
  );

  return [title, ...items].join("\n\n");
}
