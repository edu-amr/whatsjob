import { beforeEach, describe, expect, it } from "vitest";

import { deliveries, jobs, subscribers } from "@/config/database-schema";
import { createDatabase } from "@/lib/create-database";

const job = {
  slug: "dev-react",
  title: "Dev React",
  url: "https://example.com/vaga",
  source: "manual",
  publishedAt: new Date(),
};

describe("database schema", () => {
  let database: ReturnType<typeof createDatabase>;

  beforeEach(() => {
    database = createDatabase(":memory:");
  });

  it("rejects the same job url twice", () => {
    database.insert(jobs).values(job).run();

    expect(() =>
      database
        .insert(jobs)
        .values({ ...job, slug: "outra" })
        .run(),
    ).toThrow();
  });

  it("delivers each job only once to a subscriber", () => {
    database.insert(jobs).values(job).run();
    database.insert(subscribers).values({ chatId: "1@lid" }).run();
    database.insert(deliveries).values({ subscriberId: 1, jobId: 1 }).run();

    expect(() => database.insert(deliveries).values({ subscriberId: 1, jobId: 1 }).run()).toThrow();
  });
});
