import { desc, eq, lt } from "drizzle-orm";

import type { AppDatabase } from "@/db/client";
import { jobs } from "@/db/schema";

import { matchesFilters } from "./classify";
import type { JobFilters, NewJob } from "./types";

export function listJobs(database: AppDatabase, limit?: number) {
  const query = database.select().from(jobs).orderBy(desc(jobs.publishedAt)).$dynamic();

  return (limit ? query.limit(limit) : query).all();
}

export function findJob(database: AppDatabase, slug: string) {
  return database.select().from(jobs).where(eq(jobs.slug, slug)).get();
}

export function searchJobs(database: AppDatabase, filters: JobFilters) {
  return listJobs(database).filter((job) => matchesFilters(job, filters));
}

export function saveJobs(database: AppDatabase, list: NewJob[]) {
  if (list.length === 0) return 0;

  return database.insert(jobs).values(list).onConflictDoNothing().run().changes;
}

export function deleteOldJobs(database: AppDatabase, maxAgeDays: number) {
  const limit = new Date(Date.now() - maxAgeDays * 86_400_000);

  return database.delete(jobs).where(lt(jobs.publishedAt, limit)).run().changes;
}
