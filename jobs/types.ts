import type { jobs } from "@/db/schema";

export type Job = typeof jobs.$inferSelect;
export type NewJob = Omit<typeof jobs.$inferInsert, "id" | "createdAt">;
export type Level = NonNullable<Job["level"]>;

export type JobFilters = {
  terms: string | null;
  level: Level | null;
  remoteOnly: boolean;
};
