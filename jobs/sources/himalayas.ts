import { z } from "zod";

import { detectLevel, detectMode, isTechRole } from "../classify";
import { createSlug, decodeEntities, toPlainText } from "../text";
import type { NewJob } from "../types";
import { fetchJson, parseItems } from "./shared";

const URL = "https://himalayas.app/jobs/api/search?country=BR&q=developer&sort=recent";
const PAGES = 3;

const responseSchema = z.object({ jobs: z.array(z.unknown()) });

const jobSchema = z.object({
  title: z.string().trim().min(1),
  companyName: z.string().nullish(),
  seniority: z.array(z.string()).nullish(),
  locationRestrictions: z.array(z.string()).nullish(),
  description: z.string().nullish(),
  pubDate: z.number().positive(),
  applicationLink: z.url(),
});

export function parseHimalayasJobs(data: unknown): NewJob[] {
  return parseItems(responseSchema.parse(data).jobs, jobSchema)
    .filter((job) => isTechRole(job.title))
    .map((job) => {
      const title = decodeEntities(job.title);
      const seniority = job.seniority?.length === 1 ? job.seniority[0] : "";
      const countries = job.locationRestrictions ?? [];
      const restriction = countries.includes("Brazil") ? "Brasil" : countries.join(", ");

      return {
        slug: createSlug(title, job.applicationLink),
        title,
        company: job.companyName ? decodeEntities(job.companyName) : null,
        location: restriction || "Qualquer lugar",
        mode: detectMode(title) ?? "remote",
        level: detectLevel(title) ?? detectLevel(seniority),
        description: toPlainText(job.description ?? "") || null,
        url: job.applicationLink,
        source: "himalayas",
        publishedAt: new Date(job.pubDate * 1000),
      };
    });
}

export async function fetchHimalayasJobs() {
  const pages = await Promise.all(
    Array.from({ length: PAGES }, async (_, index) =>
      parseHimalayasJobs(await fetchJson(`${URL}&page=${index + 1}`)),
    ),
  );

  return pages.flat();
}
