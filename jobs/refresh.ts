import type { AppDatabase } from "@/db/client";

import { deleteOldJobs, saveJobs } from "./queries";
import { fetchGithubJobs } from "./sources/github";
import { fetchHimalayasJobs } from "./sources/himalayas";
import { fetchJobicyJobs } from "./sources/jobicy";
import { normalizeText } from "./text";
import type { NewJob } from "./types";

const MAX_AGE_DAYS = 15;
const SOURCES = [fetchGithubJobs, fetchHimalayasJobs, fetchJobicyJobs];

export function removeDuplicates(list: NewJob[]) {
  const seen = new Set<string>();

  return list.filter((job) => {
    const name = normalizeText(`${job.title}|${job.company ?? ""}`).replace(/[^a-z0-9+#|]+/g, " ");
    const keys = [job.url, name];

    if (keys.some((key) => seen.has(key))) return false;
    keys.forEach((key) => seen.add(key));

    return true;
  });
}

export async function refreshJobs(database: AppDatabase) {
  const results = await Promise.allSettled(SOURCES.map((fetchSource) => fetchSource()));
  const found = results.flatMap((result, index) => {
    if (result.status === "fulfilled") return result.value;
    console.warn(`Falha em ${SOURCES[index].name}:`, result.reason);

    return [];
  });
  const oldest = Date.now() - MAX_AGE_DAYS * 86_400_000;
  const recent = found
    .filter((job) => job.publishedAt.getTime() >= oldest)
    .sort((first, second) => second.publishedAt.getTime() - first.publishedAt.getTime());

  const saved = saveJobs(database, removeDuplicates(recent));
  const removed = deleteOldJobs(database, MAX_AGE_DAYS);
  console.warn(`Vagas: ${saved} novas, ${removed} removidas`);
}
